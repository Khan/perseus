import {
    constantGenerator,
    defaultRng,
    floatGenerator,
    intGenerator,
    seededRng,
    variableValueGenerators,
} from "./random";

describe("seededRng", () => {
    test("repeats the same sequence for the same seed", () => {
        // Arrange
        const first = seededRng(42);
        const second = seededRng(42);

        // Act
        const a = [first(), first(), first()];
        const b = [second(), second(), second()];

        // Assert
        expect(a).toEqual(b);
    });

    test("returns numbers in [0, 1)", () => {
        // Arrange
        const rng = seededRng(7);

        // Act
        const values = Array.from({length: 1000}, () => rng());

        // Assert
        expect(values.every((v) => v >= 0 && v < 1)).toBe(true);
    });
});

describe("defaultRng", () => {
    test("returns numbers in [0, 1)", () => {
        // Arrange, Act
        const value = defaultRng();

        // Assert
        expect(value >= 0 && value < 1).toBe(true);
    });
});

describe("generators", () => {
    test("scale the random number into their range", () => {
        // Arrange
        const rng = () => 0.5;

        // Act
        const values = [
            constantGenerator(3)(),
            floatGenerator(rng, -10, 0)(),
            intGenerator(rng, 0, 10)(),
        ];

        // Assert
        expect(values).toEqual([3, -5, 5]);
    });

    test("try -1, 0 and 1 first, then 28 random values", () => {
        // Arrange
        const rng = () => 0;

        // Act
        const values = variableValueGenerators(rng).map((generate) =>
            generate(),
        );

        // Assert
        expect(values.slice(0, 3)).toEqual([-1, 0, 1]);
        expect(values).toHaveLength(31);
    });
});
