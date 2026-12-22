import {ConstE} from "../ast/constants";
import {assertNever, isNum, isSeq, isSym} from "../ast/traversal";
import {equals} from "../transform/normalize";

import type {LogNode, Node, VarNode} from "../ast/nodes";

/**
 * Whether a power's base needs parentheses to parse back as the base. The
 * old KAS added them only around sums, products and powers, so
 * `sin(x)^(y)` parsed back as `sin(x^(y))`, `-2^(x)` as `-(2^(x))` and
 * `2/3^(x)` as `2/(3^(x))`.
 */
function needsParentheses(base: Node, roundTrips: boolean): boolean {
    if (isSeq(base) || base.kind === "pow") {
        return true;
    }
    if (!roundTrips) {
        return false;
    }
    switch (base.kind) {
        case "trig":
        case "log":
        case "rational":
            return true;
        case "int":
        case "float":
            return base.n < 0;
        default:
            return false;
    }
}

function printNode(node: Node, roundTrips: boolean): string {
    function recurse(child: Node): string {
        return printNode(child, roundTrips);
    }
    switch (node.kind) {
        case "add":
            return node.terms.map(recurse).join("+");
        case "mul":
            return node.terms
                .map((term) =>
                    term.kind === "add"
                        ? "(" + recurse(term) + ")"
                        : recurse(term),
                )
                .join("*");
        case "pow": {
            let base = recurse(node.base);
            if (needsParentheses(node.base, roundTrips)) {
                base = "(" + base + ")";
            }
            return base + "^(" + recurse(node.exp) + ")";
        }
        case "log": {
            const power = "(" + recurse(node.power) + ")";
            return isNaturalLog(node)
                ? "ln" + power
                : "log_(" + recurse(node.base) + ") " + power;
        }
        case "trig":
            return node.type + "(" + recurse(node.arg) + ")";
        case "abs":
            return "abs(" + recurse(node.arg) + ")";
        case "eq":
            return recurse(node.left) + node.type + recurse(node.right);
        case "func":
            return node.symbol + "(" + recurse(node.arg) + ")";
        case "var":
            return node.subscript
                ? node.symbol + "_(" + recurse(node.subscript) + ")"
                : node.symbol;
        case "const":
        case "unit":
            return node.symbol;
        case "rational":
            return node.n.toString() + "/" + node.d.toString();
        case "int":
        case "float":
            return node.n.toString();
        default:
            return assertNever(node);
    }
}

/**
 * Prints a string that unambiguously represents the expression and is valid
 * as input to `parse`, which parses it back to the same expression.
 */
export function print(node: Node): string {
    return printNode(node, true);
}

/**
 * The old KAS's printing, which sorting, grouping and equality checks use
 * as a key, so that `print`'s round-trip fix (`print-power-base-parentheses`)
 * doesn't change the order or results of transforms.
 */
export function printKey(node: Node): string {
    return printNode(node, false);
}

export function isNaturalLog(node: LogNode): boolean {
    return equals(node.base, ConstE);
}

/**
 * Prints a variable for evaluation: a subscript that is a single number or
 * symbol prints without parentheses (`x_1`, `x_a`).
 */
export function prettyPrint(node: VarNode): string {
    const sub = node.subscript;
    if (sub && (isNum(sub) || isSym(sub))) {
        return node.symbol + "_" + printKey(sub);
    }
    return printKey(node);
}
