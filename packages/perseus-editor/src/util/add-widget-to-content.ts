import {Util} from "@khanacademy/perseus";
import {CoreWidgetRegistry} from "@khanacademy/perseus-core";

import {getEditor} from "../widget-editor-registry";

import type {PerseusWidgetsMap} from "@khanacademy/perseus-core";

// like [[snowman numeric-input 1]]
const widgetPlaceholder = "[[\u2603 {id}]]";
export const widgetRegExp = "(\\[\\[\u2603 {id}\\]\\])";
export const rWidgetSplit = new RegExp(
    widgetRegExp.replace("{id}", "[a-z-]+ [0-9]+"),
    "g",
);

const ENDS_WITH_A_PARAGRAPH = /(?:\n{2,}|^\n*)$/;
const TRAILING_NEWLINES = /(\n*)$/;
const LEADING_NEWLINES = /^(\n*)/;

/**
 * Contextual information passed to a widget editor's optional static
 * `initializeWidgetOptions(defaults, params)` hook when a widget is inserted.
 */
export type InitializeWidgetOptionsParams = {
    selectedText: string;
};

const makeEndWithAParagraphIfNecessary = (content: string) => {
    if (!ENDS_WITH_A_PARAGRAPH.test(content)) {
        const match = TRAILING_NEWLINES.exec(content);
        if (match) {
            const newlines = match[1];
            return content + "\n\n".slice(0, 2 - newlines.length);
        }
    }
    return content;
};
const makeStartWithAParagraphAlways = (content) => {
    const match = LEADING_NEWLINES.exec(content);
    if (!match) {
        return content;
    }
    const newlines = match[1];
    return "\n\n".slice(0, 2 - newlines.length) + content;
};

/**
 * Inserts a new widget of `widgetType` into `oldContent`, replacing the text
 * in `cursorRange`. The widget gets the next free number for its type, and
 * block widgets are padded into their own paragraph.
 *
 * The widget's options start from its defaults, run through its editor's
 * `initializeWidgetOptions` hook if it has one, with `initialOptions`
 * shallow-merged on top.
 *
 * Returns the new content and widgets, and the cursor position just after
 * the inserted widget (and any newlines added after it).
 */
export function addWidgetToContent({
    oldContent,
    oldWidgets,
    cursorRange,
    widgetType,
    initialOptions,
}: {
    oldContent: string;
    oldWidgets: PerseusWidgetsMap;
    cursorRange: readonly [number, number];
    widgetType: string;
    initialOptions?: Record<string, unknown>;
}): {content: string; widgets: PerseusWidgetsMap; cursorPos: number} {
    const widgetNum = (oldContent.match(rWidgetSplit) ?? []).reduce(
        (currentNum, syntax) => {
            const match = Util.rWidgetParts.exec(syntax);
            if (match?.[2] === widgetType) {
                return Math.max(+match[3] + 1, currentNum);
            }
            return currentNum;
        },
        1,
    );

    const id = widgetType + " " + widgetNum;
    const widgetContent = widgetPlaceholder.replace("{id}", id);

    // Add newlines before block-display widgets like graphs
    const isBlock =
        CoreWidgetRegistry.getDefaultAlignment(widgetType) === "block";

    const selectedText = oldContent.slice(cursorRange[0], cursorRange[1]);
    const prelude = oldContent.slice(0, cursorRange[0]);
    const postlude = oldContent.slice(cursorRange[1]);

    const newPrelude = isBlock
        ? makeEndWithAParagraphIfNecessary(prelude)
        : prelude;
    const newPostlude = isBlock
        ? makeStartWithAParagraphAlways(postlude)
        : postlude;

    const content = newPrelude + widgetContent + newPostlude;

    const widgetEditor = getEditor(widgetType);
    const defaultOptions =
        CoreWidgetRegistry.getDefaultWidgetOptions(widgetType);
    const params: InitializeWidgetOptionsParams = {selectedText};
    const options = {
        ...(widgetEditor?.initializeWidgetOptions?.(defaultOptions, params) ??
            defaultOptions),
        ...initialOptions,
    };

    const widgets: PerseusWidgetsMap = {
        ...oldWidgets,
        [id]: {
            type: widgetType,
            options,
            // Track widget version on creation, so that a widget editor
            // without a valid version prop can only possibly refer to a
            // pre-versioning creation time.
            version: CoreWidgetRegistry.getCurrentVersion(widgetType),
        },
    };

    return {
        content,
        widgets,
        cursorPos: content.length - postlude.length,
    };
}
