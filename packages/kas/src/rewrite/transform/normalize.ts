import {abs, eq, func, log, pow, seq, trig} from "../ast/nodes";
import {assertNever} from "../ast/traversal";
import {printKey} from "../print/print";

import type {EqNode, ExprNode, Node} from "../ast/nodes";

/**
 * Sorts a list by a string key, keeping the original order for equal keys
 * (underscore's `_.sortBy`).
 */
export function sortByKey<T>(items: T[], key: (item: T) => string): T[] {
    return items
        .map((item, index) => ({item, index, key: key(item)}))
        .sort((a, b) => {
            if (a.key !== b.key) {
                return a.key > b.key ? 1 : -1;
            }
            return a.index - b.index;
        })
        .map(({item}) => item);
}

/** Canonically reorders all commutative elements. */
export function normalize(node: ExprNode): ExprNode;
export function normalize(node: EqNode): EqNode;
export function normalize(node: Node): Node;
export function normalize(node: Node): Node {
    return node.kind === "eq" ? normalizeEquation(node) : normalizeExpr(node);
}

function normalizeExpr(node: ExprNode): ExprNode {
    switch (node.kind) {
        case "add":
        case "mul":
            return seq(
                node.kind,
                sortByKey(node.terms.map(normalizeExpr), printKey),
            );
        case "pow":
            return pow(normalizeExpr(node.base), normalizeExpr(node.exp));
        case "log":
            return log(normalizeExpr(node.base), normalizeExpr(node.power));
        case "trig":
            return trig(node.type, normalizeExpr(node.arg));
        case "abs":
            return abs(normalizeExpr(node.arg));
        case "func":
            return func(node.symbol, normalizeExpr(node.arg));
        case "var":
        case "const":
        case "unit":
        case "rational":
        case "int":
        case "float":
            return node;
        default:
            return assertNever(node);
    }
}

/** Inequalities are rewritten to have the smaller side on the left. */
function normalizeEquation(node: EqNode): EqNode {
    const left = normalizeExpr(node.left);
    const right = normalizeExpr(node.right);
    if (node.type === ">") {
        return eq(right, "<", left);
    }
    if (node.type === ">=") {
        return eq(right, "<=", left);
    }
    return eq(left, node.type, right);
}

/** Strict syntactic equality: equal once normalized and printed. */
export function equals(a: Node, b: Node): boolean {
    return printKey(normalize(a)) === printKey(normalize(b));
}
