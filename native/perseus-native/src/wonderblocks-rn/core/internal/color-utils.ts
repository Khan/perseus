// Perseus Native change: the palette, not color.ts, to avoid a require cycle.
import {Color} from '../palette';

/**
 * A tiny color manipulation library.
 *
 * NOTE (bryan): This is essentially copy-pasted from webapp:
 * webapp/javascript/shared-styles-package/color.js
 *
 */

const hexColorRegexp = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;
const rgbaColorRegexp =
    /^rgba\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3}),\s*(\d*(?:\.\d+)?)\)$/i;

export type ColorRGBa = {
    r: number;
    g: number;
    b: number;
    a: number;
};

// TODO (bryan): write unit tests! Mixing a color with itself or 0-alpha should return self, etc.
export const wonderColorMixer = {
    // Solid white + %tint
    whiteWithTint(tintHex: string, tintPercentage: number): string {
        return wonderColorMixer.mix(Color.white, tintHex, tintPercentage);
    },
    // Solid tint + %white
    tintWithWhite(tintHex: string, whitePercentage: number): string {
        return wonderColorMixer.mix(tintHex, Color.white, whitePercentage);
    },
    // Solid tint + %offBlack
    tintWithOffBlack(tintHex: string, offBlackPercentage: number): string {
        return wonderColorMixer.mix(
            tintHex,
            Color.offBlack,
            offBlackPercentage,
        );
    },
    // tintA + %(tintB)
    mix(tintHexA: string, tintHexB: string, percentageB: number): string {
        const tintA = colorUtil.parse(tintHexA);
        const tintB = colorUtil.parse(tintHexB);
        const tintBAlpha = colorUtil.fade(tintB, percentageB);
        const result = colorUtil.mix(tintBAlpha, tintA);
        const resultFormatted = colorUtil.formatHex(result);
        return resultFormatted;
    },
} as const;

// These are "internal" to the file - if you need a color-mixing funciton,
// plop it up in colorUtil above!
const colorUtil = {
    // Parse a color in #abcdef form into an object with r,g,b,a keys.
    // TODO(emily): Add parsing for other formats as well.
    parse(color: string) {
        const hexMatch = color.match(hexColorRegexp);
        if (hexMatch) {
            return {
                r: parseInt(hexMatch[1], 16) / 255,
                g: parseInt(hexMatch[2], 16) / 255,
                b: parseInt(hexMatch[3], 16) / 255,
                a: 1,
            };
        } else {
            const rgbaMatch = color.match(rgbaColorRegexp);
            if (rgbaMatch) {
                return {
                    r: parseInt(rgbaMatch[1]) / 255,
                    g: parseInt(rgbaMatch[2]) / 255,
                    b: parseInt(rgbaMatch[3]) / 255,
                    a: parseInt(rgbaMatch[4]),
                };
            } else {
                throw new Error(`Failed to parse color: ${color}`);
            }
        }
    },

    // Darken a color by a percentage.
    darken(color: ColorRGBa, percentage: number) {
        return {
            r: color.r * (1 - percentage),
            g: color.g * (1 - percentage),
            b: color.b * (1 - percentage),
            a: color.a,
        };
    },

    // Lighten a color by a percentage.
    lighten(color: ColorRGBa, percentage: number) {
        return {
            r: color.r * (1 + percentage),
            g: color.g * (1 + percentage),
            b: color.b * (1 + percentage),
            a: color.a,
        };
    },

    // Set the alpha value of a color.
    fade(color: ColorRGBa, percentage: number) {
        return {
            ...color,
            a: percentage,
        };
    },

    // Mix a color into a background color, using the alpha channel of the base
    // color to determine the linear blend.
    mix(color: ColorRGBa, background: ColorRGBa) {
        return {
            r: color.r * color.a + background.r * (1 - color.a),
            g: color.g * color.a + background.g * (1 - color.a),
            b: color.b * color.a + background.b * (1 - color.a),
            a: 1,
        };
    },

    // Mix with black.
    // This differs from "darken" because mixing with black desaturates,
    // whereas simply lowering the numbers tends to increase saturation.
    mixWithBlack(color: ColorRGBa, amount: number) {
        const black = {r: 0, g: 0, b: 0, a: amount} as const;

        return colorUtil.mix(black, color);
    },

    // Mix with white.
    // This differs from "lighten" because mixing with white desaturates,
    // whereas simply lowering the numbers tends to increase saturation.
    mixWithWhite(color: ColorRGBa, amount: number) {
        const white = {r: 1, g: 1, b: 1, a: amount} as const;

        return colorUtil.mix(white, color);
    },

    // Stringify the color in an `rgba()` format.
    formatRGBa(color: ColorRGBa) {
        return (
            'rgba(' +
            `${Math.floor(color.r * 255)}, ${Math.floor(color.g * 255)}, ` +
            `${Math.floor(color.b * 255)}, ${color.a.toFixed(2)})`
        );
    },

    // Used in `formatHex` to parse a single r/g/b value
    componentToHex(component: number) {
        const roundedNumber = Math.floor(component * 255);
        const hex = roundedNumber.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    },

    // Stringify the color in a hex (#ff0000) format.
    // NOTE: This strips out the `a` component!
    formatHex(color: ColorRGBa) {
        return (
            '#' +
            colorUtil.componentToHex(color.r) +
            colorUtil.componentToHex(color.g) +
            colorUtil.componentToHex(color.b)
        );
    },
} as const;
