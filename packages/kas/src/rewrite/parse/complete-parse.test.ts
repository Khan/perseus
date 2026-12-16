import {canonical, fromOld, Old, toOld} from "../__testutils__/old-kas";
import {eq, int, mul, trig, variable} from "../ast/nodes";
import {print} from "../print/print";

import {completeParse} from "./complete-parse";

import type {TrigNode} from "../ast/nodes";

const sinSquared: TrigNode = {
    ...trig("sin", variable("x")),
    exp: int(2),
    hints: {open: true},
};

describe("completeParse", () => {
    test("turns a trig node's exponent into a power", () => {
        // Arrange, Act
        const result = completeParse(sinSquared);

        // Assert
        expect(print(result)).toBe("(sin(x))^(2)");
    });

    test("doesn't look inside a trig node's argument", () => {
        // Arrange
        const node = trig("sin", sinSquared);

        // Act
        const result = completeParse(node);

        // Assert
        expect(result).toBe(node);
    });

    test("finishes both sides of an equation", () => {
        // Arrange
        const node = eq(variable("y"), "=", mul([int(3), sinSquared]));

        // Act
        const result = completeParse(node);

        // Assert
        expect(print(result)).toBe("y=3*(sin(x))^(2)");
    });

    // PLAN.md, problem 9: the old Trig.completeParse cleared its own `exp`.
    test("returns what the old KAS did, without clearing the input's exponent", () => {
        // Arrange
        const oldTrig = toOld(sinSquared);

        // Act
        const oldResult = oldTrig.completeParse();
        const result = completeParse(sinSquared);

        // Assert
        expect(oldTrig instanceof Old.Trig && oldTrig.exp).toBeUndefined();
        expect(sinSquared.exp).toEqual(int(2));
        expect(canonical(result)).toEqual(fromOld(oldResult));
    });
});
