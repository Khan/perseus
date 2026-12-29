/**
 * Runs each extracted KAS string through the old and the new KAS and reports
 * every operation whose results differ.
 */
import {Old, oldParseResult} from "../src/rewrite/__testutils__/old-kas";
import {nodeOf} from "../src/rewrite/api/expr";
import {assertNever} from "../src/rewrite/ast/traversal";
import {compare as compareNodes} from "../src/rewrite/compare/compare";
import {seededRng} from "../src/rewrite/compare/random";
import * as New from "../src/rewrite/index";

import type {ExpressionCase, GraphCase, KasCase} from "./extract";
import type {OldNode} from "../src/rewrite/__testutils__/old-kas";
import type {AbOperation} from "../src/rewrite/behavior-changes";
import type {Expression} from "../src/rewrite/index";
import type {ParseOptions} from "../src/rewrite/parse/parse";
import type {CompareOptions} from "../src/rewrite/types";

export type Implementation = "old" | "new";

/**
 * A mismatch is "hard" when it shows up under every seed, and
 * "nondeterministic" when only some seeds produce it.
 */
export type MismatchCategory = "hard" | "nondeterministic";

export type Mismatch = {
    operation: AbOperation;
    inputs: string[];
    options: string;
    oldResult: string;
    newResult: string;
    category: MismatchCategory;
    location: string;
};

/** Call durations, bucketed by microsecond so memory stays bounded. */
export type Timing = {
    calls: number;
    totalMs: number;
    buckets: Map<number, number>;
};

export type RunState = {
    seen: Set<string>;
    comparisons: Map<AbOperation, number>;
    timings: Map<string, Timing>;
    onMismatch: (mismatch: Mismatch) => void;
};

export const seeds = [1, 2, 3];

const evaluationGrid = [-10, -2.5, -1, -0.5, 0, 0.3, 1, 2, 7.5];

export function createRunState(
    onMismatch: (mismatch: Mismatch) => void,
): RunState {
    return {
        seen: new Set(),
        comparisons: new Map(),
        timings: new Map(),
        onMismatch,
    };
}

type Outcome<T> = {value: T} | {threw: true};

function record(
    state: RunState,
    operation: AbOperation,
    implementation: Implementation,
    ms: number,
): void {
    const key = `${operation} ${implementation}`;
    const timing = state.timings.get(key) ?? {
        calls: 0,
        totalMs: 0,
        buckets: new Map<number, number>(),
    };
    timing.calls++;
    timing.totalMs += ms;
    const bucket = Math.round(ms * 1000);
    timing.buckets.set(bucket, (timing.buckets.get(bucket) ?? 0) + 1);
    state.timings.set(key, timing);
}

function timed<T>(
    state: RunState,
    operation: AbOperation,
    implementation: Implementation,
    fn: () => T,
): Outcome<T> {
    const start = performance.now();
    try {
        return {value: fn()};
    } catch {
        return {threw: true};
    } finally {
        record(state, operation, implementation, performance.now() - start);
    }
}

/** Formats a result so that equal results give equal strings. */
export function describe(value: unknown): string {
    if (typeof value === "number") {
        return Object.is(value, -0) ? "-0" : String(value);
    }
    if (value === undefined) {
        return "undefined";
    }
    if (typeof value === "function") {
        return "function";
    }
    return JSON.stringify(value);
}

function describeOutcome(outcome: Outcome<unknown>): string {
    return "threw" in outcome ? "threw" : describe(outcome.value);
}

/**
 * Calls an old-KAS method whose declared parameter types are narrower than
 * what production passes (for example `eval` with numbers).
 */
function invoke(target: object, method: string, args: unknown[]): unknown {
    return call(Reflect.get(target, method), target, args);
}

function call(fn: unknown, thisArg: unknown, args: unknown[]): unknown {
    if (typeof fn !== "function") {
        throw new TypeError("Not a function");
    }
    const result: unknown = Reflect.apply(fn, thisArg, args);
    return result;
}

/** Runs the old KAS with `Math.random` replaced by a seeded source. */
function withMathRandom<T>(seed: number, fn: () => T): T {
    const original = Math.random;
    Math.random = seededRng(seed);
    try {
        return fn();
    } finally {
        Math.random = original;
    }
}

function check(
    state: RunState,
    mismatch: Omit<Mismatch, "category">,
    category: MismatchCategory = "hard",
): void {
    const {operation} = mismatch;
    state.comparisons.set(
        operation,
        (state.comparisons.get(operation) ?? 0) + 1,
    );
    if (mismatch.oldResult !== mismatch.newResult) {
        state.onMismatch({...mismatch, category});
    }
}

/** Returns true the first time it sees a key. */
function firstTime(state: RunState, key: string): boolean {
    if (state.seen.has(key)) {
        return false;
    }
    state.seen.add(key);
    return true;
}

type ParsedPair = {old: OldNode; new: Expression};

/**
 * Parses with both implementations and, the first time this input and these
 * options are seen, compares the parse result and the methods production
 * calls on it. Returns both trees if both parsed. Graphs never ask whether
 * their strings are simplified, and simplifying some long graph functions
 * takes minutes, so `isSimplified` runs only on expression strings.
 */
function parseBoth(
    state: RunState,
    input: string,
    options: ParseOptions,
    location: string,
    checkSimplified = true,
): ParsedPair | null {
    const optionsJson = JSON.stringify(options);
    const isNew = firstTime(
        state,
        `parse\0${input}\0${optionsJson}\0${checkSimplified}`,
    );
    const oldParse = timed(state, "parse", "old", () =>
        oldParseResult(input, options),
    );
    const newParse = timed(state, "parse", "new", () =>
        New.parse(input, options),
    );
    const oldResult =
        "threw" in oldParse
            ? "threw"
            : oldParse.value.parsed
              ? "parsed"
              : `error: ${oldParse.value.error}`;
    const newResult =
        "threw" in newParse
            ? "threw"
            : newParse.value.parsed
              ? "parsed"
              : `error: ${newParse.value.error}`;
    const base = {inputs: [input], options: optionsJson, location};
    if (isNew) {
        check(state, {...base, operation: "parse", oldResult, newResult});
    }
    if (
        "threw" in oldParse ||
        "threw" in newParse ||
        !oldParse.value.parsed ||
        !newParse.value.parsed
    ) {
        return null;
    }
    const pair = {old: oldParse.value.expr, new: newParse.value.expr};
    if (!isNew) {
        return pair;
    }
    const methods: [AbOperation, string, unknown[]][] = [
        ["print", "print", []],
        ["tex", "tex", []],
        ["repr", "repr", []],
        ["getVars", "getVars", []],
        ["getVarsExcludeFunc", "getVars", [true]],
        ["getConsts", "getConsts", []],
        ["isSimplified", "isSimplified", []],
    ];
    for (const [operation, method, args] of methods) {
        if (operation === "isSimplified" && !checkSimplified) {
            continue;
        }
        const oldOutcome = timed(state, operation, "old", () =>
            invoke(pair.old, method, args),
        );
        const newOutcome = timed(state, operation, "new", () =>
            invoke(pair.new, method, args),
        );
        check(state, {
            ...base,
            operation,
            oldResult: describeOutcome(oldOutcome),
            newResult: describeOutcome(newOutcome),
        });
    }
    return pair;
}

function describeCompare(outcome: Outcome<unknown>): string {
    if ("threw" in outcome) {
        return "threw";
    }
    const {value} = outcome;
    if (typeof value !== "object" || value === null) {
        return describe(value);
    }
    const equal = describe(Reflect.get(value, "equal"));
    return `${equal} ${describe(Reflect.get(value, "message"))}`;
}

/**
 * Compares learner input with an answer the way scoring does, under each
 * seed, comparing only `equal` and `message` (the old KAS has no `reason`).
 */
function compareBoth(
    state: RunState,
    learner: ParsedPair,
    answer: ParsedPair,
    inputs: [string, string],
    options: string,
    compareOptions: CompareOptions,
    location: string,
): void {
    const results = seeds.map((seed) => {
        const oldOutcome = timed(state, "compare", "old", () =>
            withMathRandom(seed, () =>
                call(Old.compare, undefined, [
                    learner.old,
                    answer.old,
                    compareOptions,
                ]),
            ),
        );
        const newOutcome = timed(state, "compare", "new", () =>
            compareNodes(
                nodeOf(learner.new),
                nodeOf(answer.new),
                compareOptions,
                seededRng(seed),
            ),
        );
        return {
            oldResult: describeCompare(oldOutcome),
            newResult: describeCompare(newOutcome),
        };
    });
    const differing = results.filter(
        (result) => result.oldResult !== result.newResult,
    );
    const shown = differing[0] ?? results[0];
    check(
        state,
        {operation: "compare", inputs, options, location, ...shown},
        differing.length === results.length ? "hard" : "nondeterministic",
    );
}

function printed(fn: () => {print: () => string}): string[] {
    try {
        return [fn().print()];
    } catch {
        return [];
    }
}

/**
 * Stand-ins for learner input, since there is no real learner input: the
 * answer's printed, expanded, factored, simplified and collected forms from
 * both implementations, a sign-flipped variant, and the `x`→`*`
 * substitution that scoring retries with.
 */
export function syntheticInputs(value: string, pair: ParsedPair): string[] {
    const {old, new: next} = pair;
    const inputs = [
        ...printed(() => old),
        ...printed(() => old.expand()),
        ...printed(() => old.factor(undefined)),
        ...printed(() => old.simplify()),
        ...printed(() => old.collect()),
        ...printed(() => next),
        ...printed(() => next.expand()),
        ...printed(() => next.factor()),
        ...printed(() => next.simplify()),
        ...printed(() => next.collect()),
        value.replace(/[xX]/g, "*"),
    ];
    if (!(old instanceof Old.Eq)) {
        inputs.push(`-(${old.print()})`);
    }
    return [...new Set(inputs)];
}

/**
 * Learners' locales may use "," as the decimal separator or ":" for
 * division. Variants run only on inputs containing that character, since
 * they can't change any other input.
 */
function learnerOptions(input: string, functions: string[]): ParseOptions[] {
    const sets: ParseOptions[] = [{functions}];
    if (input.includes(",")) {
        sets.push({functions, decimal_separator: ","});
    }
    if (input.includes(":")) {
        sets.push({functions, divide_symbol: ":"});
    }
    return sets;
}

function runExpressionCase(state: RunState, kasCase: ExpressionCase): void {
    const {functions, forms, location} = kasCase;
    const answerOptions = {functions};
    const answers = forms.map((form) => ({
        form,
        parsed: parseBoth(state, form.value, answerOptions, location),
    }));
    for (const answer of answers) {
        const {form, parsed} = answer;
        if (parsed == null) {
            continue;
        }
        const compareOptions = {form: form.form, simplify: form.simplify};
        const learners = answers
            .filter((other) => other !== answer)
            .map((other) => other.form.value);
        learners.push(...syntheticInputs(form.value, parsed));
        for (const learner of new Set(learners)) {
            for (const options of learnerOptions(learner, functions)) {
                const optionsJson = JSON.stringify([options, compareOptions]);
                const learnerParsed = parseBoth(
                    state,
                    learner,
                    options,
                    location,
                );
                if (
                    learnerParsed == null ||
                    !firstTime(
                        state,
                        `compare\0${learner}\0${form.value}\0${optionsJson}`,
                    )
                ) {
                    continue;
                }
                compareBoth(
                    state,
                    learnerParsed,
                    parsed,
                    [learner, form.value],
                    optionsJson,
                    compareOptions,
                    location,
                );
            }
        }
    }
}

function gridVariables(variables: string[], value: number) {
    return Object.fromEntries(variables.map((name) => [name, value]));
}

function evaluateOnGrid(
    state: RunState,
    operation: AbOperation,
    implementation: Implementation,
    evaluate: (vars: Record<string, number>) => unknown,
    variables: string[],
): string {
    return evaluationGrid
        .map((value) =>
            describeOutcome(
                timed(state, operation, implementation, () =>
                    evaluate(gridVariables(variables, value)),
                ),
            ),
        )
        .join(", ");
}

function runGraphCase(state: RunState, kasCase: GraphCase): void {
    const {value, functions, variables, location} = kasCase;
    const plain = parseBoth(state, value, {}, location, false);
    if (
        plain != null &&
        firstTime(state, `eval\0${value}\0${variables.join()}`)
    ) {
        check(state, {
            operation: "eval",
            inputs: [value],
            options: JSON.stringify({variables}),
            location,
            oldResult: evaluateOnGrid(
                state,
                "eval",
                "old",
                (vars) => invoke(plain.old, "eval", [vars]),
                variables,
            ),
            newResult: evaluateOnGrid(
                state,
                "eval",
                "new",
                (vars) => plain.new.eval(vars),
                variables,
            ),
        });
    }
    const options = {functions};
    const withFunctions = parseBoth(state, value, options, location, false);
    const key = `compile\0${value}\0${functions.join()}\0${variables.join()}`;
    if (withFunctions == null || !firstTime(state, key)) {
        return;
    }
    const oldCompiled = timed(state, "compile", "old", () =>
        invoke(withFunctions.old, "compile", []),
    );
    const newCompiled = timed(state, "compile", "new", () =>
        withFunctions.new.compile(),
    );
    const oldResult =
        "threw" in oldCompiled
            ? "threw"
            : evaluateOnGrid(
                  state,
                  "compile",
                  "old",
                  (vars) => call(oldCompiled.value, undefined, [vars]),
                  variables,
              );
    const newResult =
        "threw" in newCompiled
            ? "threw"
            : evaluateOnGrid(
                  state,
                  "compile",
                  "new",
                  (vars) => newCompiled.value(vars),
                  variables,
              );
    check(state, {
        operation: "compile",
        inputs: [value],
        options: JSON.stringify({functions, variables}),
        location,
        oldResult,
        newResult,
    });
}

/**
 * Runs one case. The same widget recurs in every locale, so a case that was
 * already run is skipped.
 */
export function runCase(state: RunState, kasCase: KasCase): void {
    const identity =
        kasCase.kind === "expression"
            ? [kasCase.kind, kasCase.forms, kasCase.functions]
            : [
                  kasCase.kind,
                  kasCase.value,
                  kasCase.functions,
                  kasCase.variables,
              ];
    if (!firstTime(state, `case\0${JSON.stringify(identity)}`)) {
        return;
    }
    switch (kasCase.kind) {
        case "expression":
            runExpressionCase(state, kasCase);
            return;
        case "graph":
            runGraphCase(state, kasCase);
            return;
        default:
            assertNever(kasCase);
    }
}
