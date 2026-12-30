import {scoreQuestion} from "@khanacademy/perseus-score";
import {useOnMountEffect} from "@khanacademy/wonder-blocks-core";
import {border, font, semanticColor} from "@khanacademy/wonder-blocks-tokens";
import {StyleSheet, css} from "aphrodite";
import classNames from "classnames";
import * as React from "react";
import {useState, useRef, useId, useImperativeHandle, forwardRef} from "react";
import _ from "underscore";

import {usePerseusI18n} from "../../components/i18n-context";
import {useDependencies} from "../../dependencies";
import {ApiOptions} from "../../perseus-api";
import Renderer from "../../renderer";
import {mapErrorToString} from "../../strings";
import {phoneMargin, negativePhoneMargin} from "../../styles/constants";
import UserInputManager from "../../user-input-manager";
import {getPromptJSON} from "../../widget-ai-utils/graded-group/graded-group-ai-utils";

import GradedGroupAnswerBar from "./graded-group-answer-bar";
import cssModuleStyles from "./graded-group.module.css";
import {getMessageKeyAndTarget} from "./invalid-state-message";

import type {
    AnswerBarState,
    GradingStatus,
    InvalidMessageContent,
} from "./graded-group-answer-bar";
import type {
    FocusPath,
    TrackingGradedGroupExtraArguments,
    WidgetExports,
    WidgetProps,
} from "../../types";
import type {GradedGroupPromptJSON} from "../../widget-ai-utils/graded-group/graded-group-ai-utils";
import type {
    PerseusGradedGroupWidgetOptions,
    PerseusRenderer,
    UserInputMap,
} from "@khanacademy/perseus-core";

type Props = WidgetProps<
    PerseusGradedGroupWidgetOptions,
    Empty,
    TrackingGradedGroupExtraArguments
> & {
    inGradedGroupSet?: boolean; // Set by graded-group-set.jsx,
    onNextQuestion?: () => unknown; // Set by graded-group-set.jsx
};

/**
 * Provides a more specific interface than Widget for GradedGroupSet to use.
 */
export interface GradedGroupHandle {
    getInputPaths(): ReadonlyArray<FocusPath>;
    getPromptJSON(): GradedGroupPromptJSON;
    focus(): boolean;
    focusInputPath(path: FocusPath): void;
    blurInputPath(path: FocusPath): void;
}

// A Graded Group is more or less a Group widget that displays a check
// answer button below the rendered content. When clicked, the widget grades
// the stuff inside and displays feedback about whether the inputted answer was
// correct or not.
export const GradedGroup = forwardRef<GradedGroupHandle, Props>(
    function GradedGroup(props, ref) {
        const {strings, locale} = usePerseusI18n();
        const dependencies = useDependencies();

        const [showHint, setShowHint] = useState(false);
        const [message, setMessage] = useState("");
        const [invalidMessageContent, setInvalidMessageContent] =
            useState<InvalidMessageContent | null>(null);

        const [answerBarState, setAnswerBarState] =
            useState<AnswerBarState>("active");

        const rendererRef = useRef<Renderer | null>(null);
        const hintRendererRef = useRef<Renderer | null>(null);
        const [userInput, setUserInput] = useState<UserInputMap>({});
        const hintId = useId();

        useOnMountEffect(() => {
            dependencies.analytics.onAnalyticsEvent({
                type: "perseus:widget:rendered:ti",
                payload: {
                    widgetType: "graded-group",
                    widgetSubType: "null",
                    widgetId: props.widgetId,
                },
            });
        });

        useImperativeHandle(ref, () => ({
            // Mobile API
            getInputPaths(): ReadonlyArray<FocusPath> {
                return rendererRef.current?.getInputPaths() || [];
            },

            getPromptJSON(): GradedGroupPromptJSON {
                const hint = hintRendererRef.current?.getPromptJSON() || {
                    content: props.options.hint?.content || "",
                    widgets: {},
                };

                return getPromptJSON(
                    props.options.title,
                    rendererRef.current?.getPromptJSON(),
                    hint,
                );
            },

            focus(): boolean {
                return !!rendererRef.current?.focus();
            },

            focusInputPath(path: FocusPath): void {
                rendererRef.current?.focusPath(path);
            },

            blurInputPath(path: FocusPath): void {
                rendererRef.current?.blurPath(path);
            },
        }));

        function handleAnswerChange(userInput: UserInputMap): void {
            setUserInput(userInput);
            // Reset grading display when user changes answer
            setMessage("");
            setInvalidMessageContent(null);

            setAnswerBarState((state) =>
                state === "correct" ? state : "active",
            );
        }

        function checkAnswer() {
            const score = scoreQuestion(props.options, userInput, locale);

            let status: GradingStatus;
            if (score.type === "points") {
                status = score.total === score.earned ? "correct" : "incorrect";
                setMessage(score.message || "");
                setInvalidMessageContent(null);
            } else {
                status = "invalid";
                setMessage("");
                setInvalidMessageContent({
                    // The combined score has an error code when every
                    // invalid widget has the same one.
                    errorCodeText: score.message
                        ? `${strings.INVALID_MESSAGE_PREFIX} ` +
                          `${mapErrorToString(score.message, strings)}`
                        : null,
                    messageKeyAndTarget: getMessageKeyAndTarget(
                        rendererRef.current?.getWidgetIds() ??
                            Object.keys(props.options.widgets),
                        props.options.widgets,
                        score,
                    ),
                });
            }

            setAnswerBarState(status);

            props.trackInteraction({
                status: status,
            });
        }

        function focusTargetWidget(targetWidgetId: string) {
            rendererRef.current?.getWidgetInstance(targetWidgetId)?.focus?.();
        }

        const apiOptions = _.extend({}, ApiOptions.defaults, props.apiOptions, {
            // Api Rewriting to support correct onFocus/onBlur
            // events for the mobile API
            onFocusChange: (newFocus, oldFocus) => {
                if (oldFocus) {
                    props.onBlur(oldFocus);
                }
                if (newFocus) {
                    props.onFocus(newFocus);
                }
            },
        });

        const classes = classNames(
            "perseus-graded-group",
            props.inGradedGroupSet
                ? css(styles.gradedGroupInSet)
                : css(styles.gradedGroup),
        );

        // Disabled widgets after the answer has been answered correctly to
        // prevent a situation where the answer has been marked correct but
        // looks incorrect because a user has modified it afterwards.
        const isCorrect = answerBarState === "correct";
        const readOnly = apiOptions.readOnly || isCorrect;

        // We only want to show the solutions and rationale if the answer is correct
        const showSolutions = isCorrect ? "all" : "none";

        return (
            <div className={classes}>
                {!!props.options.title && (
                    <div className={css(styles.title)}>
                        {props.options.title}
                    </div>
                )}
                <UserInputManager
                    widgets={props.options.widgets}
                    handleUserInput={handleAnswerChange}
                    problemNum={props.problemNum ?? 0}
                >
                    {({userInput, handleUserInput}) => {
                        return (
                            <Renderer
                                content={props.options.content}
                                widgets={props.options.widgets}
                                images={props.options.images}
                                userInput={userInput}
                                handleUserInput={handleUserInput}
                                problemNum={props.problemNum ?? 0}
                                ref={rendererRef}
                                keypadElement={props.keypadElement}
                                apiOptions={{...apiOptions, readOnly}}
                                showSolutions={showSolutions}
                                strings={strings}
                                isScorable
                            />
                        );
                    }}
                </UserInputManager>

                {answerBarState !== "invalid" && (
                    <div role="status" aria-live="polite">
                        <Renderer
                            content={message}
                            strings={strings}
                            apiOptions={apiOptions}
                        />
                    </div>
                )}

                {props.options.answerArea &&
                    apiOptions.renderExtras?.(
                        props.options.answerArea,
                        props.widgetId,
                    )}

                {props.options.hint?.content && (
                    <>
                        {/* Not using WB Button here bc the styles won't work. */}
                        <button
                            aria-expanded={showHint}
                            aria-controls={hintId}
                            className={css(styles.explainToggle)}
                            onClick={() => setShowHint(!showHint)}
                        >
                            {showHint
                                ? strings.hideExplanation
                                : strings.explain}
                        </button>

                        <div
                            id={hintId}
                            className={classNames(
                                cssModuleStyles.hint,
                                showHint
                                    ? cssModuleStyles.hintExpanded
                                    : cssModuleStyles.hintCollapsed,
                            )}
                        >
                            <div className={cssModuleStyles.hintWrapper}>
                                <UserInputManager
                                    widgets={props.options.hint.widgets}
                                    problemNum={props.problemNum ?? 0}
                                >
                                    {({
                                        userInput,
                                        handleUserInput,
                                        initializeUserInput,
                                    }) => {
                                        // we did a check above to make sure hints exists
                                        // TODO(benchristel): extract a renderHint
                                        //  function; then we can remove this cast.
                                        // eslint-disable-next-line no-restricted-syntax
                                        const {content, widgets, images} = props
                                            .options.hint as PerseusRenderer;
                                        return (
                                            <Renderer
                                                content={content}
                                                widgets={widgets}
                                                images={images}
                                                userInput={userInput}
                                                handleUserInput={
                                                    handleUserInput
                                                }
                                                initializeUserInput={
                                                    initializeUserInput
                                                }
                                                ref={hintRendererRef}
                                                apiOptions={apiOptions}
                                                strings={strings}
                                                showSolutions={showSolutions}
                                            />
                                        );
                                    }}
                                </UserInputManager>
                            </div>
                        </div>
                    </>
                )}
                <GradedGroupAnswerBar
                    apiOptions={apiOptions}
                    invalidMessageContent={invalidMessageContent}
                    answerBarState={answerBarState}
                    onCheckAnswer={checkAnswer}
                    onFocusWidget={focusTargetWidget}
                    onNextQuestion={props.onNextQuestion}
                />
            </div>
        );
    },
);

const styles = StyleSheet.create({
    gradedGroupInSet: {
        // Reset a few desktop-only styles that come from graded-group.css
        marginInlineStart: 0,
        paddingInlineStart: 0,
    },

    gradedGroup: {
        borderBlockStart: `${border.width.thin} solid ${semanticColor.core.border.neutral.subtle}`,
        borderBlockEnd: `${border.width.thin} solid ${semanticColor.core.border.neutral.subtle}`,
        backgroundColor: semanticColor.core.background.base.subtle,
        marginInlineStart: negativePhoneMargin,
        marginInlineEnd: negativePhoneMargin,
        paddingBlockEnd: phoneMargin,
        paddingInlineStart: phoneMargin,
        paddingInlineEnd: phoneMargin,
        paddingBlockStart: 10,
        width: "auto",
    },

    explainToggle: {
        backgroundColor: "unset",
        fontSize: font.body.size.small,
        padding: 0,
        border: "none",
        marginBlockStart: 20,
        color: semanticColor.core.foreground.instructive.default,
        cursor: "pointer",
        display: "block",
        clear: "both",
    },

    title: {
        fontSize: font.heading.size.small,
        color: semanticColor.core.foreground.neutral.default,
        textTransform: "uppercase",
        marginBlockEnd: 11,
        letterSpacing: 0.8,
    },
});

export default {
    name: "graded-group",
    displayName: "Graded group (articles only)",
    widget: GradedGroup,
    hidden: false,
    tracking: "all",
    isLintable: true,
} satisfies WidgetExports<typeof GradedGroup>;
