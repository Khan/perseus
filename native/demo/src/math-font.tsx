import * as Lato from "@expo-google-fonts/lato";
import stixTwoMath from "@math-blocks/fonts/native/stix-two-math";
import {FontDataContext} from "@math-blocks/react-common";
import {loadMathFont} from "@math-blocks/react-native/expo";
import {TEXT_FONT_FAMILY, TextFontsProvider} from "@khanacademy/perseus-native";
import {useFonts as useSkiaFonts} from "@shopify/react-native-skia";
import {useFonts} from "expo-font";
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
 * Lato, Khan Academy's text font, under the names Perseus Native's text and
 * the Wonder Blocks components ask for.
 */
const TEXT_FONTS = {
    "Lato-Regular": Lato.Lato_400Regular,
    "Lato-Italic": Lato.Lato_400Regular_Italic,
    "Lato-Bold": Lato.Lato_700Bold,
    "Lato-BoldItalic": Lato.Lato_700Bold_Italic,
    "Lato-Black": Lato.Lato_900Black,
};

/**
 * Lato again, for text that Skia draws, such as graphie labels. Skia can't
 * use the fonts expo-font loads.
 */
const SKIA_TEXT_FONTS = {
    [TEXT_FONT_FAMILY]: [Lato.Lato_400Regular, Lato.Lato_700Bold],
};

/**
 * Loads the text and math fonts and provides the math font to
 * math-blocks, showing a spinner until they're ready.
 */
export function MathFontProvider({children}: {children: React.ReactNode}) {
    const [fontData, setFontData] = React.useState<FontData | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [textFontsLoaded, textFontError] = useFonts(TEXT_FONTS);
    const skiaTextFonts = useSkiaFonts(SKIA_TEXT_FONTS);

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
    if (textFontError) {
        return (
            <View style={styles.center}>
                <Text>{`Couldn't load Lato: ${textFontError.message}`}</Text>
            </View>
        );
    }
    if (!fontData || !textFontsLoaded || !skiaTextFonts) {
        return (
            <View style={styles.center}>
                <ActivityIndicator />
            </View>
        );
    }
    return (
        <FontDataContext.Provider value={fontData}>
            <TextFontsProvider fonts={skiaTextFonts}>
                {children}
            </TextFontsProvider>
        </FontDataContext.Provider>
    );
}

const styles = StyleSheet.create({
    center: {flex: 1, alignItems: "center", justifyContent: "center"},
});
