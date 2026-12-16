import {NumNeg, NumOne} from "../ast/constants";
import {flatten, handleNegative, replaceTerm} from "../ast/constructors";
import {add, int, mul, pow} from "../ast/nodes";
import {assertNever, isNum, numValue} from "../ast/traversal";
import {evaluate} from "../evaluate/evaluate";
import {absNumber, negateNumber} from "../numbers/rational";
import {print} from "../print/print";

import {collect} from "./collect";
import {simplify} from "./simplify";

import type {ExprNode, MulNode, Node} from "../ast/nodes";

function abstractMethod(node: Node): never {
    throw new Error("Abstract method - must override for expr: " + print(node));
}

/** The factors of a product, or the expression itself. */
export function getFactors(node: ExprNode): ExprNode[] {
    return node.kind === "mul" ? node.terms : [node];
}

/**
 * Whether the expression is certainly positive. Throws for a function call,
 * a unit or an equation, like the old KAS.
 */
export function isPositive(node: Node): boolean {
    switch (node.kind) {
        case "add":
        case "mul": {
            // Every term is checked, even after a negative one, so a term
            // that can't be checked throws, as it did in the old KAS.
            const results = node.terms.map((term) => isPositive(collect(term)));
            return results.every((result) => result);
        }
        case "pow": {
            if (isPositive(node.base)) {
                return true;
            }
            const exp = simplify(node.exp);
            return exp.kind === "int" && numValue(exp) % 2 === 0;
        }
        case "log": {
            const collected = collect(node);
            if (
                collected.kind === "log" &&
                isNum(collected.base) &&
                isNum(collected.power)
            ) {
                return evaluate(node) > 0;
            }
            return false;
        }
        case "trig": {
            const collected = collect(node);
            if (collected.kind === "trig" && isNum(collected.arg)) {
                return evaluate(node) > 0;
            }
            return false;
        }
        case "abs":
            return true;
        case "var":
            return false;
        case "const":
        case "rational":
        case "int":
        case "float":
            return evaluate(node) > 0;
        case "func":
        case "unit":
        case "eq":
            return abstractMethod(node);
        default:
            return assertNever(node);
    }
}

/** Whether the expression has a negative sign. */
export function isNegative(node: ExprNode): boolean {
    switch (node.kind) {
        case "add":
            return node.terms.map((term) => collect(term)).every(isNegative);
        case "mul":
            return getFactors(collect(node)).some(isNegative);
        case "rational":
        case "int":
        case "float":
            return numValue(node) < 0;
        case "pow":
        case "log":
        case "trig":
        case "abs":
        case "func":
        case "var":
        case "const":
        case "unit":
            return false;
        default:
            return assertNever(node);
    }
}

/** A factor of the expression that is certainly positive. */
export function asPositiveFactor(node: ExprNode): ExprNode {
    if (isNum(node)) {
        return isPositive(node) ? node : absNumber(node);
    }
    if (node.kind === "mul") {
        if (isPositive(node)) {
            return node;
        }
        return flatten(mul(getFactors(collect(node)).map(asPositiveFactor)));
    }
    if (node.kind === "pow") {
        if (isPositive(node)) {
            return node;
        }
        const exp = simplify(node.exp);
        if (exp.kind === "int") {
            const n = numValue(exp);
            if (n > 2) {
                // e.g. x^3 -> x^2
                return pow(node.base, int(n - 1));
            } else if (n < -2) {
                // e.g. x^-3 -> x^-2
                return pow(node.base, int(n + 1));
            }
        }
        return NumOne;
    }
    return isPositive(node) ? node : NumOne;
}

export function negate(node: ExprNode): ExprNode {
    if (isNum(node)) {
        return negateNumber(node);
    }
    if (node.kind === "add") {
        return add(node.terms.map(negate));
    }
    if (node.kind === "mul") {
        const num = node.terms.find(isNum);
        return num
            ? replaceTerm(node, num, negateNumber(num))
            : mul([NumNeg, ...node.terms]);
    }
    return mul([NumNeg, node]);
}

export function asMul(node: ExprNode): MulNode {
    return node.kind === "mul" ? node : mul([NumOne, node]);
}

/**
 * The absolute value of a number or a constant. The old KAS had no `abs`
 * for any other node, and threw.
 */
export function absolute(node: Node): ExprNode {
    if (isNum(node)) {
        return absNumber(node);
    }
    if (node.kind === "const") {
        return evaluate(node) > 0 ? node : handleNegative(node);
    }
    return abstractMethod(node);
}
