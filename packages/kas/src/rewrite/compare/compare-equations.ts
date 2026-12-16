import {handleNegative} from "../ast/constructors";
import {asExpr, divideThrough, isEquality} from "../equation/equation";
import {collect} from "../transform/collect";
import {normalize} from "../transform/normalize";

import {compareExpressions} from "./compare-expressions";

import type {Rng} from "./random";
import type {EqNode} from "../ast/nodes";

/**
 * Semantic equality of equations: the same relation, and the same
 * expression once each is moved to one side and divided through.
 */
export function compareEquations(a: EqNode, b: EqNode, rng: Rng): boolean {
    const eq1 = normalize(a);
    const eq2 = normalize(b);

    if (eq1.type !== eq2.type) {
        return false;
    }

    // need to collect to properly factor out common factors
    // e.g x+2x=6 -> 3x=6 -> 3x-6(=0) -> x-2(=0)
    const expr1 = divideThrough(eq1, collect(asExpr(eq1, true)));
    const expr2 = divideThrough(eq2, collect(asExpr(eq2, true)));

    if (isEquality(eq1)) {
        // equals and not-equals can be subtracted either way
        return (
            compareExpressions(expr1, expr2, rng) ||
            compareExpressions(expr1, handleNegative(expr2), rng)
        );
    }
    return compareExpressions(expr1, expr2, rng);
}
