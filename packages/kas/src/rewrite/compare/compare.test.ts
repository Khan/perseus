import {Old, toOld} from "../__testutils__/old-kas";
import {float, int, mul, pow, unit} from "../ast/nodes";
import {parse} from "../parse/parse";

import {compare} from "./compare";
import {seededRng} from "./random";

import type {Node} from "../ast/nodes";

function parsed(input: string): Node {
    const result = parse(input);
    if (!result.parsed) {
        throw new Error("couldn't parse " + input);
    }
    return result.expr;
}

describe("compare", () => {
    test.each([
        ["2x", "x+x", {}, "equal"],
        ["2x", "3x", {}, "not-equal"],
        ["x+x", "2x", {form: true}, "wrong-form"],
        ["x+x", "2x", {simplify: true}, "not-simplified"],
        ["y=x", "x", {}, "not-equal"],
        ["x", "y=x", {}, "not-equal"],
    ] as const)("compares %s with %s (%o) as %s", (a, b, options, reason) => {
        // Arrange, Act
        const result = compare(parsed(a), parsed(b), options, seededRng(1));

        // Assert
        expect(result.reason).toBe(reason);
    });

    test("draws values for variables from the given source", () => {
        // Arrange
        let drawn = 0;
        function rng(): number {
            drawn++;
            return 0.25;
        }

        // Act
        compare(parsed("x"), parsed("x"), {}, rng);

        // Assert
        expect(drawn).toBe(28);
    });

    test("uses Math.random by default", () => {
        // Arrange
        const spy = rs.spyOn(Math, "random").mockReturnValue(0.5);

        // Act
        compare(parsed("x"), parsed("x"));

        // Assert
        expect(spy).toHaveBeenCalledTimes(28);
        spy.mockRestore();
    });
});

describe("compare with units", () => {
    const fiveMeters = mul([float(5), unit("m")]);

    test.each([
        ["the same units", fiveMeters, mul([unit("m"), float(5)])],
        ["different units", fiveMeters, mul([float(5), unit("s")])],
        [
            "different powers",
            fiveMeters,
            mul([float(5), pow(unit("m"), int(2))]),
        ],
        ["no units", fiveMeters, float(5)],
    ])("compares %s like the old KAS", (_, a, b) => {
        // Arrange
        const expected: unknown = Reflect.apply(Old.compare, undefined, [
            toOld(a),
            toOld(b),
        ]);

        // Act
        const result = compare(a, b, {}, seededRng(1));

        // Assert
        expect({equal: result.equal, message: result.message}).toEqual(
            expected,
        );
    });
});
