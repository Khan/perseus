import {ConstE} from "../ast/constants";
import {assertNever, isNum, isSeq, isSym} from "../ast/traversal";
import {equals} from "../transform/normalize";

import type {LogNode, Node, VarNode} from "../ast/nodes";

/**
 * Prints a string that unambiguously represents the expression and is valid
 * as input to `parse`.
 */
export function print(node: Node): string {
    switch (node.kind) {
        case "add":
            return node.terms.map(print).join("+");
        case "mul":
            return node.terms
                .map((term) =>
                    term.kind === "add" ? "(" + print(term) + ")" : print(term),
                )
                .join("*");
        case "pow": {
            let base = print(node.base);
            if (isSeq(node.base) || node.base.kind === "pow") {
                base = "(" + base + ")";
            }
            return base + "^(" + print(node.exp) + ")";
        }
        case "log": {
            const power = "(" + print(node.power) + ")";
            return isNaturalLog(node)
                ? "ln" + power
                : "log_(" + print(node.base) + ") " + power;
        }
        case "trig":
            return node.type + "(" + print(node.arg) + ")";
        case "abs":
            return "abs(" + print(node.arg) + ")";
        case "eq":
            return print(node.left) + node.type + print(node.right);
        case "func":
            return node.symbol + "(" + print(node.arg) + ")";
        case "var":
            return node.subscript
                ? node.symbol + "_(" + print(node.subscript) + ")"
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
        return node.symbol + "_" + print(sub);
    }
    return print(node);
}
