import * as React from "react";
import {Switch, Text, View} from "react-native";

import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "./theme";

type Props = {
    readonly label: string;
    readonly value: boolean;
    readonly onValueChange: (value: boolean) => void;
};

/** A switch with its label, in place of Wonder Blocks' Switch. */
export function Toggle({label, value, onValueChange}: Props) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    return (
        <View style={styles.row}>
            <Switch
                value={value}
                onValueChange={onValueChange}
                aria-label={label}
                trackColor={{true: colors.blue, false: colors.border}}
            />
            <Text style={styles.label}>{label}</Text>
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xSmall,
        minHeight: 44,
    },
    label: {
        color: colors.text,
        fontSize: 16,
        fontFamily: typography.fontFamily.regular,
    },
}));
