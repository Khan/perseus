import {NumOne, NumZero} from "../ast/constants";
import {float, int, rational} from "../ast/nodes";
import {assertNever, denominator, numValue} from "../ast/traversal";

import {getDecimalPlaces, toDecimalPlaces} from "./float";

import type {FloatNode, IntNode, NumNode, RationalLikeNode} from "../ast/nodes";

/** Options that change how number arithmetic rounds. */
export type PrecisionOptions = {preciseFloats?: boolean};

/**
 * The greatest common divisor of two numbers. Euclid's method doesn't handle
 * non-integers well, so for those this says there's no common factor.
 */
export function gcd(a: number, b: number): number {
    a = Math.abs(a);
    b = Math.abs(b);

    if (a !== Math.floor(a) || b !== Math.floor(b)) {
        return 1;
    }

    // Stops on NaN too, which an infinite input produces.
    while (b !== 0 && !Number.isNaN(b)) {
        const mod = a % b;
        a = b;
        b = mod;
    }

    return a;
}

/** Reduces a fraction to lowest terms, as an int when it's whole. */
export function reduceRational(num: RationalLikeNode): RationalLikeNode {
    const d = denominator(num);
    const divisor = gcd(num.n, d);
    const n = num.n / divisor;
    const reducedD = d / divisor;
    return reducedD === 1 ? int(n) : rational(n, reducedD);
}

export function addNumbers(
    a: NumNode,
    b: NumNode,
    options?: PrecisionOptions,
): NumNode {
    if (a.kind !== "float" && b.kind !== "float") {
        const ad = denominator(a);
        const bd = denominator(b);
        return reduceRational(rational(a.n * bd + ad * b.n, ad * bd));
    }
    // A float on either side makes a float, with the float on the left.
    const [left, right] = a.kind === "float" ? [a, b] : [b, a];
    if (options?.preciseFloats) {
        return toDecimalPlaces(
            left.n + numValue(right),
            Math.max(getDecimalPlaces(left.n), getDecimalPlaces(right.n)),
        );
    }
    return float(left.n + numValue(right));
}

export function mulNumbers(
    a: NumNode,
    b: NumNode,
    options?: PrecisionOptions,
): NumNode {
    if (a.kind !== "float" && b.kind !== "float") {
        return reduceRational(
            rational(a.n * b.n, denominator(a) * denominator(b)),
        );
    }
    const [left, right] = a.kind === "float" ? [a, b] : [b, a];
    if (options?.preciseFloats) {
        return toDecimalPlaces(
            left.n * numValue(right),
            getDecimalPlaces(left.n) + getDecimalPlaces(right.n),
        );
    }
    return float(left.n * numValue(right));
}

export function negateNumber(num: NumNode): NumNode {
    switch (num.kind) {
        case "rational":
            return rational(-num.n, num.d);
        case "int":
            return int(-num.n);
        case "float":
            return float(-num.n);
        default:
            return assertNever(num);
    }
}

export function absNumber(num: NumNode): NumNode {
    switch (num.kind) {
        case "rational":
            return rational(Math.abs(num.n), num.d);
        case "int":
            return int(Math.abs(num.n));
        case "float":
            return float(Math.abs(num.n));
        default:
            return assertNever(num);
    }
}

/** Ints and floats are "simple" (one term); fractions aren't. */
export function isSimpleNumber(num: NumNode): boolean {
    return num.kind !== "rational";
}

/** Converts a non-repeating decimal (such as user input) to a fraction. */
export function floatAsRational(num: FloatNode): RationalLikeNode {
    const parts = num.n.toString().split(".");
    if (parts.length === 1) {
        return rational(num.n, 1);
    }
    const numerator = Number(parts.join(""));
    const d = Math.pow(10, parts[1].length);
    return reduceRational(rational(numerator, d));
}

export function asRational(num: NumNode): RationalLikeNode {
    return num.kind === "float" ? floatAsRational(num) : num;
}

export function numberDenominator(num: NumNode): IntNode {
    return int(denominator(asRational(num)));
}

/** The GCD of two numbers, as a number node. */
export function findNumberGCD(a: NumNode, b: NumNode): NumNode {
    if (a.kind === "float" || b.kind === "float") {
        return float(gcd(numValue(a), numValue(b)));
    }
    if (a.kind === "int" && b.kind === "int") {
        return int(gcd(a.n, b.n));
    }
    // At least one side is a fraction. The formula is symmetric, so it
    // doesn't matter which side the old `Rational.findGCD` ran on.
    const ad = denominator(a);
    const bd = denominator(b);
    return reduceRational(rational(gcd(a.n * bd, b.n * ad), ad * bd));
}

/**
 * The smaller of two numbers, preferring the first on a tie and skipping
 * NaN, like underscore's `_.min`.
 */
export function minNumber(a: NumNode, b: NumNode): NumNode {
    let result: NumNode | undefined;
    let lowest = Infinity;
    for (const num of [a, b]) {
        const value = numValue(num);
        if (value < lowest || (value === Infinity && result === undefined)) {
            result = num;
            lowest = value;
        }
    }
    return result ?? a;
}

/** The sum of a list of numbers, folded from 0 (the old `Add.reduce`). */
export function sumNumbers(
    nums: NumNode[],
    options?: PrecisionOptions,
): NumNode {
    return nums.reduce<NumNode>(
        (memo, num) => addNumbers(memo, num, options),
        NumZero,
    );
}

/** The product of a list of numbers, folded from 1 (the old `Mul.reduce`). */
export function productNumbers(
    nums: NumNode[],
    options?: PrecisionOptions,
): NumNode {
    return nums.reduce<NumNode>(
        (memo, num) => mulNumbers(memo, num, options),
        NumOne,
    );
}
