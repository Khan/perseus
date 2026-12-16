import {flatten} from "../ast/constructors";
import {mul} from "../ast/nodes";
import {mapChildren} from "../ast/rebuild";
import {isNum} from "../ast/traversal";
import {absNumber} from "../numbers/rational";

import type {ExprNode, Node} from "../ast/nodes";

/** Removes all negative signs. */
export function strip(node: ExprNode): ExprNode;
export function strip(node: Node): Node;
export function strip(node: Node): Node {
    if (isNum(node)) {
        return absNumber(node);
    }
    if (node.kind === "mul") {
        return flatten(mul(node.terms.map((term) => strip(term))));
    }
    return mapChildren(node, (child) => strip(child));
}
