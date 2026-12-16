import {float} from "../ast/nodes";

import type {FloatNode} from "../ast/nodes";

/** Comparison tolerance and `partialEval` rounding, in decimal places. */
export const TOLERANCE = 9;

/**
 * The number of digits after the decimal point, allowing for scientific
 * notation. Based on http://stackoverflow.com/a/10454560/2571482
 */
export function getDecimalPlaces(n: number): number {
    // The pattern can match the empty string, so it always matches.
    const [, decimals, exponent] =
        ("" + n).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/) ?? [];
    return Math.max(
        0,
        (decimals ? decimals.length : 0) - (exponent ? +exponent : 0),
    );
}

/**
 * Accounts for floating point imprecision by explicitly controlling the
 * number of decimal places in common operations (e.g. +, *, ^).
 */
export function toDecimalPlaces(n: number, places: number): FloatNode {
    return float(+n.toFixed(Math.min(places, 20)));
}
