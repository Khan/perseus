import {Old, canonical, fromOld} from "../__testutils__/old-kas";
import {unit} from "../ast/nodes";

import {collectUnit, getDerivedUnit, isBaseUnit} from "./tables";

describe("collectUnit", () => {
    test("returns a base unit unchanged", () => {
        // Arrange
        const node = unit("g");

        // Act
        const result = collectUnit(node);

        // Assert
        expect(result).toBe(node);
    });

    test.each(["in", "N", "Da", "°F", "dozen", "Hz", "erg"])(
        "converts %s like the old KAS",
        (symbol) => {
            // Arrange
            const expected = fromOld(new Old.Unit(symbol).collect());

            // Act
            const result = collectUnit(unit(symbol));

            // Assert
            expect(canonical(result)).toEqual(expected);
        },
    );

    test("reuses a conversion once built", () => {
        // Arrange
        const first = collectUnit(unit("ft"));

        // Act
        const second = collectUnit(unit("ft"));

        // Assert
        expect(second).toBe(first);
    });

    test("throws the old error for an unknown unit", () => {
        // Arrange, Act, Assert
        expect(() => collectUnit(unit("furlong"))).toThrow(
            "could not understand unit: furlong",
        );
    });
});

describe("unit lookups", () => {
    test("knows the base units", () => {
        // Arrange, Act, Assert
        expect(isBaseUnit("mol")).toBe(true);
        expect(isBaseUnit("kg")).toBe(false);
    });

    test("doesn't treat inherited properties as units", () => {
        // Arrange, Act, Assert
        expect(getDerivedUnit("toString")).toBeUndefined();
    });
});
