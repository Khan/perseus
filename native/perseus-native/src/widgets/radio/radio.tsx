import * as React from "react";
import {
    AccessibilityInfo,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import {Renderer} from "../../renderer";
import {useItemStore, useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";

import {
    getChoiceLetter,
    getDisplayChoices,
    getInstructions,
    toggleChoice,
} from "./radio-input";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusRadioUserInput,
    PerseusRadioWidgetOptions,
} from "@khanacademy/perseus-core";

type Correctness = "correct" | "wrong" | undefined;

/**
 * The radio widget: a list of choices, one or several of which the
 * learner selects. Tapping a selected choice deselects it.
 *
 * In review mode, when solutions are shown, or when the widget is static,
 * it selects the correct choices, marks each one right or wrong, shows
 * rationales and can't be changed, as on the web.
 */
function Radio({
    widgetId,
    options,
    isStatic,
    widgetIndex,
}: NativeWidgetProps<PerseusRadioWidgetOptions>) {
    const styles = useStyles();
    const {input, setInput} = useWidgetInput<PerseusRadioUserInput>(widgetId);
    const problemNum = useItemStore((s) => s.problemNum);
    const mode = useWidgetMode();
    const reviewMode = mode.readOnly || mode.showSolutions === "all";
    const showAnswers = reviewMode || isStatic;
    const multipleSelect = options.multipleSelect === true;

    const choices = React.useMemo(
        () => getDisplayChoices(options, problemNum + widgetIndex),
        [options, problemNum, widgetIndex],
    );
    const selected = input?.selectedChoiceIds ?? [];

    const onToggle = (choiceId: string) => {
        const next = toggleChoice(input, choiceId, multipleSelect);
        setInput(next);
        const count = next.selectedChoiceIds.length;
        const message = multipleSelect
            ? strings.choicesSelected(count)
            : count === 0
              ? strings.notSelected
              : "";
        if (message !== "") {
            AccessibilityInfo.announceForAccessibility(message);
        }
    };

    const instructions = getInstructions(options);
    return (
        <View
            style={styles.container}
            role={multipleSelect ? "group" : "radiogroup"}
            aria-label={instructions}
        >
            <Text style={styles.instructions} aria-hidden>
                {instructions}
            </Text>
            {choices.map((choice, position) => {
                const checked = showAnswers
                    ? choice.correct
                    : selected.includes(choice.id);
                const correctness: Correctness = showAnswers
                    ? choice.correct
                        ? "correct"
                        : "wrong"
                    : undefined;
                return (
                    <Choice
                        key={choice.id}
                        testID={`radio-${widgetId}-choice-${position}`}
                        letter={getChoiceLetter(position)}
                        content={
                            choice.isNoneOfTheAbove === true
                                ? strings.noneOfTheAbove
                                : choice.content
                        }
                        rationale={showAnswers ? choice.rationale ?? "" : ""}
                        checked={checked}
                        correctness={correctness}
                        multipleSelect={multipleSelect}
                        disabled={showAnswers}
                        isFirst={position === 0}
                        onPress={() => onToggle(choice.id)}
                    />
                );
            })}
        </View>
    );
}

type ChoiceProps = {
    readonly testID: string;
    readonly letter: string;
    readonly content: string;
    readonly rationale: string;
    readonly checked: boolean;
    readonly correctness: Correctness;
    readonly multipleSelect: boolean;
    readonly disabled: boolean;
    readonly isFirst: boolean;
    readonly onPress: () => void;
};

const Choice = React.memo(function Choice({
    testID,
    letter,
    content,
    rationale,
    checked,
    correctness,
    multipleSelect,
    disabled,
    isFirst,
    onPress,
}: ChoiceProps) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const fill =
        correctness === "correct"
            ? colors.green
            : correctness === "wrong"
              ? colors.red
              : colors.blue;
    return (
        <Pressable
            testID={testID}
            role={multipleSelect ? "checkbox" : "radio"}
            aria-checked={checked}
            aria-disabled={disabled}
            disabled={disabled}
            onPress={onPress}
            style={({pressed}) => [
                styles.choice,
                isFirst ? null : styles.divider,
                pressed ? styles.pressed : null,
            ]}
        >
            <View
                style={[
                    styles.indicator,
                    multipleSelect ? styles.square : styles.circle,
                    checked
                        ? {backgroundColor: fill, borderColor: fill}
                        : correctness === "wrong"
                          ? {borderColor: colors.red}
                          : null,
                ]}
            >
                <Text
                    style={[
                        styles.letter,
                        checked
                            ? styles.letterChecked
                            : correctness === "wrong"
                              ? {color: colors.red}
                              : null,
                    ]}
                    aria-label={`${strings.choice(letter)}${
                        correctness == null
                            ? ""
                            : `, ${
                                  correctness === "correct"
                                      ? strings.correct
                                      : strings.incorrect
                              }`
                    }`}
                >
                    {letter}
                </Text>
            </View>
            <View style={styles.content}>
                <Renderer content={content} blockMathAlign="start" tightEnd />
                {rationale !== "" ? (
                    <View
                        style={[
                            styles.rationale,
                            correctness === "correct"
                                ? styles.rationaleCorrect
                                : null,
                        ]}
                    >
                        <Renderer
                            content={rationale}
                            color={colors.subtle}
                            blockMathAlign="start"
                            tightEnd
                        />
                    </View>
                ) : null}
            </View>
        </Pressable>
    );
});

export const radioWidget: NativeWidget<PerseusRadioWidgetOptions> = {
    type: "radio",
    component: Radio,
    applyAction: (
        input: PerseusRadioUserInput | undefined,
        action,
        options,
    ) => {
        if (action.type !== "toggle-choice") {
            return input;
        }
        // Scenarios name choices by their place in the options, not on
        // screen, so they mean the same thing whatever the shuffle.
        const choice = options.choices[action.choiceIndex];
        if (choice == null) {
            throw new Error(`No radio choice ${action.choiceIndex}`);
        }
        return toggleChoice(input, choice.id, options.multipleSelect === true);
    },
};

const INDICATOR = 32;

const useStyles = createThemedStyles((colors) => ({
    container: {marginVertical: spacing.xSmall},
    instructions: {
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: 16,
        color: colors.subtle,
        marginBottom: spacing.xSmall,
    },
    choice: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingVertical: spacing.small,
        gap: spacing.small,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.faintBorder,
    },
    pressed: {backgroundColor: colors.offWhite},
    indicator: {
        width: INDICATOR,
        height: INDICATOR,
        borderWidth: 2,
        borderColor: colors.subtle,
        alignItems: "center",
        justifyContent: "center",
    },
    circle: {borderRadius: INDICATOR / 2},
    square: {borderRadius: 4},
    letter: {
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: 16,
        color: colors.text,
    },
    letterChecked: {color: colors.background},
    content: {flex: 1, justifyContent: "center", minHeight: INDICATOR},
    rationale: {
        marginTop: spacing.xSmall,
        paddingLeft: spacing.small,
        borderLeftWidth: 3,
        borderLeftColor: colors.faintBorder,
    },
    rationaleCorrect: {borderLeftColor: colors.green},
}));
