import {Old} from "./__testutils__/old-kas";
import {behaviorChanges} from "./behavior-changes";

import type {AbMismatch} from "./behavior-changes";

import * as KAS from "./index";

function parsed(input: string): KAS.Expression {
    const result = KAS.parse(input);
    if (!result.parsed) {
        throw new Error(result.error);
    }
    return result.expr;
}

function entry(id: string) {
    const change = behaviorChanges.find((c) => c.id === id);
    if (change == null) {
        throw new Error(`No entry ${id}`);
    }
    return change;
}

function mismatch(overrides: Partial<AbMismatch>): AbMismatch {
    return {
        operation: "print",
        inputs: ["x"],
        options: "{}",
        oldResult: "",
        newResult: "",
        ...overrides,
    };
}

describe("behavior changes", () => {
    test("every entry has a unique id, examples and tests", () => {
        // Arrange, Act
        const ids = behaviorChanges.map((change) => change.id);

        // Assert
        expect(new Set(ids).size).toBe(ids.length);
        for (const change of behaviorChanges) {
            expect(change.examples.length).toBeGreaterThan(0);
            expect(change.tests.length).toBeGreaterThan(0);
        }
    });

    test("coth-lexes-as-tanh: \\coth parses as coth", () => {
        // Arrange, Act
        const expr = parsed("\\coth x");

        // Assert
        expect(expr.print()).toBe("coth(x)");
        expect(expr.eval({x: 1})).toBeCloseTo(1 / Math.tanh(1));
        expect(Old.parse("\\coth x").expr.print()).toBe("tanh(x)");
    });

    test("coth-lexes-as-tanh: matches only inputs with \\coth", () => {
        // Arrange
        const change = entry("coth-lexes-as-tanh");

        // Act
        const results = [
            change.matches(mismatch({inputs: ["2\\coth(x)"]})),
            change.matches(mismatch({inputs: ["\\tanh x"]})),
        ];

        // Assert
        expect(results).toEqual([true, false]);
    });

    test("nan-samples-compare-equal: (-2)^(x+0.1) doesn't equal (-2)^(x+1.1)", () => {
        // Arrange
        const a = parsed("(-2)^(x+0.1)");
        const b = parsed("(-2)^(x+1.1)");

        // Act
        const result = KAS.compare(a, b);

        // Assert
        expect(result.equal).toBe(false);
    });

    test("nan-samples-compare-equal: an expression that is NaN everywhere equals itself", () => {
        // Arrange
        const a = parsed("(-2)^(x+0.1)");
        const b = parsed("(-2)^(0.1+x)");

        // Act
        const results = [
            KAS.compare(a, b),
            KAS.compare(parsed("sqrt(-1)"), parsed("sqrt(-1)")),
        ];

        // Assert
        expect(results.map((r) => r.equal)).toEqual([true, true]);
    });

    test("nan-samples-compare-equal: numbers that overflow to NaN compare by structure", () => {
        // Arrange
        const answer = parsed("(3^3000+1)/3^3000");

        // Act
        const results = [
            "(1+3^3000)*3^(-3000)",
            "-(3^3000+1)/3^3000",
            "(3^3000-1)/3^3000",
        ].map((input) => KAS.compare(parsed(input), answer).equal);

        // Assert
        expect(results).toEqual([true, false, false]);
    });

    test("nan-samples-compare-equal: constant expressions that are NaN compare by structure", () => {
        // Arrange, Act
        const result = KAS.compare(parsed("sqrt(-1)"), parsed("sqrt(-2)"));

        // Assert
        expect(result.equal).toBe(false);
    });

    test("nan-samples-compare-equal: matches only compares of NaN-everywhere inputs", () => {
        // Arrange
        const change = entry("nan-samples-compare-equal");
        const compare = {
            operation: "compare",
            options: '[{"functions":[]},{}]',
            oldResult: "true null",
            newResult: "false null",
        } as const;

        // Act
        const results = [
            change.matches(
                mismatch({
                    ...compare,
                    inputs: ["(-2)^(x+0.1)", "(-2)^(x+1.1)"],
                }),
            ),
            change.matches(
                mismatch({...compare, inputs: ["x^2", "(-2)^(x+1.1)"]}),
            ),
            change.matches(
                mismatch({...compare, inputs: ["(-2)^(y+0.1)=1", "x+("]}),
            ),
            change.matches(
                mismatch({
                    ...compare,
                    newResult: "true null",
                    inputs: ["(-2)^(x+0.1)", "(-2)^(x+1.1)"],
                }),
            ),
            change.matches(
                mismatch({
                    ...compare,
                    inputs: ["f(x)", "f(x)"],
                    options: '{"functions":["f"]}',
                }),
            ),
        ];

        // Assert
        expect(results).toEqual([true, false, false, false, true]);
    });

    test("print-power-base-parentheses: printed powers parse back to the same expression", () => {
        // Arrange
        const inputs = [
            "sin^2 x",
            "(ln x)^y",
            "(-2)^x",
            "(-2.5)^x",
            "(2/3)^x",
            "(x+1)^2",
            "x^2",
        ];

        // Act
        const reparsed = inputs.map((input) =>
            parsed(parsed(input).print()).repr(),
        );

        // Assert
        expect(reparsed).toEqual(inputs.map((input) => parsed(input).repr()));
    });

    test("print-power-base-parentheses: matches only added base parentheses", () => {
        // Arrange
        const change = entry("print-power-base-parentheses");

        // Act
        const results = [
            change.matches(
                mismatch({
                    oldResult: '"sin(x)^(2)+2/3^(x)"',
                    newResult: '"(sin(x))^(2)+(2/3)^(x)"',
                }),
            ),
            change.matches(
                mismatch({oldResult: '"(x+1)^(2)"', newResult: '"(x+1)^(2)"'}),
            ),
            change.matches(
                mismatch({
                    oldResult: '"sin(x)^(2)"',
                    newResult: '"(cos(x))^(2)"',
                }),
            ),
            change.matches(
                mismatch({operation: "tex", oldResult: "a", newResult: "(a)^"}),
            ),
        ];

        // Assert
        expect(results).toEqual([true, true, false, false]);
    });
});
