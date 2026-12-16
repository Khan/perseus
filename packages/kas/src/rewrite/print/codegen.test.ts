import {Old} from "../__testutils__/old-kas";
import {add, func, int, unit, variable} from "../ast/nodes";

import {codegen, compile} from "./codegen";

describe("codegen", () => {
    test("generates 0 for an empty sum, like the old KAS", () => {
        // Arrange, Act
        const result = codegen(add([]));

        // Assert
        expect(result).toBe(new Old.Add([]).codegen());
    });

    test("generates 1 for a unit", () => {
        // Arrange, Act
        const result = codegen(unit("m"));

        // Assert
        expect(result).toBe("1");
    });
});

describe("compile", () => {
    test("returns a function of the variables", () => {
        // Arrange
        const fn = compile(add([variable("x"), func("f", int(2))]));

        // Act
        const result = fn({x: 3, f: (n) => n * 10});

        // Assert
        expect(result).toBe(23);
    });

    test("throws the old error when the code doesn't compile", () => {
        // Arrange
        const node = variable('a"b');

        // Act, Assert
        expect(() => compile(node)).toThrow(
            'Function did not compile: vars["a"b"]',
        );
        expect(() => new Old.Var('a"b').compile()).toThrow(
            'Function did not compile: vars["a"b"]',
        );
    });
});
