import * as React from "react";
import {Pressable, StyleSheet, Text} from "react-native";

import {colors, spacing} from "./theme";

type Props = {
    readonly label: string;
    readonly onPress: () => void;
    /** "primary" is filled; "secondary" is outlined. */
    readonly kind?: "primary" | "secondary";
    readonly disabled?: boolean;
    readonly testID?: string;
};

/** A button, in place of Wonder Blocks' Button. */
export function Button({
    label,
    onPress,
    kind = "primary",
    disabled = false,
    testID,
}: Props) {
    const primary = kind === "primary";
    return (
        <Pressable
            role="button"
            aria-disabled={disabled}
            disabled={disabled}
            onPress={onPress}
            testID={testID}
            style={({pressed}) => [
                styles.button,
                primary ? styles.primary : styles.secondary,
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            <Text
                style={[
                    styles.label,
                    primary ? styles.primaryLabel : styles.secondaryLabel,
                ]}
            >
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: 44,
        borderRadius: 4,
        paddingHorizontal: spacing.medium,
        alignItems: "center",
        justifyContent: "center",
    },
    primary: {backgroundColor: colors.blue},
    secondary: {
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
    },
    pressed: {opacity: 0.75},
    disabled: {opacity: 0.4},
    label: {fontSize: 16, fontWeight: "bold"},
    primaryLabel: {color: colors.background},
    secondaryLabel: {color: colors.blue},
});
