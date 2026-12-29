import {hasAnyHint} from "./hints";
import {mul, rational, seq, variable} from "./nodes";

describe("rational", () => {
    test("moves a negative denominator's sign to the numerator", () => {
        // Arrange, Act
        const result = rational(1, -2);

        // Assert
        expect(result).toEqual({kind: "rational", n: -1, d: 2, hints: {}});
    });
});

describe("variable", () => {
    test("leaves out a missing subscript", () => {
        // Arrange, Act
        const result = variable("x");

        // Assert
        expect(result).toEqual({kind: "var", symbol: "x", hints: {}});
    });

    test("keeps a subscript", () => {
        // Arrange
        const subscript = variable("n");

        // Act
        const result = variable("x", subscript);

        // Assert
        expect(result.subscript).toBe(subscript);
    });
});

describe("seq", () => {
    test("builds a sequence of the given kind", () => {
        // Arrange
        const terms = [variable("a"), variable("b")];

        // Act
        const result = seq("mul", terms);

        // Assert
        expect(result).toEqual(mul(terms));
    });
});

describe("hasAnyHint", () => {
    test("returns false when no hint is set", () => {
        // Arrange, Act
        const result = hasAnyHint({parens: false});

        // Assert
        expect(result).toBe(false);
    });

    test("returns true when a hint is set", () => {
        // Arrange, Act
        const result = hasAnyHint({parens: false, entered: true});

        // Assert
        expect(result).toBe(true);
    });
});
