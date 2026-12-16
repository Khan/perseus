import {NumDiv, NumOne} from "../ast/constants";
import {
    createOrAppend,
    flatten,
    handleDivide,
    handleNegative,
} from "../ast/constructors";
import {add, mul, pow} from "../ast/nodes";
import {has, isNum, numValue, partition} from "../ast/traversal";
import {getVars} from "../evaluate/symbols";
import {isSimpleNumber} from "../numbers/rational";
import {collect} from "../transform/collect";
import {factor} from "../transform/factor";
import {getDenominator} from "../transform/gcd";
import {equals} from "../transform/normalize";
import {asPositiveFactor, isPositive, negate} from "../transform/sign";
import {isSimplified, simplify} from "../transform/simplify";

import type {AddNode, EqNode, ExprNode, VarNode} from "../ast/nodes";

/** Whether the relation is = or ≠, which can be multiplied through by anything. */
export function isEquality(node: EqNode): boolean {
    return node.type === "=" || node.type === "<>";
}

function isZero(node: ExprNode): boolean {
    return isNum(node) && isSimpleNumber(node) && numValue(node) === 0;
}

function isAdd(node: ExprNode): node is AddNode {
    return node.kind === "add";
}

/**
 * Converts the equation to an expression set to zero, multiplied through by
 * every denominator. e.g. y/2=x/4 -> y/2-x/4(=0) -> 2y-x(=0). Unless
 * `unfactored`, it then divides through by common factors.
 */
export function asExpr(node: EqNode, unfactored = false): ExprNode {
    let terms: ExprNode[] = [];

    if (node.left.kind === "add") {
        terms = [...node.left.terms];
    } else if (!isZero(node.left)) {
        terms = [node.left];
    }

    if (node.right.kind === "add") {
        terms = terms.concat(node.right.terms.map(negate));
    } else if (!isZero(node.right)) {
        terms.push(negate(node.right));
    }

    const isInequality = !isEquality(node);

    // Collect each term on its own to turn simple expressions into numbers
    // that might have denominators, keeping float precision: no irrational
    // floats may appear before this returns, because they have no exact
    // denominator...
    terms = terms.map((term) => collect(term, {preciseFloats: true}));

    // ...then multiply through by every denominator.
    for (let i = 0; i < terms.length; i++) {
        let denominator = getDenominator(terms[i]);

        // Can't multiply inequalities by factors that might be negative
        if (isInequality && !isPositive(denominator)) {
            denominator = asPositiveFactor(denominator);
        }

        if (!equals(denominator, NumOne)) {
            const factor = denominator;
            terms = terms.map((term) =>
                simplify(createOrAppend("mul", term, factor), {
                    once: true,
                    preciseFloats: true,
                }),
            );
        }
    }

    const sum = flatten(add(terms));
    return unfactored ? sum : divideThrough(node, sum);
}

/** Divides through by every common factor, e.g. 2y-4x(=0) -> y-2x(=0). */
export function divideThrough(node: EqNode, expr: ExprNode): ExprNode {
    const isInequality = !isEquality(node);

    const simplified = simplify(expr, {once: true});
    const factored = factor(simplified, {keepNegative: isInequality});

    if (factored.kind !== "mul") {
        return expr;
    }

    const terms = factored.terms;
    const [adds, others] = partition(terms, isAdd);

    if (adds.length > 0 && isEquality(node)) {
        // keep only Adds
        // e.g. 2xy(z+1)(=0) -> z+1(=0)
        return flatten(mul(adds));
    }

    let denominator: ExprNode[] = others;

    if (adds.length === 0) {
        // if no Adds, keep all variable terms to preserve meaning
        // e.g. 42xyz(=0) -> xyz(=0)
        denominator = denominator.filter((term) => getVars(term).length === 0);
    }

    if (isInequality) {
        // can't divide inequalities by factors that might be negative
        // e.g. 42x^2y(z+1)(=0) -> y(z+1)(=0)
        denominator = denominator.map(asPositiveFactor);
    }

    const divisors = denominator
        .filter((term) => !equals(term, NumOne))
        .map((term) => pow(term, NumDiv));

    const divided = collect(mul([...terms, ...divisors]));

    // If dividing changed nothing, roll back the factoring too.
    return equals(divided, factored) ? simplified : divided;
}

/**
 * Whether the equation is simplified: whether it would be, written as an
 * expression set to zero, and whether both sides are.
 */
export function isEquationSimplified(node: EqNode): boolean {
    const expr = asExpr(node, true);
    const simplified = simplify(divideThrough(node, expr));
    return (
        equals(expr, simplified) &&
        isSimplified(node.left) &&
        isSimplified(node.right)
    );
}

/** Solves an equation of the form a + bx (= 0) for x. */
export function solveLinearEquationForVariable(
    node: EqNode,
    variable: VarNode,
): ExprNode {
    const expr = asExpr(node);
    if (expr.kind !== "add" || expr.terms.length !== 2) {
        throw new Error(
            "Can only handle linear equations of the form a + bx (= 0)",
        );
    }

    function hasVar(term: ExprNode): boolean {
        return has(term, "var") && getVars(term).includes(variable.symbol);
    }

    const [first, second] = expr.terms;
    const [constant, linear] = hasVar(first)
        ? [second, first]
        : [first, second];
    const a = handleNegative(constant);
    const b = handleDivide(linear, variable);

    return simplify(handleDivide(a, b));
}
