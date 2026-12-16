import {isEquationSimplified} from "../equation/equation";

import {collect} from "./collect";
import {expand} from "./expand";
import {factor} from "./factor";
import {equals} from "./normalize";

import type {TransformOptions} from "./options";
import type {ExprNode, Node} from "../ast/nodes";

/**
 * Factors and collects, then expands and collects, rolling back each step
 * that collect didn't change, until the expression stops changing (or once,
 * with `once`).
 */
export function simplify(node: ExprNode, options?: TransformOptions): ExprNode;
export function simplify(node: Node, options?: TransformOptions): Node;
export function simplify(node: Node, options?: TransformOptions): Node {
    const opts = {once: false, ...options};

    // Attempt to factor and collect
    const step1 = factor(node, opts);
    let step2 = collect(step1, opts);

    // Rollback if collect didn't do anything
    if (equals(step1, step2)) {
        step2 = collect(node, opts);
    }

    // Attempt to expand and collect
    const step3 = expand(step2);
    let step4 = collect(step3, opts);

    // Rollback if collect didn't do anything
    if (equals(step3, step4)) {
        step4 = collect(step2, opts);
    }

    if (opts.once || equals(node, step4)) {
        return step4;
    }
    return simplify(step4, opts);
}

/**
 * Whether simplifying wouldn't change the expression. An equation is asked
 * whether it would be simplified as an expression set to zero.
 */
export function isSimplified(node: Node): boolean {
    if (node.kind === "eq") {
        return isEquationSimplified(node);
    }
    return equals(node, simplify(node));
}
