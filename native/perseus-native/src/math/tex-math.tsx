import {useFontData} from "@math-blocks/react-common";
import * as React from "react";
import {ScrollView, Text, View} from "react-native";

import {createThemedStyles, typography, usePerseusTheme} from "../ui/theme";

import {MathDrawing} from "./math-drawing";
import {parseContentTex, typesetMath} from "./typeset";

type Props = {
    /** KA content TeX, before preprocessing. */
    readonly tex: string;
    /**
     * Block math is centred on a line of its own. It's still typeset in
     * text style, as MathJax does for Perseus's block math; content that
     * wants display style says `\displaystyle`.
     */
    readonly display?: boolean;
    readonly fontSize?: number;
    readonly color?: string;
};

/**
 * Draws content TeX with math-blocks, sitting on the baseline of the text
 * around it.
 *
 * The view's first child is a spacer as tall as the math's ascent, so the
 * layout (Yoga on phones, CSS on the web) takes the view's baseline from
 * the bottom of the spacer. In a row with `alignItems: "baseline"`, the
 * math then sits on the same baseline as the text beside it. The drawing
 * is positioned over both spacers.
 */
export function TeXMath({
    tex,
    display = false,
    fontSize = typography.fontSize * typography.mathScale,
    color,
}: Props) {
    const theme = usePerseusTheme();
    const styles = useStyles();
    const fontData = useFontData("TeXMath");
    const parsed = parseContentTex(tex, theme.mathColors);
    const math = React.useMemo(
        () =>
            parsed.row == null
                ? null
                : typesetMath(parsed.row, fontData, {fontSize, display: false}),
        [parsed.row, fontData, fontSize],
    );

    if (math == null) {
        return (
            <Text
                style={styles.error}
                aria-label={`Math that couldn't be drawn: ${tex}`}
            >
                {tex}
            </Text>
        );
    }

    const drawing = (
        <View role="img" aria-label={tex} style={{width: math.width}}>
            <View style={{height: math.ascent}} />
            <View style={{height: math.descent}} />
            <View style={styles.drawing} pointerEvents="none">
                <MathDrawing
                    math={math}
                    color={color ?? theme.colors.text}
                    cacheKey={`${theme.scheme}|${fontSize}|${tex}`}
                />
            </View>
        </View>
    );

    if (!display) {
        return drawing;
    }
    // Wide block math scrolls sideways rather than overflowing the screen,
    // as on the web.
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.blockContent}
            style={styles.block}
        >
            {drawing}
        </ScrollView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    drawing: {position: "absolute", top: 0, left: 0},
    error: {
        color: colors.red,
        fontFamily: "monospace",
        fontSize: 14,
    },
    block: {flexGrow: 0},
    blockContent: {flexGrow: 1, justifyContent: "center"},
}));
