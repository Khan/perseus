import {
    abs,
    add,
    constant,
    eq,
    float,
    func,
    int,
    log,
    mul,
    pow,
    rational,
    trig,
    unit,
    variable,
} from "./nodes";
import {
    assertNever,
    children,
    denominator,
    has,
    isInt,
    isNum,
    isRationalLike,
    isSeq,
    isSym,
    numValue,
    partition,
} from "./traversal";

import type {Node} from "./nodes";

const x = variable("x");
const y = variable("y");

describe("kind guards", () => {
    test.each<[Node, boolean, boolean, boolean, boolean, boolean]>([
        // node, isNum, isRationalLike, isInt, isSeq, isSym
        [int(1), true, true, true, false, false],
        [rational(1, 2), true, true, false, false, false],
        [float(1.5), true, false, false, false, false],
        [add([x, y]), false, false, false, true, false],
        [mul([x, y]), false, false, false, true, false],
        [x, false, false, false, false, true],
        [constant("pi"), false, false, false, false, true],
        [unit("m"), false, false, false, false, true],
        [func("f", x), false, false, false, false, true],
        [pow(x, y), false, false, false, false, false],
    ])("classify %j", (node, num, rationalLike, integer, sequence, sym) => {
        // Arrange, Act
        const result = [
            isNum(node),
            isRationalLike(node),
            isInt(node),
            isSeq(node),
            isSym(node),
        ];

        // Assert
        expect(result).toEqual([num, rationalLike, integer, sequence, sym]);
    });
});

describe("numValue", () => {
    test.each([
        [int(3), 3],
        [rational(1, 4), 0.25],
        [float(2.5), 2.5],
    ])("returns the value of %j", (num, expected) => {
        // Arrange, Act
        const result = numValue(num);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("denominator", () => {
    test("returns 1 for an int", () => {
        // Arrange, Act
        const result = denominator(int(3));

        // Assert
        expect(result).toBe(1);
    });

    test("returns the denominator of a fraction", () => {
        // Arrange, Act
        const result = denominator(rational(1, 4));

        // Assert
        expect(result).toBe(4);
    });
});

describe("children", () => {
    test.each<[Node, Node[]]>([
        [add([x, y]), [x, y]],
        [mul([x, y]), [x, y]],
        [pow(x, y), [x, y]],
        [log(x, y), [x, y]],
        [eq(x, "=", y), [x, y]],
        [trig("sin", x), [x]],
        [abs(x), [x]],
        [func("f", x), [x]],
        [variable("x", y), []],
        [constant("e"), []],
        [unit("m"), []],
        [rational(1, 2), []],
        [int(1), []],
        [float(1), []],
    ])("returns the children of %j", (node, expected) => {
        // Arrange, Act
        const result = children(node);

        // Assert
        expect(result).toEqual(expected);
    });
});

describe("has", () => {
    test("finds a nested node kind", () => {
        // Arrange, Act
        const result = has(add([x, mul([int(2), trig("sin", y)])]), "trig");

        // Assert
        expect(result).toBe(true);
    });

    test("doesn't look inside a variable's subscript", () => {
        // Arrange, Act
        const result = has(variable("x", trig("sin", y)), "trig");

        // Assert
        expect(result).toBe(false);
    });
});

describe("partition", () => {
    test("splits a list by a predicate, keeping order", () => {
        // Arrange, Act
        const result = partition([1, 2, 3, 4, 5], (n) => n % 2 === 1);

        // Assert
        expect(result).toEqual([
            [1, 3, 5],
            [2, 4],
        ]);
    });
});

// Stands in for a value the type system says can't exist.
function isImpossible(value: unknown): value is never {
    return true;
}

describe("assertNever", () => {
    test("throws", () => {
        // Arrange
        const value: unknown = "surprise";

        // Act, Assert
        expect(() => isImpossible(value) && assertNever(value)).toThrow(
            "Unexpected value",
        );
    });
});
