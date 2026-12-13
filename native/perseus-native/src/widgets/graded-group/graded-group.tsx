import {initializeUserInput} from "@khanacademy/perseus-core";
import {scoreQuestion} from "@khanacademy/perseus-score";
import * as React from "react";
import {AccessibilityInfo, Pressable, Text, View} from "react-native";

import {Renderer} from "../../renderer";
import {
    ItemStoreProvider,
    WidgetModeProvider,
    WidgetScope,
    useContentStore,
    useItemStore,
    useWidgetInput,
    useWidgetMode,
} from "../../store/hooks";
import {errorMessage, strings} from "../../strings";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";
import * as WonderBlocks from "../../wonderblocks-rn";

import type {Colors} from "../../ui/theme";
import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusGradedGroupWidgetOptions,
    PerseusScore,
    UserInputMap,
} from "@khanacademy/perseus-core";

type Status = "correct" | "incorrect" | "invalid";

type CheckResult = {
    /** The input that was checked; the result shows until it changes. */
    readonly input: UserInputMap;
    readonly status: Status;
    readonly message: string;
};

function getResult(score: PerseusScore, input: UserInputMap): CheckResult {
    if (score.type === "invalid") {
        return {
            input,
            status: "invalid",
            message: `${strings.invalidMessagePrefix} ${
                score.message
                    ? errorMessage(score.message)
                    : strings.defaultInvalidMessage
            }`,
        };
    }
    return {
        input,
        status: score.earned === score.total ? "correct" : "incorrect",
        message: score.message ?? "",
    };
}

type Props = {
    /** The key of the group's input in its scope. */
    readonly inputKey: string;
    readonly options: PerseusGradedGroupWidgetOptions;
    readonly problemNum: number;
    /**
     * In a set, the set draws the frame, and shows the title above its
     * dots, so the group shows neither.
     */
    readonly inSet?: boolean;
    /** In a set, after a correct answer, goes to the next group. */
    readonly onNextQuestion?: () => void;
};

/**
 * A graded group: content with widgets, and a Check button that scores
 * just those widgets and says whether they're right. A correct answer
 * locks the widgets and shows their solutions.
 *
 * The widgets' input lives in the item's store under the group's own
 * input, keyed by their ids. On the web it lives in the group's state,
 * so it isn't in the item's user input either way at the start: the
 * group fills it in when it first renders.
 */
export function GradedGroup({
    inputKey,
    options,
    problemNum,
    inSet = false,
    onNextQuestion,
}: Props) {
    const styles = useStyles();
    const {input, setInput} = useWidgetInput<UserInputMap | undefined>(
        inputKey,
    );
    const [result, setResult] = React.useState<CheckResult | null>(null);
    const [showHint, setShowHint] = React.useState(false);
    const mode = useWidgetMode();

    React.useEffect(() => {
        if (input == null) {
            setInput(initializeUserInput(options.widgets, problemNum));
        }
    }, [input, setInput, options.widgets, problemNum]);

    // A result is for the input that was checked: changing an answer, or
    // resetting the item, clears it, as on the web.
    const current = result != null && result.input === input ? result : null;
    const isCorrect = current?.status === "correct";

    function check() {
        if (input == null) {
            return;
        }
        const next = getResult(scoreQuestion(options, input, "en"), input);
        setResult(next);
        AccessibilityInfo.announceForAccessibility(
            next.status === "correct"
                ? strings.correctExcited
                : next.status === "incorrect"
                  ? strings.keepTrying
                  : next.message,
        );
    }

    return (
        <View style={inSet ? styles.inSet : styles.container}>
            {!inSet && options.title ? (
                <Text style={styles.title}>{options.title}</Text>
            ) : null}
            <WidgetModeProvider
                readOnly={isCorrect}
                showSolutions={isCorrect ? "all" : undefined}
            >
                {input != null ? (
                    <WidgetScope widgetId={inputKey}>
                        <Renderer
                            content={options.content}
                            widgets={options.widgets}
                            images={options.images}
                            tightEnd
                        />
                    </WidgetScope>
                ) : null}
                {current?.status !== "invalid" && current?.message ? (
                    <View style={styles.message}>
                        <Renderer content={current.message} tightEnd />
                    </View>
                ) : null}
                {options.hint?.content ? (
                    <Hint
                        hint={options.hint}
                        problemNum={problemNum}
                        expanded={showHint}
                        onToggle={() => setShowHint(!showHint)}
                    />
                ) : null}
            </WidgetModeProvider>
            <AnswerBar
                result={current}
                disabled={mode.readOnly}
                onCheck={check}
                onNextQuestion={onNextQuestion}
            />
        </View>
    );
}

function Hint({
    hint,
    problemNum,
    expanded,
    onToggle,
}: {
    hint: NonNullable<PerseusGradedGroupWidgetOptions["hint"]>;
    problemNum: number;
    expanded: boolean;
    onToggle: () => void;
}) {
    const styles = useStyles();
    const store = useContentStore(hint, problemNum);
    return (
        <>
            <Pressable
                role="button"
                aria-expanded={expanded}
                onPress={onToggle}
                style={({pressed}) => [
                    styles.explain,
                    pressed ? styles.pressed : null,
                ]}
            >
                <Text style={styles.explainText}>
                    {expanded ? strings.hideExplanation : strings.explain}
                </Text>
            </Pressable>
            {expanded ? (
                <View style={styles.hint}>
                    <ItemStoreProvider store={store}>
                        <Renderer
                            content={hint.content}
                            widgets={hint.widgets}
                            images={hint.images}
                            tightEnd
                        />
                    </ItemStoreProvider>
                </View>
            ) : null}
        </>
    );
}

const RESULT_ICONS = {
    correct: "correct",
    incorrect: "restart",
    invalid: "warning",
} as const;

function resultColor(status: CheckResult["status"], colors: Colors): string {
    return status === "correct"
        ? colors.green
        : status === "incorrect"
          ? colors.subtle
          : colors.gold;
}

/**
 * The result of the last check, and the Check button, or after a correct
 * answer in a set, the Next question button.
 */
function AnswerBar({
    result,
    disabled,
    onCheck,
    onNextQuestion,
}: {
    result: CheckResult | null;
    disabled: boolean;
    onCheck: () => void;
    onNextQuestion?: () => void;
}) {
    const styles = useStyles();
    const {colors} = usePerseusTheme();
    const display = result
        ? {
              icon: RESULT_ICONS[result.status],
              color: resultColor(result.status, colors),
          }
        : null;
    const text =
        result?.status === "correct"
            ? strings.correctExcited
            : result?.status === "incorrect"
              ? strings.keepTrying
              : result?.message;
    const button =
        result?.status === "correct" ? (
            onNextQuestion ? (
                <WonderBlocks.Button
                    title={strings.nextQuestion}
                    onPress={onNextQuestion}
                />
            ) : null
        ) : (
            <WonderBlocks.Button
                title={strings.check}
                kind="secondary"
                disabled={disabled}
                onPress={onCheck}
            />
        );

    return (
        <View style={styles.answerBar}>
            <View
                style={styles.result}
                aria-live="polite"
                testID="graded-group-result"
            >
                {display && text ? (
                    <>
                        <WonderBlocks.Icon
                            icon={display.icon}
                            color={display.color}
                        />
                        {result?.status === "invalid" ? (
                            <View style={styles.resultText}>
                                <Renderer
                                    content={text}
                                    fontSize={16}
                                    tightEnd
                                />
                            </View>
                        ) : (
                            <Text style={styles.resultLabel}>{text}</Text>
                        )}
                    </>
                ) : null}
            </View>
            {button}
        </View>
    );
}

function GradedGroupWidget({
    widgetId,
    options,
}: NativeWidgetProps<PerseusGradedGroupWidgetOptions>) {
    const problemNum = useItemStore((s) => s.problemNum);
    return (
        <GradedGroup
            inputKey={widgetId}
            options={options}
            problemNum={problemNum}
        />
    );
}

export const gradedGroupWidget: NativeWidget<PerseusGradedGroupWidgetOptions> =
    {
        type: "graded-group",
        component: GradedGroupWidget,
    };

const useStyles = createThemedStyles((colors) => ({
    container: {
        backgroundColor: colors.offWhite,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.faintBorder,
        paddingHorizontal: spacing.medium,
        paddingTop: spacing.small,
        paddingBottom: spacing.medium,
        marginVertical: spacing.xSmall,
    },
    inSet: {
        paddingHorizontal: spacing.medium,
        paddingBottom: spacing.medium,
    },
    title: {
        fontFamily: typography.fontFamily.regular,
        fontSize: 15,
        letterSpacing: 0.8,
        textTransform: "uppercase",
        color: colors.text,
        marginBottom: 11,
    },
    message: {marginTop: spacing.small},
    explain: {
        alignSelf: "flex-start",
        minHeight: 44,
        justifyContent: "center",
        marginTop: spacing.xSmall,
    },
    pressed: {opacity: 0.6},
    explainText: {
        fontFamily: typography.fontFamily.regular,
        fontSize: 16,
        color: colors.blue,
    },
    hint: {
        borderLeftWidth: 5,
        borderLeftColor: colors.faintBorder,
        paddingLeft: spacing.medium,
        marginBottom: spacing.small,
    },
    answerBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.small,
        marginTop: spacing.medium,
    },
    result: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xSmall,
        flexShrink: 1,
    },
    resultText: {flexShrink: 1},
    resultLabel: {
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: typography.fontSize,
        color: colors.text,
    },
}));
