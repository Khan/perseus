/**
 * Runs evaluation, symbols and every transform on both the old and the new
 * KAS, collecting comparable results keyed by operation.
 */
import {int, pow, variable} from "../ast/nodes";
import {evaluate} from "../evaluate/evaluate";
import {partialEvaluate} from "../evaluate/partial-evaluate";
import {getConsts, getUnits, getVars} from "../evaluate/symbols";
import {compile} from "../print/codegen";
import {collect} from "../transform/collect";
import {expand} from "../transform/expand";
import {factor} from "../transform/factor";
import {findGCD, getDenominator} from "../transform/gcd";
import {normalize} from "../transform/normalize";
import {
    absolute,
    asMul,
    asPositiveFactor,
    isNegative,
    isPositive,
    negate,
} from "../transform/sign";
import {isSimplified, simplify} from "../transform/simplify";
import {strip} from "../transform/strip";

import {canonical, fromOld, isOldNode, toOld} from "./old-kas";
import {outcome} from "./outcome";

import type {OldNode} from "./old-kas";
import type {Outcome} from "./outcome";
import type {ExprNode, Node} from "../ast/nodes";
import type {EvalVars} from "../evaluate/evaluate";
import type {ParseOptions} from "../parse/parse";
import type {CompileVars} from "../print/codegen";

const sampleValues = [0.7, -1.3, 2, -3, 5.5, 0, 1, -0.5, 10, -2.25];

export const functionDefinitions: Record<string, string> = {
    f: "x^2+1",
    g: "sin(x)",
    h: "2x-3",
};

export const compiledFunctions: Record<string, (x: number) => number> = {
    f: (x) => x * x + 1,
    g: Math.sin,
    h: (x) => 2 * x - 3,
};

export function variableValues(names: string[]): Record<string, number> {
    const values: Record<string, number> = {};
    names.forEach((name, i) => {
        values[name] = sampleValues[i % sampleValues.length];
    });
    return values;
}

const gcdFactors: ExprNode[] = [
    variable("x"),
    int(2),
    pow(variable("x"), int(2)),
    pow(variable("x"), variable("y")),
];

/** Calls a method of an old node whose declared parameter types are wrong. */
function callOld(node: OldNode, method: string, args: unknown[]): unknown {
    const fn: unknown = Reflect.get(node, method);
    if (typeof fn !== "function") {
        throw new Error("no method " + method);
    }
    return Reflect.apply(fn, node, args);
}

function oldCompiled(node: OldNode, vars: CompileVars): unknown {
    const fn = callOld(node, "compile", []);
    if (typeof fn !== "function") {
        throw new Error("compile didn't return a function");
    }
    return Reflect.apply(fn, undefined, [vars]);
}

/**
 * Where the old KAS returned a parse error object for a function call it
 * couldn't evaluate, or a string built from one, the rewrite returns NaN
 * (see the Findings log).
 */
function oldEval(
    node: OldNode,
    vars: EvalVars,
    options: ParseOptions | undefined,
): unknown {
    const value = callOld(node, "eval", [vars, options]);
    const failed =
        typeof value === "string" ||
        (typeof value === "object" && value !== null);
    return failed ? NaN : value;
}

function oldPartialEval(node: OldNode, vars: EvalVars): OldNode {
    const value = callOld(node, "partialEval", [vars]);
    if (!isOldNode(value)) {
        throw new Error("partialEval didn't return a node");
    }
    return value;
}

function tree(fn: () => Node): Outcome<Node> {
    return outcome(() => canonical(fn()));
}

function oldTree(fn: () => OldNode): Outcome<Node> {
    return outcome(() => fromOld(fn()));
}

export function transforms(node: Node): Record<string, Outcome<unknown>> {
    const results: Record<string, Outcome<unknown>> = {
        strip: tree(() => strip(node)),
        normalize: tree(() => normalize(node)),
        expand: tree(() => expand(node)),
        factor: tree(() => factor(node)),
        factorKeepNegative: tree(() => factor(node, {keepNegative: true})),
        collect: tree(() => collect(node)),
        collectPrecise: tree(() => collect(node, {preciseFloats: true})),
        simplify: tree(() => simplify(node)),
        simplifyOnce: tree(() => simplify(node, {once: true})),
        simplifyPrecise: tree(() => simplify(node, {preciseFloats: true})),
        getVars: outcome(() => getVars(node)),
        getVarsExcludeFunc: outcome(() => getVars(node, true)),
        getConsts: outcome(() => getConsts(node)),
        getUnits: outcome(() => getUnits(node)),
        isPositive: outcome(() => isPositive(node)),
        abs: tree(() => absolute(node)),
    };
    if (node.kind === "eq") {
        return results;
    }
    return {
        ...results,
        isSimplified: outcome(() => isSimplified(node)),
        isNegative: outcome(() => isNegative(node)),
        asPositiveFactor: tree(() => asPositiveFactor(node)),
        negate: tree(() => negate(node)),
        asMul: tree(() => asMul(node)),
        getDenominator: tree(() => getDenominator(node)),
        ...Object.fromEntries(
            gcdFactors.map((f, i) => [
                "findGCD" + i,
                tree(() => findGCD(node, f)),
            ]),
        ),
    };
}

export function oldTransforms(node: OldNode): Record<string, Outcome<unknown>> {
    const results: Record<string, Outcome<unknown>> = {
        strip: oldTree(() => node.strip()),
        normalize: oldTree(() => node.normalize()),
        expand: oldTree(() => node.expand()),
        factor: oldTree(() => node.factor(undefined)),
        factorKeepNegative: oldTree(() => node.factor({keepNegative: true})),
        collect: oldTree(() => node.collect()),
        collectPrecise: oldTree(() => node.collect({preciseFloats: true})),
        simplify: oldTree(() => node.simplify()),
        simplifyOnce: oldTree(() => node.simplify({once: true})),
        simplifyPrecise: oldTree(() => node.simplify({preciseFloats: true})),
        getVars: outcome(() => node.getVars()),
        getVarsExcludeFunc: outcome(() => node.getVars(true)),
        getConsts: outcome(() => node.getConsts()),
        getUnits: outcome(() => node.getUnits()),
        isPositive: outcome(() => node.isPositive()),
        abs: oldTree(() => node.abs()),
    };
    if (fromOld(node).kind === "eq") {
        return results;
    }
    return {
        ...results,
        isSimplified: outcome(() => node.isSimplified()),
        isNegative: outcome(() => node.isNegative()),
        asPositiveFactor: oldTree(() => node.asPositiveFactor()),
        negate: oldTree(() => node.negate()),
        asMul: oldTree(() => node.asMul()),
        getDenominator: oldTree(() => node.getDenominator()),
        ...Object.fromEntries(
            gcdFactors.map((f, i) => [
                "findGCD" + i,
                oldTree(() => node.findGCD(toOld(f))),
            ]),
        ),
    };
}

export function evaluation(
    node: ExprNode,
    vars: EvalVars,
    compileVars: CompileVars,
    options?: ParseOptions,
): Record<string, Outcome<unknown>> {
    return {
        eval: outcome(() => evaluate(node, vars, options)),
        compile: outcome(() => compile(node)(compileVars)),
        partialEval: tree(() => partialEvaluate(node, vars)),
    };
}

export function oldEvaluation(
    node: OldNode,
    vars: EvalVars,
    compileVars: CompileVars,
    options?: ParseOptions,
): Record<string, Outcome<unknown>> {
    return {
        eval: outcome(() => oldEval(node, vars, options)),
        compile: outcome(() => oldCompiled(node, compileVars)),
        partialEval: oldTree(() => oldPartialEval(node, vars)),
    };
}
