import {NumOne} from "../ast/constants";
import {createOrAppend, flatten, handleNegative} from "../ast/constructors";
import {mul, pow} from "../ast/nodes";
import {assertNever, isNum, isSym, numValue, partition} from "../ast/traversal";
import {
    findNumberGCD,
    minNumber,
    numberDenominator,
    productNumbers,
} from "../numbers/rational";

import {collect} from "./collect";
import {equals} from "./normalize";
import {asMul, isNegative} from "./sign";

import type {ExprNode, PowNode} from "../ast/nodes";

/** The greatest common divisor of an expression and a factor. */
export function findGCD(node: ExprNode, factor: ExprNode): ExprNode {
    switch (node.kind) {
        case "mul":
            return flatten(
                mul(node.terms.map((term) => findGCD(term, factor))),
            );
        case "pow":
            return powGCD(node, factor);
        case "func":
        case "var":
        case "const":
        case "unit":
            if (isSym(factor) || isNum(factor)) {
                return equals(node, factor) ? node : NumOne;
            }
            return findGCD(factor, node);
        case "rational":
        case "int":
        case "float":
            return isNum(factor)
                ? findNumberGCD(node, factor)
                : findGCD(factor, node);
        case "add":
        case "log":
        case "trig":
        case "abs":
            return equals(node, factor) ? factor : NumOne;
        default:
            return assertNever(node);
    }
}

function powGCD(node: PowNode, factor: ExprNode): ExprNode {
    const [base, exp] =
        factor.kind === "pow" ? [factor.base, factor.exp] : [factor, NumOne];

    // GCD is only relevant if same base
    if (equals(node.base, base)) {
        if (equals(node.exp, exp)) {
            // exact match
            // e.g. GCD(x^y^z, x^y^z) -> x^y^z
            return node;
        } else if (isNum(node.exp) && isNum(exp)) {
            // two numerical exponents
            // e.g. GCD(x^3, x^2) -> x^2
            return collect(pow(node.base, minNumber(node.exp, exp)));
        } else if (isNum(node.exp) || isNum(exp)) {
            // one numerical exponent
            // e.g. GCD(x^2, x^y) -> 1
            return NumOne;
        }

        const [numbersA, othersA] = partition(asMul(node.exp).terms, isNum);
        const [numbersB, othersB] = partition(asMul(exp).terms, isNum);

        if (equals(mul(othersA), mul(othersB))) {
            // exponents match except for coefficient
            // e.g. GCD(x^3y, x^y) -> x^y
            const coefficient = minNumber(
                productNumbers(numbersA),
                productNumbers(numbersB),
            );
            const product = flatten(mul([coefficient, flatten(mul(othersA))]));
            return collect(pow(base, product));
        }
    }

    return NumOne;
}

/** The expression's denominator, ignoring hints. */
export function getDenominator(node: ExprNode): ExprNode {
    switch (node.kind) {
        case "add":
        case "mul":
            return flatten(mul(node.terms.map(getDenominator)));
        case "pow":
            return powDenominator(node);
        case "rational":
        case "int":
        case "float":
            return numberDenominator(node);
        case "log":
        case "trig":
        case "abs":
        case "func":
        case "var":
        case "const":
        case "unit":
            return NumOne;
        default:
            return assertNever(node);
    }
}

/**
 * With a negative exponent, the denominator includes the base's own
 * denominator too.
 */
function powDenominator(node: PowNode): ExprNode {
    const {base, exp} = node;
    if (isNum(exp) && numValue(exp) === -1) {
        return flatten(createOrAppend("mul", base, getDenominator(base)));
    } else if (isNegative(exp)) {
        const positive = pow(base, collect(handleNegative(exp)));
        return flatten(
            createOrAppend("mul", positive, getDenominator(collect(positive))),
        );
    } else if (isNum(base)) {
        return collect(pow(getDenominator(base), exp));
    }
    return NumOne;
}
