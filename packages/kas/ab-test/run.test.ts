import {createRunState, describe as describeResult, runCase} from "./run";

import type {ExpressionCase, GraphCase} from "./extract";
import type {Mismatch} from "./run";

function expressionCase(values: string[]): ExpressionCase {
    return {
        kind: "expression",
        location: "file#0 [expression 1]",
        forms: values.map((value) => ({value, form: false, simplify: false})),
        functions: ["f", "g", "h"],
    };
}

function graphCase(value: string): GraphCase {
    return {
        kind: "graph",
        location: "file#0 [interaction 1] function-1.value",
        value,
        functions: ["f"],
        variables: ["x", "y", "t"],
    };
}

function run(...cases: (ExpressionCase | GraphCase)[]) {
    const mismatches: Mismatch[] = [];
    const state = createRunState((mismatch) => mismatches.push(mismatch));
    for (const kasCase of cases) {
        runCase(state, kasCase);
    }
    return {mismatches, state};
}

describe("runCase", () => {
    test("finds no mismatches for answer forms both KAS agree on", () => {
        // Arrange, Act
        const {mismatches, state} = run(
            expressionCase(["x^2+2x+1", "(x+1)^2", "y=2x"]),
        );

        // Assert
        expect(mismatches).toEqual([]);
        expect(state.comparisons.get("compare")).toBeGreaterThan(0);
        expect(state.comparisons.get("isSimplified")).toBeGreaterThan(0);
    });

    test("compares parse failures, including their error text", () => {
        // Arrange, Act
        const {mismatches, state} = run(expressionCase(["x+", ")"]));

        // Assert
        expect(mismatches).toEqual([]);
        expect(state.comparisons.get("parse")).toBe(2);
        expect(state.comparisons.get("print")).toBeUndefined();
    });

    test("parses learner input with locale separators when it has them", () => {
        // Arrange, Act
        const {state} = run(expressionCase(["x", "1,5", "3:4"]));

        // Assert
        expect(
            [...state.seen].filter((key) => key.startsWith("parse")),
        ).toEqual(
            expect.arrayContaining([
                'parse\u00001,5\u0000{"functions":["f","g","h"],"decimal_separator":","}\u0000true',
                'parse\u00003:4\u0000{"functions":["f","g","h"],"divide_symbol":":"}\u0000true',
            ]),
        );
    });

    test("evaluates and compiles graph strings on a grid", () => {
        // Arrange, Act
        const {mismatches, state} = run(
            graphCase("x^2+t"),
            graphCase("sqrt(x)"),
            graphCase("y=x"),
            graphCase("f(x)"),
        );

        // Assert
        expect(mismatches).toEqual([]);
        expect(state.comparisons.get("eval")).toBe(4);
        expect(state.comparisons.get("compile")).toBe(4);
    });

    test("doesn't check whether graph strings are simplified", () => {
        // Arrange, Act
        const {state} = run(graphCase("x^2+t"));

        // Assert
        expect(state.comparisons.get("isSimplified")).toBeUndefined();
        expect(state.comparisons.get("getVars")).toBe(2);
    });

    test("skips a case it has already run, wherever it was found", () => {
        // Arrange
        const first = expressionCase(["x"]);
        const second = {...first, location: "other#3 [expression 2]"};

        // Act
        const once = run(first).state.timings.get("parse old")?.calls;
        const twice = run(first, second).state.timings.get("parse old")?.calls;

        // Assert
        expect(twice).toBe(once);
    });

    test("times each operation for both implementations", () => {
        // Arrange, Act
        const {state} = run(expressionCase(["x"]));

        // Assert
        expect(state.timings.get("parse old")?.calls).toBeGreaterThan(0);
        expect(state.timings.get("parse new")?.calls).toBe(
            state.timings.get("parse old")?.calls,
        );
    });
});

describe("describe", () => {
    test.each([
        [-0, "-0"],
        [0, "0"],
        [Number.NaN, "NaN"],
        [undefined, "undefined"],
        [() => 1, "function"],
        [["x"], '["x"]'],
        [{parsed: false}, '{"parsed":false}'],
    ])("formats %p as %p", (value, expected) => {
        // Arrange, Act
        const result = describeResult(value);

        // Assert
        expect(result).toBe(expected);
    });
});
