/**
 * Property tests over random expressions: printing round-trips through the
 * parser, simplifying is idempotent, and the rewrite matches the old KAS.
 */
import {canonical, toOld} from "./__testutils__/old-kas";
import {outcome} from "./__testutils__/outcome";
import {randomExpr} from "./__testutils__/random-ast";
import {behaviorChanges} from "./behavior-changes";
import {seededRng} from "./compare/random";
import {evaluate} from "./evaluate/evaluate";
import {parse} from "./parse/parse";
import {print} from "./print/print";
import {equals} from "./transform/normalize";
import {simplify} from "./transform/simplify";

import type {Outcome} from "./__testutils__/outcome";
import type {AbMismatch, AbOperation} from "./behavior-changes";

const seeds = Array.from({length: 300}, (_, i) => i + 1);

const parseOptions = {functions: ["f"]};

const vars = {x: 0.7, y: -1.3, z: 2.1};

function expressionFor(seed: number) {
    return canonical(randomExpr(seededRng(seed), 3));
}

function describeResult(result: Outcome<unknown>): string {
    if ("threw" in result) {
        return "threw";
    }
    const {value} = result;
    // The old `eval` returned a parse error object or a string for an
    // undefined function, where the rewrite returns NaN (see the Phase 4
    // finding in PLAN.md).
    return typeof value !== "number" || Number.isNaN(value)
        ? "NaN"
        : String(value);
}

function isRegistered(
    operation: AbOperation,
    input: string,
    oldResult: string,
    newResult: string,
): boolean {
    const mismatch: AbMismatch = {
        operation,
        inputs: [input],
        options: JSON.stringify(parseOptions),
        oldResult,
        newResult,
    };
    return behaviorChanges.some((change) => change.matches(mismatch));
}

describe("random expressions", () => {
    test.each(seeds)("parse(print(e)) equals parsed e (seed %i)", (seed) => {
        // Arrange
        const first = parse(print(expressionFor(seed)), parseOptions);
        if (!first.parsed) {
            throw new Error(first.error);
        }

        // Act
        const second = parse(print(first.expr), parseOptions);

        // Assert
        expect(second.parsed && equals(second.expr, first.expr)).toBe(true);
    });

    test.each(seeds)("simplify is idempotent (seed %i)", (seed) => {
        // Arrange
        const expr = expressionFor(seed);
        const once = outcome(() => simplify(expr));

        // Act
        const twice = outcome(() =>
            "threw" in once ? undefined : print(simplify(once.value)),
        );

        // Assert
        expect(twice).toEqual(
            "threw" in once ? {value: undefined} : {value: print(once.value)},
        );
    });

    test.each(seeds)("print matches the old KAS (seed %i)", (seed) => {
        // Arrange
        const expr = expressionFor(seed);
        const oldResult = JSON.stringify(toOld(expr).print());

        // Act
        const newResult = JSON.stringify(print(expr));

        // Assert
        if (!isRegistered("print", print(expr), oldResult, newResult)) {
            expect(newResult).toBe(oldResult);
        }
    });

    test.each(seeds)("eval matches the old KAS (seed %i)", (seed) => {
        // Arrange
        const expr = randomExpr(seededRng(seed), 3);
        const old = toOld(expr);

        // Act
        const results = [
            outcome((): unknown => Reflect.apply(old.eval, old, [vars])),
            outcome(() => evaluate(expr, vars, parseOptions)),
        ].map(describeResult);

        // Assert
        if (!isRegistered("eval", print(expr), results[0], results[1])) {
            expect(results[1]).toBe(results[0]);
        }
    });

    test("covers every generated node kind", () => {
        // Arrange
        const kinds = new Set<string>();

        // Act
        for (const seed of seeds) {
            JSON.stringify(expressionFor(seed), (key, value: unknown) => {
                if (key === "kind" && typeof value === "string") {
                    kinds.add(value);
                }
                return value;
            });
        }

        // Assert
        expect([...kinds].sort()).toEqual(
            expect.arrayContaining([
                "abs",
                "add",
                "const",
                "float",
                "func",
                "int",
                "log",
                "mul",
                "pow",
                "rational",
                "trig",
                "var",
            ]),
        );
    });
});
