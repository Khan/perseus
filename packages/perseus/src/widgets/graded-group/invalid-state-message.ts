/**
 * Logic for the message a graded group shows when its answer can't be
 * checked: which message applies, which widget its link targets, and how to
 * split the translated text around the link.
 */

import {isWidgetScoreable} from "@khanacademy/perseus-score";

import type {PerseusScore, PerseusWidgetsMap} from "@khanacademy/perseus-core";
import type {scoreQuestion} from "@khanacademy/perseus-score";

/**
 * - `answered`: the widget was scored.
 * - `unanswered`: the widget's score is invalid with no error code. It was
 *   left empty or untouched, or was unscorable with no stated reason.
 * - `invalid`: the widget's score is invalid with an error code.
 */
export type AnswerStatus = "answered" | "unanswered" | "invalid";

// Its `message` is an error code when every invalid widget has the same code.
type InvalidGroupScore = Extract<
    ReturnType<typeof scoreQuestion>,
    {type: "invalid"}
>;

export type InvalidStateMessageKey = (typeof MESSAGE_KEYS)[number];

export type LinkedMessageParts = {
    before: string;
    // Empty when the message has no link.
    linkText: string;
    after: string;
};

export type MessageKeyAndTarget = {
    messageKey: InvalidStateMessageKey;
    // The first counted widget in document order.
    targetWidgetId: string;
    // Whether the target widget's type has a working `focus()`. When false,
    // the message is shown without a link.
    canFocusTarget: boolean;
};

/**
 * - `unanswered`: no widget has an error code.
 * - `invalid`: widgets have different error codes, so no single code's
 *   text can be shown.
 * - `followUp`: every invalid widget has the same error code. That code's
 *   text is shown first, followed by one of these sentences.
 */
type MessageSet = "unanswered" | "invalid" | "followUp";

type Noun = "Field" | "Choice" | "Graph" | "Item";

type State = "Sole" | "OneOf" | "Some" | "All";

export type WidgetStatus = {
    id: string;
    // The widget type, e.g. "numeric-input".
    type: string;
    status: AnswerStatus;
};

// Matches a link marker that was left in a message because a translation
// changed it, so it wasn't replaced when the message was formatted. For
// example "(linkStart)s", which has lost its "%", or "%(linkEnd)", which
// has lost its "s".
const DAMAGED_LINK_MARKER = /%?\(link(?:Start|End)\)s?/g;

// Widget types whose `focus()` method moves focus into the widget. Whether
// the link's target can take focus has to be known before the message
// renders, and calling `focus()` can't answer that in advance. Add a type
// here when it gains a working `focus()`.
const FOCUSABLE_WIDGET_TYPES: ReadonlySet<string> = new Set([
    "numeric-input",
    "input-number",
    "expression",
    "dropdown",
    "radio",
    "interactive-graph",
    "table",
    "matrix",
]);

// The keys in `PerseusStrings` for every message this file can select. Each
// name is a message set, a noun and a state, in that order, so a key is
// found by building its name (see `findMessageKey`).
const MESSAGE_KEYS = [
    "unansweredFieldSole",
    "unansweredFieldOneOf",
    "unansweredFieldSome",
    "unansweredFieldAll",
    "unansweredChoiceSole",
    "unansweredChoiceOneOf",
    "unansweredChoiceSome",
    "unansweredChoiceAll",
    "unansweredGraphSole",
    "unansweredGraphOneOf",
    "unansweredGraphSome",
    "unansweredGraphAll",
    "unansweredItemSome",
    "unansweredItemAll",
    "invalidFieldSome",
    "invalidFieldAll",
    "invalidChoiceSome",
    "invalidChoiceAll",
    "invalidItemSome",
    "invalidItemAll",
    "followUpFieldSole",
    "followUpFieldOneOf",
    "followUpFieldSome",
    "followUpFieldAll",
    "followUpChoiceSole",
    "followUpChoiceOneOf",
    "followUpChoiceSome",
    "followUpChoiceAll",
    "followUpItemSome",
    "followUpItemAll",
] as const;

/**
 * This is exported so that it can be tested directly. Other code should
 * read `canFocusTarget` from `getMessageKeyAndTarget`.
 */
export function canWidgetTypeTakeFocus(widgetType: string): boolean {
    return FOCUSABLE_WIDGET_TYPES.has(widgetType);
}

/**
 * Returns the key for a message set, noun and state, or undefined when
 * there is no message for that combination.
 */
function findMessageKey(
    messageSet: MessageSet,
    noun: Noun,
    state: State,
): InvalidStateMessageKey | undefined {
    const name = `${messageSet}${noun}${state}`;
    return MESSAGE_KEYS.find((key) => key === name);
}

/**
 * For a graded group whose answer couldn't be checked, determines which
 * message applies and which widget that message points to. It returns the
 * message's key in `PerseusStrings`, not its text.
 *
 * @param widgetIds - the IDs of the group's widgets, in document order
 * @param widgetsMap - the group's widget definitions, by ID
 * @param score - the group's score
 *
 * @returns null when no widget is unanswered or invalid, or when there is
 * no message for the combination (see `MESSAGE_KEYS`)
 */
export function getMessageKeyAndTarget(
    widgetIds: ReadonlyArray<string>,
    widgetsMap: PerseusWidgetsMap,
    score: InvalidGroupScore,
): MessageKeyAndTarget | null {
    const widgets = getWidgetStatuses(
        widgetIds,
        widgetsMap,
        score.widgetScores,
    );
    const hasSharedErrorCode = score.message != null;

    const invalidWidgets = widgets.filter((w) => w.status === "invalid");
    const unansweredWidgets = widgets.filter((w) => w.status === "unanswered");

    // Invalid supersedes unanswered: when any widget is invalid, only the
    // invalid widgets are counted, and unanswered widgets aren't mentioned.
    let messageSet: MessageSet;
    let countedWidgets: ReadonlyArray<WidgetStatus>;
    if (hasSharedErrorCode) {
        messageSet = "followUp";
        countedWidgets = invalidWidgets;
    } else if (invalidWidgets.length > 0) {
        messageSet = "invalid";
        countedWidgets = invalidWidgets;
    } else {
        messageSet = "unanswered";
        countedWidgets = unansweredWidgets;
    }

    const target = countedWidgets[0];
    if (target == null) {
        return null;
    }

    // Use the widgets' noun when they all share one, and "Item" otherwise.
    const firstNoun = getNoun(target.type);
    const noun: Noun = countedWidgets.every(
        (w) => getNoun(w.type) === firstNoun,
    )
        ? firstNoun
        : "Item";

    // The state for "Item" is compared against every widget in the group. All
    // other nouns are compared against the widgets that share them.
    const population =
        noun === "Item"
            ? widgets.length
            : widgets.filter((w) => getNoun(w.type) === noun).length;

    let state: State;
    if (population === 1) {
        state = "Sole";
    } else if (countedWidgets.length === 1) {
        state = "OneOf";
    } else if (countedWidgets.length === population) {
        state = "All";
    } else {
        state = "Some";
    }

    const messageKey = findMessageKey(messageSet, noun, state);
    if (messageKey == null) {
        return null;
    }

    return {
        messageKey,
        targetWidgetId: target.id,
        canFocusTarget: canWidgetTypeTakeFocus(target.type),
    };
}

/**
 * Formats a translated message and splits it around its link text.
 *
 * @param getMessage - the message's entry in `PerseusStrings`, which
 * takes the two link markers and returns the text
 *
 * The messages have a space between each marker and the link text, so that
 * a marker doesn't sit against a word where part of it could be mistaken
 * for text. Those spaces are removed from the link text.
 *
 * `before` and `after` are not trimmed: the spaces that separate the link
 * from the rest of the sentence are at the end of `before` and the start
 * of `after`. Either can be empty, since a translation can place the link
 * first or last.
 *
 * When a marker is missing, or the markers are in the wrong order, the
 * whole text is returned as `before` and there is no link text. What is
 * left of a marker that a translation changed is removed from that text.
 */
export function getMessageParts(
    getMessage: (markers: {linkStart: string; linkEnd: string}) => string,
): LinkedMessageParts {
    // Private-use characters, which don't appear in translated text. The
    // message is formatted with them as its link markers so that the link
    // text can be found in the result.
    const linkStart = "\uE000";
    const linkEnd = "\uE001";

    const text = getMessage({linkStart, linkEnd});
    const startIndex = text.indexOf(linkStart);
    const endIndex = text.indexOf(linkEnd);

    if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
        return {
            before: text
                .replace(linkStart, "")
                .replace(linkEnd, "")
                .replace(DAMAGED_LINK_MARKER, "")
                // Removing a marker leaves the spaces from both of its
                // sides next to each other, so collapsing to a single space.
                .replace(/ {2,}/g, " "),
            linkText: "",
            after: "",
        };
    }

    return {
        before: text.slice(0, startIndex),
        linkText: text.slice(startIndex + linkStart.length, endIndex).trim(),
        after: text.slice(endIndex + linkEnd.length),
    };
}

function getNoun(widgetType: string): Exclude<Noun, "Item"> {
    switch (widgetType) {
        case "radio":
            return "Choice";
        case "interactive-graph":
            return "Graph";
        default:
            return "Field";
    }
}

/**
 * Lists the group's scorable widgets in document order, each with whether
 * it was answered, left unanswered, or given an invalid answer.
 *
 * This is exported so that it can be tested directly. Other code should
 * call `getMessageKeyAndTarget`.
 *
 * @param widgetIds - the IDs of the group's widgets, in document order
 * @param widgetsMap - the group's widget definitions, by ID
 * @param widgetScores - the scores of the widgets that kept the answer
 * from being checked, by ID
 */
export function getWidgetStatuses(
    widgetIds: ReadonlyArray<string>,
    widgetsMap: PerseusWidgetsMap,
    widgetScores: Record<string, PerseusScore>,
): WidgetStatus[] {
    return widgetIds.flatMap((id) => {
        const widget = widgetsMap[id];
        if (widget == null || !isWidgetScoreable(widget)) {
            return [];
        }

        // When the answer can't be checked, `widgetScores` holds only the
        // widgets that caused that.
        const widgetScore = widgetScores[id];
        let status: AnswerStatus;
        if (widgetScore == null) {
            status = "answered";
        } else if (widgetScore.message != null) {
            status = "invalid";
        } else {
            status = "unanswered";
        }

        return [{id, type: widget.type, status}];
    });
}
