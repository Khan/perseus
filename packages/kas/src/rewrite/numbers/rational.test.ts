import {canonical, fromOld, Old, toOld} from "../__testutils__/old-kas";
import {float, int, rational} from "../ast/nodes";

import {
    absNumber,
    addNumbers,
    asRational,
    findNumberGCD,
    floatAsRational,
    gcd,
    isSimpleNumber,
    minNumber,
    mulNumbers,
    negateNumber,
    numberDenominator,
    reduceRational,
} from "./rational";

import type {NumNode} from "../ast/nodes";

const numbers: NumNode[] = [
    int(0),
    int(3),
    int(-4),
    rational(1, 2),
    rational(-3, 4),
    rational(6, 8),
    float(0.25),
    float(-1.5),
    float(2),
];

function oldNum(
    num: NumNode,
): InstanceType<typeof Old.Rational> | InstanceType<typeof Old.Float> {
    const old = toOld(num);
    if (old instanceof Old.Rational || old instanceof Old.Float) {
        return old;
    }
    throw new Error("not a number");
}

describe("gcd", () => {
    test.each([
        [40, 30, 10],
        [-14, 21, 7],
        [0, 5, 5],
        [1.5, 3, 1],
    ])("gcd(%s, %s) is %s", (a, b, expected) => {
        // Arrange, Act
        const result = gcd(a, b);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("reduceRational", () => {
    test("reduces a fraction to lowest terms", () => {
        // Arrange, Act
        const result = reduceRational(rational(6, 8));

        // Assert
        expect(result).toEqual(rational(3, 4));
    });

    test("returns an int for a whole number", () => {
        // Arrange, Act
        const result = reduceRational(rational(8, 4));

        // Assert
        expect(result).toEqual(int(2));
    });
});

describe("number arithmetic matches the old KAS", () => {
    const pairs = numbers.flatMap((a) =>
        numbers.map((b): [NumNode, NumNode] => [a, b]),
    );

    test.each(pairs)("adds %j and %j", (a, b) => {
        // Arrange
        const expected = fromOld(oldNum(a).add(oldNum(b)));

        // Act
        const result = addNumbers(a, b);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(pairs)("adds %j and %j with precise floats", (a, b) => {
        // Arrange
        const expected = fromOld(
            oldNum(a).add(oldNum(b), {preciseFloats: true}),
        );

        // Act
        const result = addNumbers(a, b, {preciseFloats: true});

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(pairs)("multiplies %j and %j", (a, b) => {
        // Arrange
        const expected = fromOld(oldNum(a).mul(oldNum(b)));

        // Act
        const result = mulNumbers(a, b);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(pairs)("multiplies %j and %j with precise floats", (a, b) => {
        // Arrange
        const expected = fromOld(
            oldNum(a).mul(oldNum(b), {preciseFloats: true}),
        );

        // Act
        const result = mulNumbers(a, b, {preciseFloats: true});

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(pairs)("finds the GCD of %j and %j", (a, b) => {
        // Arrange
        const expected = fromOld(oldNum(a).findGCD(oldNum(b)));

        // Act
        const result = findNumberGCD(a, b);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(numbers)("negates %j", (num) => {
        // Arrange
        const expected = fromOld(oldNum(num).negate());

        // Act
        const result = negateNumber(num);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(numbers)("takes the absolute value of %j", (num) => {
        // Arrange
        const expected = fromOld(oldNum(num).abs());

        // Act
        const result = absNumber(num);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(numbers)("finds the denominator of %j", (num) => {
        // Arrange
        const expected = fromOld(oldNum(num).getDenominator());

        // Act
        const result = numberDenominator(num);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(numbers)("converts %j to a fraction", (num) => {
        // Arrange
        const expected = fromOld(oldNum(num).asRational());

        // Act
        const result = asRational(num);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(numbers)("says whether %j is simple", (num) => {
        // Arrange
        const expected = oldNum(num).isSimple();

        // Act
        const result = isSimpleNumber(num);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("floatAsRational", () => {
    test("keeps a whole number as an unreduced fraction over 1", () => {
        // Arrange, Act
        const result = floatAsRational(float(3));

        // Assert
        expect(result).toEqual(rational(3, 1));
    });

    test("converts a decimal to a reduced fraction", () => {
        // Arrange, Act
        const result = floatAsRational(float(0.75));

        // Assert
        expect(result).toEqual(rational(3, 4));
    });
});

describe("minNumber", () => {
    test("returns the smaller number", () => {
        // Arrange, Act
        const result = minNumber(int(3), rational(1, 2));

        // Assert
        expect(result).toEqual(rational(1, 2));
    });

    test("returns the first number on a tie", () => {
        // Arrange
        const first = int(1);

        // Act
        const result = minNumber(first, float(1));

        // Assert
        expect(result).toBe(first);
    });

    test("skips NaN", () => {
        // Arrange
        const three = int(3);

        // Act
        const result = minNumber(float(NaN), three);

        // Assert
        expect(result).toBe(three);
    });

    test("returns an infinite number when both are infinite", () => {
        // Arrange
        const first = float(Infinity);

        // Act
        const result = minNumber(first, float(Infinity));

        // Assert
        expect(result).toBe(first);
    });
});

test("minNumber returns the first number when both are NaN", () => {
    // Arrange
    const first = float(NaN);

    // Act
    const result = minNumber(first, float(NaN));

    // Assert
    expect(result).toBe(first);
});

test("gcd stops when an infinite input makes NaN", () => {
    // Arrange, Act
    const result = gcd(4, Infinity);

    // Assert
    expect(result).toBe(4);
});
