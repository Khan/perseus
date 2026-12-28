/**
 * Renders the answer bar for graded groups. [STATELESS]
 */
import Button from "@khanacademy/wonder-blocks-button";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import Link from "@khanacademy/wonder-blocks-link";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";
import arrowCounterIcon from "@phosphor-icons/core/bold/arrow-counter-clockwise-bold.svg";
import warningIcon from "@phosphor-icons/core/bold/warning-bold.svg";
import starIcon from "@phosphor-icons/core/fill/star-fill.svg";
import * as React from "react";
import {flushSync} from "react-dom";

import {usePerseusI18n} from "../../components/i18n-context";
import Renderer from "../../renderer";

import styles from "./graded-group-answer-bar.module.css";
import {getMessageParts} from "./invalid-state-message";

import type {MessageKeyAndTarget} from "./invalid-state-message";
import type {APIOptions, TrackingGradedGroupExtraArguments} from "../../types";

// The result of clicking 'Check'. ("correct", "incorrect", "invalid")
export type GradingStatus = TrackingGradedGroupExtraArguments["status"];

export type AnswerBarState =
    // The initial state, and the state the group returns to whenever an input
    // widget is modified after checking. The 'Check' button is offered and
    // there is no result.
    | "active"
    // Immediately after clicking 'Check', the answer bar shows the result
    // until the user changes their answer.
    | GradingStatus;

/**
 * What to show when the answer couldn't be checked.
 */
export type InvalidMessageContent = {
    // The existing explanation for a specific error code, or null when the
    // widgets don't share one.
    errorCodeText: string | null;
    // The message naming what needs attention, with its link target. Null
    // when there is no such message for the widgets involved.
    messageKeyAndTarget: MessageKeyAndTarget | null;
};

type Props = {
    answerBarState: AnswerBarState;
    apiOptions: APIOptions;
    // Why the answer couldn't be checked. Shown when `answerBarState` is
    // "invalid".
    invalidMessageContent?: InvalidMessageContent | null;
    onCheckAnswer: () => unknown;
    // Called with a widget's ID when the invalid message's "Go to item"
    // control is activated, to move focus to that widget.
    onFocusWidget: (widgetId: string) => void;
    // The function to call when clicking "Next question" after correctly
    // answering one graded group out of a set. If this is null, the
    // "Next question" button will not appear.
    onNextQuestion?: () => unknown;
};

type InvalidMessageProps = {
    apiOptions: APIOptions;
    content: InvalidMessageContent;
    onFocusWidget: (widgetId: string) => void;
};

/**
 * The answer bar's content for an answer that couldn't be checked: the
 * explanation for an error code, if there is one, then the message naming
 * what needs attention.
 */
function InvalidMessage({
    apiOptions,
    content,
    onFocusWidget,
}: InvalidMessageProps) {
    const {strings} = usePerseusI18n();
    const {errorCodeText, messageKeyAndTarget} = content;

    if (messageKeyAndTarget == null) {
        return (
            <Renderer
                content={errorCodeText ?? strings.INVALID_MESSAGE_PREFIX}
                strings={strings}
                apiOptions={apiOptions}
            />
        );
    }

    const parts = getMessageParts(strings[messageKeyAndTarget.messageKey]);
    // When the target widget can't take focus, the same sentence is shown
    // as plain text, with no "Go to item" control.
    const {before, linkText, after} = messageKeyAndTarget.canFocusTarget
        ? parts
        : {
              before: parts.before + parts.linkText + parts.after,
              linkText: "",
              after: "",
          };

    const leadingSpace = errorCodeText == null ? "" : " ";

    function focusTarget() {
        if (messageKeyAndTarget != null) {
            onFocusWidget(messageKeyAndTarget.targetWidgetId);
        }
    }

    return (
        <>
            {errorCodeText != null && (
                // The explanation can contain markup, so it goes through a
                // Renderer.
                <span className={styles.errorCodeText}>
                    <Renderer
                        inline
                        content={errorCodeText}
                        strings={strings}
                        apiOptions={apiOptions}
                    />
                </span>
            )}
            <span>{leadingSpace + before}</span>
            {linkText !== "" && (
                <>
                    {/* The control moves focus and no URL identifies
                        the widget, so it has the button role. Link
                        requires an `href`; preventing the click's default
                        action stops Link from navigating to it. */}
                    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid --
                        the anchor has the button role and its keyboard
                        behavior. */}
                    <Link
                        href="#"
                        role="button"
                        inline={true}
                        onClick={(e) => {
                            e.preventDefault();
                            focusTarget();
                        }}
                        // Adding space key support for button-like behavior.
                        onKeyDown={(e) => {
                            if (e.key === " ") {
                                e.preventDefault();
                            }
                        }}
                        onKeyUp={(e) => {
                            if (e.key === " ") {
                                focusTarget();
                            }
                        }}
                    >
                        {linkText}
                    </Link>
                    <span>{after}</span>
                </>
            )}
        </>
    );
}

function GradedGroupAnswerBar({
    apiOptions,
    answerBarState,
    invalidMessageContent,
    onCheckAnswer,
    onFocusWidget,
    onNextQuestion,
}: Props) {
    const {strings} = usePerseusI18n();
    const {keepTrying, check, correctExcited, nextQuestion} = strings;

    const resultRef = React.useRef<HTMLOutputElement>(null);

    // Move focus to the status message every time the user checks their answer,
    // so that the message is read by the screen reader. We want this on every
    // check, even if the answer/result hasn't changed.
    // Moving focus here also keeps it off the body when a correct answer
    // unmounts the "Check" button.
    const handleCheckAnswer = () => {
        // React waits until the handler finishes before updating
        // the page, so the status message wouldn't exist yet for us to
        // focus. `flushSync` makes React show it right away.
        flushSync(onCheckAnswer);
        // Wait a frame so Chrome/TalkBack finish handling the removed or
        // relabeled button before focus moves; otherwise TalkBack's own focus
        // recovery can swallow the move.
        requestAnimationFrame(() => resultRef.current?.focus());
    };

    const stateInfoMap = {
        correct: {
            icon: starIcon,
            iconColor: semanticColor.core.foreground.success.default,
            text: correctExcited,
        },
        incorrect: {
            icon: arrowCounterIcon,
            iconColor: semanticColor.core.foreground.neutral.subtle,
            text: keepTrying,
        },
        invalid: {
            icon: warningIcon,
            iconColor: semanticColor.core.border.warning.strong,
            // Invalid message text is derived within `InvalidMessage`.
            text: null,
        },
        active: null,
    } as const;
    const stateInfo = stateInfoMap[answerBarState];

    const action =
        // If the answer is correct, show the "Next Question" button,
        // if applicable (i.e. in a Graded Group Set).
        answerBarState === "correct"
            ? onNextQuestion && {
                  label: nextQuestion,
                  onClick: onNextQuestion,
                  // The "Next question" button is never disabled
                  // after correctly answering a question.
                  disabled: false,
              }
            : {
                  // Otherwise, show the "Check" button
                  label: check,
                  onClick: handleCheckAnswer,
                  disabled: apiOptions.readOnly,
              };

    return (
        // The wrapper is the query container for the answer bar's
        // `@container` rule. An element can't query its own size.
        <div className={styles.answerBarContainer}>
            <div className={styles.answerBar}>
                {/* Render the <span> whether `stateInfo` is available or not,
                    so that `space-between` keeps the button at the inline-end
                    of the bar while there's no result to sit at the
                    inline-start. */}
                <span className={styles.message}>
                    {stateInfo && (
                        <>
                            <PhosphorIcon
                                icon={stateInfo.icon}
                                color={stateInfo.iconColor}
                            />
                            {/* <output> is the native element for the result
                                of a user action, and it means screen readers
                                don't read "group" like they would for a span.

                                Focus moves here on every check, which is what
                                reads the result out to a screen reader. */}
                            <output
                                ref={resultRef}
                                tabIndex={-1}
                                className={styles.result}
                            >
                                {stateInfo.text == null ? (
                                    invalidMessageContent && (
                                        <InvalidMessage
                                            apiOptions={apiOptions}
                                            content={invalidMessageContent}
                                            onFocusWidget={onFocusWidget}
                                        />
                                    )
                                ) : (
                                    <Renderer
                                        content={stateInfo.text}
                                        strings={strings}
                                        apiOptions={apiOptions}
                                    />
                                )}
                            </output>
                        </>
                    )}
                </span>
                {action && (
                    <Button disabled={action.disabled} onClick={action.onClick}>
                        {action.label}
                    </Button>
                )}
            </div>
        </div>
    );
}

export default GradedGroupAnswerBar;
