import {abs, eq, func, log, pow, seq, trig} from "./nodes";
import {assertNever} from "./traversal";

import type {ExprNode, Node} from "./nodes";

/**
 * Rebuilds a node from its transformed children, with fresh hints (the old
 * `recurse`). Leaves come back unchanged, hints and all, as they did in the
 * old KAS; a variable's subscript is never transformed.
 */
export function mapChildren(
    node: ExprNode,
    transform: (child: ExprNode) => ExprNode,
): ExprNode;
export function mapChildren(
    node: Node,
    transform: (child: ExprNode) => ExprNode,
): Node;
export function mapChildren(
    node: Node,
    transform: (child: ExprNode) => ExprNode,
): Node {
    switch (node.kind) {
        case "add":
        case "mul":
            return seq(node.kind, node.terms.map(transform));
        case "pow":
            return pow(transform(node.base), transform(node.exp));
        case "log":
            return log(transform(node.base), transform(node.power));
        case "trig":
            return trig(node.type, transform(node.arg));
        case "abs":
            return abs(transform(node.arg));
        case "func":
            return func(node.symbol, transform(node.arg));
        case "eq":
            return eq(transform(node.left), node.type, transform(node.right));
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
