import {Old} from "../__testutils__/old-kas";

import {getTrigFunction, isInverseTrig, trigFunctions} from "./functions";

const names = Object.keys(trigFunctions);

describe("trigFunctions", () => {
    test.each(names)("%s evaluates like the old KAS", (name) => {
        // Arrange
        const old = new Old.Trig(name, new Old.Float(0.3));

        // Act
        const result = getTrigFunction(name).eval(0.3);

        // Assert
        expect(result).toBe(old.eval());
    });

    test.each(names)("%s generates the same code as the old KAS", (name) => {
        // Arrange
        const old = new Old.Trig(name, new Old.Var("x"));
        const {codegen} = getTrigFunction(name);

        // Act
        const result =
            typeof codegen === "string"
                ? codegen + 'vars["x"]' + "))"
                : codegen('vars["x"]');

        // Assert
        expect(result).toBe(old.codegen());
    });

    test.each(names)("%s renders the same TeX as the old KAS", (name) => {
        // Arrange
        const old = new Old.Trig(name, new Old.Var("x"));

        // Act
        const result = getTrigFunction(name).tex + "(x)";

        // Assert
        expect(result).toBe(old.tex());
    });
});

describe("getTrigFunction", () => {
    test("throws for an unknown function", () => {
        // Arrange, Act, Assert
        expect(() => getTrigFunction("arcsinh")).toThrow(TypeError);
    });

    test("doesn't find inherited object properties", () => {
        // Arrange, Act, Assert
        expect(() => getTrigFunction("toString")).toThrow(TypeError);
    });
});

describe("isInverseTrig", () => {
    test.each([
        ["arcsin", true],
        ["arcsinh", true],
        ["sin", false],
    ])("%s is inverse: %s", (name, expected) => {
        // Arrange, Act
        const result = isInverseTrig(name);

        // Assert
        expect(result).toBe(expected);
    });
});
