import {float, func} from "../ast/nodes";
import {mapChildren} from "../ast/rebuild";
import {has} from "../ast/traversal";
import {TOLERANCE} from "../numbers/float";

import {evaluate} from "./evaluate";

import type {EvalVars} from "./evaluate";
import type {ExprNode} from "../ast/nodes";

/**
 * Evaluates as much of the expression as possible: everything except units
 * and function calls, rounded to the comparison tolerance.
 */
export function partialEvaluate(node: ExprNode, vars: EvalVars): ExprNode {
    if (node.kind === "unit") {
        return node;
    } else if (!has(node, "func")) {
        return float(+evaluate(node, vars).toFixed(TOLERANCE));
    } else if (node.kind === "func") {
        return func(node.symbol, partialEvaluate(node.arg, vars));
    }
    return mapChildren(node, (child) => partialEvaluate(child, vars));
}
