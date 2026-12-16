import {canonical, fromOld, Old, toOld} from "../__testutils__/old-kas";

import {ConstE, NumDiv, NumNeg, NumSub, NumTen} from "./constants";
import {
    addHint,
    commonLogBase,
    createLog,
    createOrAppend,
    createTrig,
    enteredFloat,
    enteredInt,
    flatten,
    fold,
    handleDivide,
    handleNegative,
    naturalLogBase,
    negativeOne,
    nthroot,
    partitionSeq,
    replaceTerm,
    sqrt,
} from "./constructors";
import {
    add,
    float,
    int,
    log,
    mul,
    pow,
    rational,
    trig,
    variable,
} from "./nodes";

import type {HintName} from "./hints";
import type {ExprNode, IntNode, MulNode, TrigNode} from "./nodes";

const x = variable("x");
const y = variable("y");

function entered(n: number): IntNode {
    return {...int(n), hints: {entered: true}};
}

function openTrig(type: string, arg: ExprNode): TrigNode {
    return {...trig(type, arg), hints: {open: true}};
}

function withExp(node: TrigNode, exp: ExprNode): TrigNode {
    return {...node, exp};
}

function oldMul(node: MulNode): InstanceType<typeof Old.Mul> {
    const old = toOld(node);
    if (old instanceof Old.Mul) {
        return old;
    }
    throw new Error("not a Mul");
}

const samples: ExprNode[] = [
    entered(3),
    entered(-2),
    int(1),
    rational(1, 3),
    {...rational(2, 3), hints: {fraction: true}},
    float(1.5),
    x,
    pow(x, int(2)),
    mul([entered(2), x]),
    mul([x, entered(3)]),
    mul([x, entered(-2)]),
    mul([NumNeg, x]),
    mul([x, rational(1, 3)]),
    mul([entered(2), y, entered(3)]),
    mul([entered(2), y, rational(1, 3)]),
    mul([x, openTrig("sin", y)]),
    add([x, y]),
    withExp(openTrig("sin", x), entered(2)),
    openTrig("cos", x),
    {...x, hints: {parens: true}},
];

describe("smart constructors match the old KAS", () => {
    const hints: (HintName | undefined)[] = [undefined, "subtract", "divide"];

    test.each(
        samples.flatMap((s) =>
            hints.map((h): [ExprNode, HintName | undefined] => [s, h]),
        ),
    )("handleNegative(%j, %s)", (node, hint) => {
        // Arrange
        const expected = fromOld(Old.Mul.handleNegative(toOld(node), hint));

        // Act
        const result = handleNegative(node, hint);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    const divisors: ExprNode[] = [
        entered(4),
        entered(-3),
        int(1),
        x,
        pow(x, int(2)),
        mul([entered(2), y]),
        withExp(openTrig("sin", y), entered(2)),
        rational(1, 2),
        float(0.5),
    ];
    test.each(
        samples.flatMap((s) =>
            divisors.map((d): [ExprNode, ExprNode] => [s, d]),
        ),
    )("handleDivide(%j, %j)", (left, right) => {
        // Arrange
        const expected = fromOld(
            Old.Mul.handleDivide(toOld(left), toOld(right)),
        );

        // Act
        const result = handleDivide(left, right);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(
        samples.flatMap((s) =>
            samples.map((t): [ExprNode, ExprNode] => [s, t]),
        ),
    )("fold(createOrAppend(mul, %j, %j))", (left, right) => {
        // Arrange
        const expected = fromOld(
            Old.Mul.fold(Old.Mul.createOrAppend(toOld(left), toOld(right))),
        );

        // Act
        const result = fold(createOrAppend("mul", left, right));

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(
        samples.flatMap((s) =>
            samples.map((t): [ExprNode, ExprNode] => [s, t]),
        ),
    )("createOrAppend(add, %j, %j)", (left, right) => {
        // Arrange
        const expected = fromOld(
            Old.Add.createOrAppend(toOld(left), toOld(right)),
        );

        // Act
        const result = createOrAppend("add", left, right);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    const exponents: (ExprNode | undefined)[] = [
        undefined,
        entered(2),
        int(-1),
    ];
    test.each(
        samples.flatMap((s) =>
            exponents.map((e): [ExprNode, ExprNode | undefined] => [s, e]),
        ),
    )("createTrig(sin, %j) with exponent %j", (arg, exp) => {
        // Arrange
        const expected = fromOld(
            Old.Trig.create(["sin", exp && toOld(exp)], toOld(arg)),
        );

        // Act
        const result = createTrig(["sin", exp], arg);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(samples)("createLog(10, %j)", (power) => {
        // Arrange
        const expected = fromOld(Old.Log.create(toOld(NumTen), toOld(power)));

        // Act
        const result = createLog(NumTen, power);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(samples)("sqrt(%j)", (arg) => {
        // Arrange
        const expected = fromOld(Old.Pow.sqrt(toOld(arg)));

        // Act
        const result = sqrt(arg);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(samples)("nthroot(x, %j)", (degree) => {
        // Arrange
        const expected = fromOld(Old.Pow.nthroot(toOld(x), toOld(degree)));

        // Act
        const result = nthroot(x, degree);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test("enteredInt", () => {
        // Arrange
        const expected = fromOld(Old.Int.create(7));

        // Act
        const result = enteredInt(7);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test("enteredFloat", () => {
        // Arrange
        const expected = fromOld(Old.Float.create(0.5));

        // Act
        const result = enteredFloat(0.5);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    const sequences: MulNode[] = [
        mul([x, int(1)]),
        mul([int(1), int(1)]),
        mul([x, mul([y, int(2)]), int(3)]),
        mul([x, y]),
    ];
    test.each(sequences)("flatten(%j)", (node) => {
        // Arrange
        const expected = fromOld(oldMul(node).flatten());

        // Act
        const result = flatten(node);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });

    test.each(sequences)("partitionSeq(%j)", (node) => {
        // Arrange
        const [numbers, others] = oldMul(node).partition();
        const expected = [fromOld(numbers), fromOld(others)];

        // Act
        const result = partitionSeq(node);

        // Assert
        expect(result.map(canonical)).toEqual(expected);
    });
});

describe("addHint", () => {
    test("returns the node itself when there's no hint", () => {
        // Arrange, Act
        const result = addHint(x, undefined);

        // Assert
        expect(result).toBe(x);
    });

    test("copies the node with the hint added", () => {
        // Arrange
        const node = {...int(2), hints: {entered: true}};

        // Act
        const result = addHint(node, "parens");

        // Assert
        expect(result).toEqual({
            ...int(2),
            hints: {entered: true, parens: true},
        });
    });
});

describe("replaceTerm", () => {
    test("replaces a term by index with a list of terms", () => {
        // Arrange
        const node = mul([x, y]);

        // Act
        const result = replaceTerm(node, 0, [int(2), int(3)]);

        // Assert
        expect(result).toEqual(mul([int(2), int(3), y]));
    });

    test("removes a term found by identity", () => {
        // Arrange
        const node = mul([x, y]);

        // Act
        const result = replaceTerm(node, y);

        // Assert
        expect(result).toEqual(mul([x]));
    });
});

describe("negativeOne", () => {
    test.each([
        [undefined, NumNeg],
        ["subtract" as const, NumSub],
        ["divide" as const, NumDiv],
    ])("returns the -1 for hint %s", (hint, expected) => {
        // Arrange, Act
        const result = negativeOne(hint);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("log bases", () => {
    test("ln has base e", () => {
        // Arrange, Act
        const result = naturalLogBase();

        // Assert
        expect(result).toBe(ConstE);
    });

    test("log has base 10", () => {
        // Arrange, Act
        const result = commonLogBase();

        // Assert
        expect(result).toBe(NumTen);
    });
});

/*
 * The old KAS mutated or aliased nodes in these places (PLAN.md, problem
 * 9). These tests record that the old code did so, and that the rewrite
 * returns the same result without touching its input. Phase 2's parse
 * parity test shows that none of these mutations changes a parse result.
 */
describe("in-place mutation in the old KAS", () => {
    test("handleDivide cleared the divisor's parse-time exponent", () => {
        // Arrange
        const divisor = withExp(openTrig("sin", y), entered(2));
        const oldDivisor = toOld(divisor);

        // Act
        const oldResult = Old.Mul.handleDivide(toOld(x), oldDivisor);
        const result = handleDivide(x, divisor);

        // Assert
        expect({
            oldInputExp: oldDivisor instanceof Old.Trig ? oldDivisor.exp : null,
            newInputExp: divisor.exp,
            sameResult: canonical(result),
        }).toEqual({
            oldInputExp: undefined,
            newInputExp: entered(2),
            sameResult: fromOld(oldResult),
        });
    });

    test("handleDivide gave the new fraction the numerator's hints object", () => {
        // Arrange
        const numerator = entered(3);
        const left = mul([numerator, x]);
        const oldLeft = oldMul(left);

        // Act
        const oldResult = Old.Mul.handleDivide(oldLeft, toOld(entered(4)));
        const result = handleDivide(left, entered(4));

        // Assert
        const oldFraction =
            oldResult instanceof Old.Mul ? oldResult.terms[0] : null;
        expect(oldFraction?.hints).toBe(oldLeft.terms[0].hints);
        expect(canonical(result)).toEqual(fromOld(oldResult));
    });

    test("fold closed an open trig node in place", () => {
        // Arrange
        const sin = openTrig("sin", x);
        const node = mul([sin, {...y, hints: {parens: true}}]);
        const oldNode = oldMul(node);
        const oldSin = oldNode.terms[0];

        // Act
        const oldResult = Old.Mul.fold(oldNode);
        const result = fold(node);

        // Assert
        expect(oldSin.hints.open).toBe(false);
        expect(sin.hints.open).toBe(true);
        expect(canonical(result)).toEqual(fromOld(oldResult));
    });

    test("handleNegative gave the negated number the original's hints object", () => {
        // Arrange
        const two = entered(2);
        const oldTwo = toOld(two);

        // Act
        const oldResult = Old.Mul.handleNegative(oldTwo);
        const result = handleNegative(two);

        // Assert
        expect(oldResult.hints).toBe(oldTwo.hints);
        expect(canonical(result)).toEqual(fromOld(oldResult));
    });
});

test("log nodes build with fresh hints", () => {
    // Arrange, Act
    const result = log(NumTen, x);

    // Assert
    expect(result.hints).toEqual({});
});
