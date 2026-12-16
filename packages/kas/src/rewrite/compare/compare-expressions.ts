import {has} from "../ast/traversal";
import {evaluate} from "../evaluate/evaluate";
import {partialEvaluate} from "../evaluate/partial-evaluate";
import {getUnits, getVars} from "../evaluate/symbols";
import {TOLERANCE} from "../numbers/float";
import {collect} from "../transform/collect";
import {equals} from "../transform/normalize";
import {simplify} from "../transform/simplify";

import {variableValueGenerators} from "./random";

import type {Rng} from "./random";
import type {ExprNode} from "../ast/nodes";
import type {UnitPower} from "../evaluate/symbols";

function union(a: string[], b: string[]): string[] {
    return [...new Set([...a, ...b])];
}

/**
 * Large numbers are compared relatively, small ones absolutely.
 */
function getDelta(num1: number, num2: number): number {
    if (Math.abs(num1) < 1 || Math.abs(num2) < 1) {
        return Math.abs(num1 - num2);
    }
    return Math.abs(1 - num1 / num2);
}

/**
 * Within tolerance, or both not finite. Infinities of either sign are equal
 * so that 1/(x-1) equals -1/(1-x) at x = 1; NaN is "equal" too, which is
 * a known source of false positives.
 */
function equalNumbers(num1: number, num2: number): boolean {
    return (
        (!Number.isFinite(num1) && !Number.isFinite(num2)) ||
        getDelta(num1, num2) < Math.pow(10, -TOLERANCE)
    );
}

/** Unit lists compare like underscore's `_.isEqual`: NaN equals NaN, 0 doesn't equal -0. */
function equalUnits(a: UnitPower[], b: UnitPower[]): boolean {
    return (
        a.length === b.length &&
        a.every(
            (unit, i) =>
                unit.unit === b[i].unit && Object.is(unit.pow, b[i].pow),
        )
    );
}

/**
 * Semantic equality: plugs the same values in for the variables of both
 * expressions and checks that they always evaluate the same.
 */
export function compareExpressions(
    a: ExprNode,
    b: ExprNode,
    rng: Rng,
): boolean {
    const varList = union(getVars(a, true), getVars(b, true));

    // With no variables, functions or units, evaluate once.
    const varAndFuncList = union(getVars(a), getVars(b));
    if (varAndFuncList.length === 0 && !has(a, "unit") && !has(b, "unit")) {
        return equalNumbers(evaluate(a), evaluate(b));
    }

    // Collect to be deterministic about dividing by zero, e.g. x/x -> 1.
    const expr1 = collect(a);
    const expr2 = collect(b);

    if (!equalUnits(getUnits(a), getUnits(b))) {
        return false;
    }

    const symbolic =
        has(expr1, "func") ||
        has(expr2, "func") ||
        has(expr1, "unit") ||
        has(expr2, "unit");

    for (const generateValue of variableValueGenerators(rng)) {
        const vars: Record<string, number> = {};
        for (const name of varList) {
            vars[name] = generateValue();
        }

        const equal = symbolic
            ? equals(
                  simplify(partialEvaluate(expr1, vars)),
                  simplify(partialEvaluate(expr2, vars)),
              )
            : equalNumbers(evaluate(expr1, vars), evaluate(expr2, vars));

        if (!equal) {
            return false;
        }
    }

    return true;
}
