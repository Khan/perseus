import {isSimplified} from "../transform/simplify";

import {compareEquations} from "./compare-equations";
import {compareExpressions} from "./compare-expressions";
import {defaultRng} from "./random";
import {sameForm} from "./same-form";

import type {Rng} from "./random";
import type {Node} from "../ast/nodes";
import type {CompareOptions, CompareResult} from "../types";

/** Semantic equality; an equation never equals an expression. */
export function semanticallyEqual(a: Node, b: Node, rng: Rng): boolean {
    if (a.kind === "eq") {
        return b.kind === "eq" && compareEquations(a, b, rng);
    }
    return b.kind !== "eq" && compareExpressions(a, b, rng);
}

/**
 * Compares two parsed expressions: semantically, then optionally for form
 * and for whether the first is simplified.
 */
export function compare(
    a: Node,
    b: Node,
    options: CompareOptions = {},
    rng: Rng = defaultRng,
): CompareResult {
    if (!semanticallyEqual(a, b, rng)) {
        return {equal: false, message: null, reason: "not-equal"};
    }

    if (options.form && !sameForm(a, b)) {
        return {
            equal: false,
            message: "Your answer is not in the correct form.",
            reason: "wrong-form",
        };
    }

    if (options.simplify && !isSimplified(a)) {
        return {
            equal: false,
            message: "Your answer is not fully expanded and simplified.",
            reason: "not-simplified",
        };
    }

    return {equal: true, message: null, reason: "equal"};
}
