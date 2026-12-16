import {isEquality} from "../equation/equation";
import {equals, normalize} from "../transform/normalize";
import {strip} from "../transform/strip";

import type {EqNode, ExprNode, Node} from "../ast/nodes";

function sameExprForm(a: ExprNode, b: ExprNode): boolean {
    return equals(strip(a), strip(b));
}

function sameEquationForm(a: EqNode, b: EqNode): boolean {
    const eq1 = normalize(a);
    const eq2 = normalize(b);

    const same =
        sameExprForm(eq1.left, eq2.left) && sameExprForm(eq1.right, eq2.right);

    if (isEquality(eq1)) {
        // equals and not-equals can swap sides
        return (
            same ||
            (sameExprForm(eq1.left, eq2.right) &&
                sameExprForm(eq1.right, eq2.left))
        );
    }
    return same;
}

/**
 * Whether two expressions have the same structure, ignoring negative signs
 * and the order of commutative terms. Only meaningful after `compare` says
 * they're equal, which also means both are equations or neither is.
 */
export function sameForm(a: Node, b: Node): boolean {
    if (a.kind === "eq" && b.kind === "eq") {
        return sameEquationForm(a, b);
    }
    // The old KAS threw comparing an equation's sides with an expression,
    // and compared an expression with an equation as stripped trees.
    if (a.kind === "eq") {
        throw new TypeError(
            "Cannot compare the form of an equation and an expression",
        );
    }
    return equals(strip(a), strip(b));
}
