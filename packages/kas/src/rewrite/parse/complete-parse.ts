import {abs, eq, func, log, pow, seq} from "../ast/nodes";
import {assertNever} from "../ast/traversal";

import type {ExprNode, Node, TrigNode} from "../ast/nodes";

/** A trig node without its parse-time exponent, keeping its hints. */
export function withoutExp(node: TrigNode): TrigNode {
    const {exp: _exp, ...rest} = node;
    return rest;
}

/**
 * Finishes a parse: turns `sin^2 x` (a trig node carrying an exponent) into
 * `sin(x)^2`. Like the old KAS, this rebuilds every node above a leaf with
 * fresh hints, and doesn't look inside a trig node's argument.
 */
export function completeParse(node: ExprNode): ExprNode;
export function completeParse(node: Node): Node;
export function completeParse(node: Node): Node {
    if (node.kind === "eq") {
        return eq(
            completeParseExpr(node.left),
            node.type,
            completeParseExpr(node.right),
        );
    }
    return completeParseExpr(node);
}

function completeParseExpr(node: ExprNode): ExprNode {
    switch (node.kind) {
        case "trig":
            return node.exp ? pow(withoutExp(node), node.exp) : node;
        case "add":
        case "mul":
            return seq(node.kind, node.terms.map(completeParseExpr));
        case "pow":
            return pow(
                completeParseExpr(node.base),
                completeParseExpr(node.exp),
            );
        case "log":
            return log(
                completeParseExpr(node.base),
                completeParseExpr(node.power),
            );
        case "abs":
            return abs(completeParseExpr(node.arg));
        case "func":
            return func(node.symbol, completeParseExpr(node.arg));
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
