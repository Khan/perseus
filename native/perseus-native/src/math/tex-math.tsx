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
 * The view is as tall as the math's ascent, with its descent as a margin
 * below it. A view with no children in its flow has its baseline at its
 * bottom, in Yoga on phones and in CSS on the web, so in a row with
 * `alignItems: "baseline"` the math sits on the same baseline as the text
 * beside it, and the margin makes room for its descent. The drawing is
 * positioned over both.
 *
 * Yoga can't take a baseline from a view's children while it measures a
 * row (they aren't measured yet), and then leaves the view out of the
 * row's height, so the math would overlap the lines after it.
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
                : typesetMath(parsed.row, fontData, {
                      fontSize,
                      display: startsInDisplayStyle(tex),
                  }),
        [parsed.row, fontData, fontSize, tex],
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
        <View
            role="img"
            aria-label={tex}
            style={{
                width: math.width,
                height: math.ascent,
                marginBottom: math.descent,
            }}
        >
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

/**
 * Whether TeX asks for display style from its start, as `\dfrac{1}{2}` or
 * `\displaystyle x^2` do. math-blocks' parser reads `\dfrac` as `\frac`
 * and drops `\displaystyle`, so the whole math is typeset in display style
 * instead, as MathJax draws it on the web.
 */
function startsInDisplayStyle(tex: string): boolean {
    return /^\s*\\(?:dfrac|displaystyle)(?![a-zA-Z])/.test(tex);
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
