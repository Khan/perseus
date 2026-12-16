import {classNames} from "../ast/nodes";
import {assertNever} from "../ast/traversal";

import {printKey} from "./print";

import type {Node} from "../ast/nodes";

/**
 * A string showing the node structure, for tests and debugging. Uses each
 * kind's old class name, without relying on `constructor.name`.
 */
export function repr(node: Node): string {
    switch (node.kind) {
        case "add":
        case "mul":
            return named(node, node.terms.map(repr));
        case "pow":
            return named(node, [repr(node.base), repr(node.exp)]);
        case "log":
            return named(node, [repr(node.base), repr(node.power)]);
        case "trig":
            return named(node, [node.type, repr(node.arg)]);
        case "abs":
            return named(node, [repr(node.arg)]);
        case "eq":
            return named(node, [repr(node.left), node.type, repr(node.right)]);
        case "func":
            return named(node, [node.symbol, repr(node.arg)]);
        case "const":
        case "unit":
            return named(node, [node.symbol]);
        case "var":
            return named(node, [printKey(node)]);
        // A number shows just its value.
        case "rational":
        case "int":
        case "float":
            return printKey(node);
        default:
            return assertNever(node);
    }
}

function named(node: Node, args: string[]): string {
    return classNames[node.kind] + "(" + args.join(",") + ")";
}
