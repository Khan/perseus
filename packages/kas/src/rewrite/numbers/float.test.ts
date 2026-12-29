import {getDecimalPlaces, toDecimalPlaces} from "./float";

describe("getDecimalPlaces", () => {
    test.each([
        [0, 0],
        [12, 0],
        [1.5, 1],
        [3.14159, 5],
        [1e-7, 7],
        [1.5e-7, 8],
        [1e21, 0],
    ])("returns the decimal places of %s", (n, expected) => {
        // Arrange, Act
        const result = getDecimalPlaces(n);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("toDecimalPlaces", () => {
    test("rounds to the given number of places", () => {
        // Arrange, Act
        const result = toDecimalPlaces(0.1 + 0.2, 1);

        // Assert
        expect(result).toEqual({kind: "float", n: 0.3, hints: {}});
    });

    test("caps the places at 20", () => {
        // Arrange, Act
        const result = toDecimalPlaces(1 / 3, 50);

        // Assert
        expect(result.n).toBe(+(1 / 3).toFixed(20));
    });
});
