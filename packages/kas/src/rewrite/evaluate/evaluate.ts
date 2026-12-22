import {getTrigFunction} from "../ast/functions";
import {rational} from "../ast/nodes";
import {assertNever, numValue} from "../ast/traversal";
import {parse} from "../parse/parse";
import {prettyPrint, print} from "../print/print";
import {simplify} from "../transform/simplify";

import type {ExprNode, FuncNode, PowNode} from "../ast/nodes";
import type {ParseOptions} from "../parse/parse";

/**
 * Values for variables, by name (`x`, or `x_1` for a subscript), and
 * function definitions as expressions in `x`, by function name.
 */
export type EvalVars = Record<string, number | string>;

/** Evaluates numerically with the given variable values. */
export function evaluate(
    node: ExprNode,
    vars: EvalVars = {},
    options?: ParseOptions,
): number {
    switch (node.kind) {
        case "add":
            return node.terms.reduce(
                (memo, term) => memo + evaluate(term, vars, options),
                0,
            );
        case "mul":
            return node.terms.reduce(
                (memo, term) => memo * evaluate(term, vars, options),
                1,
            );
        case "pow":
            return evaluatePow(node, vars, options);
        case "log":
            return (
                Math.log(evaluate(node.power, vars, options)) /
                Math.log(evaluate(node.base, vars, options))
            );
        case "trig":
            return getTrigFunction(node.type).eval(
                evaluate(node.arg, vars, options),
            );
        case "abs":
            return Math.abs(evaluate(node.arg, vars, options));
        case "func":
            return evaluateFunc(node, vars, options);
        case "var": {
            // A missing variable evaluates to undefined, as it did in the
            // old KAS, so callers can tell it apart from NaN.
            const value = vars[prettyPrint(node)];
            return typeof value === "string" ? NaN : value;
        }
        case "const":
            return node.symbol === "pi" ? Math.PI : Math.E;
        case "unit":
            // A unit doesn't change the value of its coefficient.
            return 1;
        case "rational":
        case "int":
        case "float":
            return numValue(node);
        default:
            return assertNever(node);
    }
}

/**
 * Math.pow returns NaN for a negative base and a fractional exponent, but
 * an exponent that simplifies to a fraction with an odd denominator has a
 * real result, e.g. (-5)^(1/3).
 */
function evaluatePow(
    node: PowNode,
    vars: EvalVars,
    options: ParseOptions | undefined,
): number {
    const base = evaluate(node.base, vars, options);
    const exp = evaluate(node.exp, vars, options);

    if (base < 0) {
        let simplified = simplify(node.exp);

        // If Float, convert to a Rational to enable the logic below
        if (simplified.kind === "float") {
            const num = simplified.n;
            const decimals = (num - +num.toFixed()).toString().length - 2;
            const d = Math.pow(10, decimals);
            simplified = simplify(rational(num * d, d));
        }
        if (simplified.kind === "rational" || simplified.kind === "int") {
            const d = simplified.kind === "rational" ? simplified.d : 1;
            if (Math.abs(d) % 2 === 1) {
                const sign = Math.abs(simplified.n) % 2 === 1 ? -1 : 1;
                return sign * Math.pow(-1 * base, exp);
            }
        }
    }
    return Math.pow(base, exp);
}

/**
 * Calls a function given as an expression in `x`. Where the old KAS returned
 * a parse error object (a definition that isn't a string or doesn't parse),
 * this returns NaN.
 */
function evaluateFunc(
    node: FuncNode,
    vars: EvalVars,
    options: ParseOptions | undefined,
): number {
    const definition = vars[node.symbol];
    const x = evaluate(node.arg, vars, options);
    if (typeof definition !== "string") {
        return NaN;
    }
    const parsed = parse(definition, options);
    if (!parsed.parsed) {
        return NaN;
    }
    if (parsed.expr.kind === "eq") {
        throw new Error(
            "Abstract method - must override for expr: " + print(parsed.expr),
        );
    }
    return evaluate(parsed.expr, {...vars, x}, options);
}
