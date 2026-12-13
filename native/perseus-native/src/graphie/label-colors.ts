import {KA_MATH_COLORS} from "@khanacademy/perseus-tex";
import {Skia} from "@shopify/react-native-skia";

import type {PerseusTheme} from "../ui/theme";
import type {MathColorName} from "@khanacademy/perseus-tex";

type RGB = readonly [number, number, number];

function toRGB(css: string): RGB {
    const [r, g, b] = Skia.Color(css);
    return [r * 255, g * 255, b * 255];
}

/**
 * How different two colours look: the "redmean" approximation, without
 * its square root, as web Perseus's `diffColors`.
 */
function colorDistance(a: RGB, b: RGB): number {
    const redMean = (a[0] + b[0]) / 2;
    const dr = a[0] - b[0];
    const dg = a[1] - b[1];
    const db = a[2] - b[2];
    return (
        (2 + redMean / 256) * dr * dr +
        4 * dg * dg +
        (2 + (255 - redMean) / 256) * db * db
    );
}

const BLACK: RGB = [0, 0, 0];
const MATH_COLOR_NAMES: ReadonlyArray<MathColorName> = [
    "blue",
    "green",
    "gray",
    "grayH",
    "grayI",
    "purple",
    "purpleD",
    "pink",
    "gold",
    "red",
];

/**
 * The colour to draw a graphie label in. As web Perseus's
 * `toClosestMathColor`, the authored colour becomes the closest of KA's
 * math colours, in the theme, so labels stay readable in dark mode. A
 * colour closer to black than to any of them is the text colour.
 */
export function labelColor(
    authored: string | undefined,
    theme: PerseusTheme,
): string {
    if (authored == null) {
        return theme.colors.text;
    }
    const target = toRGB(authored);
    let best = theme.colors.text;
    let bestDistance = colorDistance(target, BLACK);
    for (const name of MATH_COLOR_NAMES) {
        const distance = colorDistance(target, toRGB(KA_MATH_COLORS[name]));
        if (distance < bestDistance) {
            best = theme.mathColors[name];
            bestDistance = distance;
        }
    }
    return best;
}
