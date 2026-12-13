import * as React from "react";
import {Pressable, StyleSheet, View} from "react-native";

import {Renderer} from "../renderer";

import {ChoiceIndicator} from "./choice-indicator";
import {createThemedStyles, spacing} from "./theme";

type Props = {
    /** Each choice's content, as Perseus markdown. */
    readonly choices: ReadonlyArray<string>;
    readonly isChecked: (index: number) => boolean;
    /** Several choices can be chosen, as checkboxes, or one, as radios. */
    readonly multiple: boolean;
    readonly onPress: (index: number) => void;
    /** Each choice gets the testID `${testIDPrefix}-${index}`. */
    readonly testIDPrefix: string;
};

/**
 * A list of choices for a `Sheet`, such as a dropdown's options or a label
 * image dot's answers: each a row with a circle or a square, and its
 * content rendered as Perseus markdown.
 */
export function SheetChoices({
    choices,
    isChecked,
    multiple,
    onPress,
    testIDPrefix,
}: Props) {
    const styles = useStyles();
    return (
        <View role={multiple ? "list" : "radiogroup"}>
            {choices.map((choice, i) => {
                const checked = isChecked(i);
                return (
                    <Pressable
                        key={i}
                        testID={`${testIDPrefix}-${i}`}
                        role={multiple ? "checkbox" : "radio"}
                        aria-checked={checked}
                        onPress={() => onPress(i)}
                        style={({pressed}) => [
                            styles.choice,
                            i === 0 ? null : styles.divider,
                            pressed ? styles.pressed : null,
                        ]}
                    >
                        <ChoiceIndicator
                            shape={multiple ? "square" : "circle"}
                            checked={checked}
                        />
                        <View style={styles.content}>
                            <Renderer
                                content={choice}
                                blockMathAlign="start"
                                tightEnd
                            />
                        </View>
                    </Pressable>
                );
            })}
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    choice: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.small,
        paddingVertical: spacing.small,
        minHeight: 48,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.faintBorder,
    },
    pressed: {backgroundColor: colors.offWhite},
    content: {flex: 1},
}));
