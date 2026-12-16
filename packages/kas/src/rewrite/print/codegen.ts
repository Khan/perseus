import {getTrigFunction} from "../ast/functions";
import {assertNever} from "../ast/traversal";

import {prettyPrint, print} from "./print";

import type {ExprNode} from "../ast/nodes";

/** A JavaScript expression that computes the node from `vars`. */
export function codegen(node: ExprNode): string {
    switch (node.kind) {
        case "add":
            return node.terms.map(parenthesize).join(" + ") || "0";
        case "mul":
            return node.terms.map(parenthesize).join(" * ") || "0";
        case "pow":
            return (
                "Math.pow(" +
                codegen(node.base) +
                ", " +
                codegen(node.exp) +
                ")"
            );
        case "log":
            return (
                "(Math.log(" +
                codegen(node.power) +
                ") / Math.log(" +
                codegen(node.base) +
                "))"
            );
        case "trig": {
            const fn = getTrigFunction(node.type).codegen;
            const arg = codegen(node.arg);
            return typeof fn === "string" ? fn + arg + "))" : fn(arg);
        }
        case "abs":
            return "Math.abs(" + codegen(node.arg) + ")";
        case "func":
            return 'vars["' + node.symbol + '"](' + codegen(node.arg) + ")";
        case "var":
            return 'vars["' + prettyPrint(node) + '"]';
        case "const":
            return node.symbol === "pi" ? "Math.PI" : "Math.E";
        case "unit":
            return "1";
        case "rational":
        case "int":
        case "float":
            return print(node);
        default:
            return assertNever(node);
    }
}

function parenthesize(node: ExprNode): string {
    return "(" + codegen(node) + ")";
}

/** Variable values and, for function calls, JavaScript functions. */
export type CompileVars = Record<
    string,
    number | string | ((arg: number) => number)
>;

export type CompiledFunction = (vars: CompileVars) => number;

/**
 * The generated body only reads `vars` and returns a number, so the function
 * `new Function` builds from it has this type.
 */
function assertCompiled(fn: unknown): asserts fn is CompiledFunction {
    // Nothing to check at runtime: `new Function` returns a function.
}

/** Compiles the expression to a JavaScript function of `vars`. */
export function compile(node: ExprNode): CompiledFunction {
    const code = codegen(node);
    let fn: unknown;
    try {
        // The one sanctioned use of `new Function` (see PLAN.md).
        fn = new Function("vars", "return " + code + ";");
    } catch {
        throw new Error("Function did not compile: " + code);
    }
    assertCompiled(fn);
    return fn;
}
