import stixTwoMath from "@math-blocks/fonts/native/stix-two-math";
import {FontDataContext} from "@math-blocks/react-common";
import {loadMathFont} from "@math-blocks/react-native/expo";
import * as React from "react";
import {ActivityIndicator, StyleSheet, Text, View} from "react-native";

import type {FontData} from "@math-blocks/opentype";

// Content math uses all sorts of symbols, so the demo loads every subset.
const GLYPH_GROUPS = [
    "trig-geometry",
    "calculus",
    "linear-algebra",
    "sets-logic",
];

/**
 * Loads the math font and provides it to math-blocks, showing a spinner
 * until it's ready.
 */
export function MathFontProvider({children}: {children: React.ReactNode}) {
    const [fontData, setFontData] = React.useState<FontData | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        loadMathFont(stixTwoMath, GLYPH_GROUPS).then(setFontData, (e) =>
            setError(String(e)),
        );
    }, []);

    if (error) {
        return (
            <View style={styles.center}>
                <Text>{`Couldn't load the math font: ${error}`}</Text>
            </View>
        );
    }
    if (!fontData) {
        return (
            <View style={styles.center}>
                <ActivityIndicator />
            </View>
        );
    }
    return (
        <FontDataContext.Provider value={fontData}>
            {children}
        </FontDataContext.Provider>
    );
}

const styles = StyleSheet.create({
    center: {flex: 1, alignItems: "center", justifyContent: "center"},
});
