import {float, rational, pow} from "../ast/nodes";
import {denominator, numValue} from "../ast/traversal";
import {evaluate} from "../evaluate/evaluate";
import {getDecimalPlaces, toDecimalPlaces} from "../numbers/float";
import {reduceRational} from "../numbers/rational";

import type {NumNode} from "../ast/nodes";
import type {PrecisionOptions} from "../numbers/rational";

/**
 * Raises a number to a numeric power (the old `raiseToThe`). A fraction
 * stays exact for an integer exponent; anything else becomes a float.
 */
export function raiseNumber(
    base: NumNode,
    exp: NumNode,
    options?: PrecisionOptions,
): NumNode {
    if (base.kind === "float") {
        return raiseFloat(base.n, exp, options);
    }
    if (exp.kind === "int") {
        const n = Math.pow(base.n, Math.abs(exp.n));
        const d = Math.pow(denominator(base), Math.abs(exp.n));
        return exp.n > 0
            ? reduceRational(rational(n, d))
            : reduceRational(rational(d, n));
    }
    // The old code dropped the options here.
    return raiseFloat(numValue(base), exp);
}

function raiseFloat(
    n: number,
    exp: NumNode,
    options?: PrecisionOptions,
): NumNode {
    const value = evaluate(pow(float(n), exp));
    if (options?.preciseFloats && exp.kind === "int" && exp.n > 1) {
        return toDecimalPlaces(value, getDecimalPlaces(n) * exp.n);
    }
    return float(value);
}
