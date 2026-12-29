import {Old} from "../__testutils__/old-kas";
import {func, variable} from "../ast/nodes";

import {evaluate} from "./evaluate";

describe("evaluate", () => {
    test("returns undefined for a missing variable, like the old KAS", () => {
        // Arrange, Act
        const result = evaluate(variable("x"));

        // Assert
        expect(result).toBeUndefined();
    });

    test("returns NaN for a variable given as a string", () => {
        // Arrange, Act
        const result = evaluate(variable("x"), {x: "2"});

        // Assert
        expect(result).toBeNaN();
    });

    test("calls a function given as an expression in x", () => {
        // Arrange, Act
        const result = evaluate(func("f", variable("y")), {f: "x^2", y: 3});

        // Assert
        expect(result).toBe(9);
    });

    test("returns NaN for a function given as a number", () => {
        // Arrange, Act
        const result = evaluate(func("f", variable("y")), {f: 2, y: 3});

        // Assert
        expect(result).toBeNaN();
    });

    test("returns NaN for a function definition that doesn't parse", () => {
        // Arrange, Act
        const result = evaluate(func("f", variable("y")), {f: "x+", y: 3});

        // Assert
        expect(result).toBeNaN();
    });

    test("throws the old error for a function defined as an equation", () => {
        // Arrange
        const vars = {f: "y=x", y: "3"};
        const old = new Old.Func("f", new Old.Var("y"));
        let expected = "";
        try {
            old.eval(vars);
        } catch (e) {
            expected = e instanceof Error ? e.message : "";
        }

        // Act, Assert
        expect(() => evaluate(func("f", variable("y")), vars)).toThrow(
            expected,
        );
        expect(expected).toBe("Abstract method - must override for expr: y=x");
    });
});
