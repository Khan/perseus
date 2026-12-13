import * as React from "react";
import {View} from "react-native";

import {createThemedStyles, usePerseusTheme} from "./theme";

type Props = {
    /** A circle for one answer, a square for several. */
    readonly shape: "circle" | "square";
    readonly checked: boolean;
    readonly state?: "default" | "correct" | "wrong";
};

/**
 * The circle or square beside a choice, filled when it's chosen, for
 * radio choices and other lists of options.
 */
export function ChoiceIndicator({shape, checked, state = "default"}: Props) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const color =
        state === "correct"
            ? colors.green
            : state === "wrong"
              ? colors.red
              : colors.blue;
    return (
        <View
            aria-hidden
            style={[
                styles.outer,
                shape === "circle" ? styles.circle : styles.square,
                {borderColor: checked ? color : colors.border},
            ]}
        >
            {checked ? (
                <View
                    style={[
                        styles.inner,
                        shape === "circle" ? styles.circle : styles.innerSquare,
                        {backgroundColor: color},
                    ]}
                />
            ) : null}
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    outer: {
        width: 24,
        height: 24,
        borderWidth: 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background,
    },
    circle: {borderRadius: 12},
    square: {borderRadius: 4},
    inner: {width: 12, height: 12},
    innerSquare: {borderRadius: 2},
}));
