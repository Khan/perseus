/**
 * Compares pairs of expressions with the old and the new KAS, using the same
 * seeded random numbers on both sides, and checks the equation functions.
 */
import {
    Old,
    canonical,
    fromOld,
    isOldNode,
    oldParseResult,
    toOld,
} from "./__testutils__/old-kas";
import {outcome} from "./__testutils__/outcome";
import {isRegistered} from "./__testutils__/registered";
import {testInputs} from "./__testutils__/test-inputs";
import {testPairs} from "./__testutils__/test-pairs";
import {variable} from "./ast/nodes";
import {compare} from "./compare/compare";
import {seededRng} from "./compare/random";
import {sameForm} from "./compare/same-form";
import {
    asExpr,
    divideThrough,
    solveLinearEquationForVariable,
} from "./equation/equation";
import {parse} from "./parse/parse";
import {isSimplified} from "./transform/simplify";

import type {OldNode} from "./__testutils__/old-kas";
import type {Outcome} from "./__testutils__/outcome";
import type {Node} from "./ast/nodes";
import type {CompareOptions} from "./types";

const parseOptions = {functions: ["f", "g", "h"]};

const compareOptionSets: CompareOptions[] = [
    {},
    {form: true},
    {simplify: true},
    {form: true, simplify: true},
];

function parsePair(
    a: string,
    b: string,
): {old: [OldNode, OldNode]; new: [Node, Node]} | null {
    const oldA = oldParseResult(a, parseOptions);
    const oldB = oldParseResult(b, parseOptions);
    const newA = parse(a, parseOptions);
    const newB = parse(b, parseOptions);
    if (!oldA.parsed || !oldB.parsed || !newA.parsed || !newB.parsed) {
        return null;
    }
    return {old: [oldA.expr, oldB.expr], new: [newA.expr, newB.expr]};
}

/** A seeded source that counts how many numbers were drawn from it. */
function countingRng(seed: number): {rng: () => number; count: () => number} {
    const source = seededRng(seed);
    let drawn = 0;
    return {
        rng: () => {
            drawn++;
            return source();
        },
        count: () => drawn,
    };
}

/**
 * Runs the old KAS with `Math.random` replaced by a seeded source, and
 * reports how many random numbers it drew.
 */
function withSeed<T>(seed: number, fn: () => T): {result: T; drawn: number} {
    const {rng, count} = countingRng(seed);
    const spy = rs.spyOn(Math, "random").mockImplementation(rng);
    try {
        return {result: fn(), drawn: count()};
    } finally {
        spy.mockRestore();
    }
}

function oldCompare(
    a: OldNode,
    b: OldNode,
    options: CompareOptions,
    seed: number,
): {result: Outcome<unknown>; drawn: number} {
    return withSeed(seed, () =>
        outcome(() => {
            const result: unknown = Reflect.apply(Old.compare, undefined, [
                a,
                b,
                {...options},
            ]);
            return result;
        }),
    );
}

function newCompare(
    a: Node,
    b: Node,
    options: CompareOptions,
    seed: number,
): {result: Outcome<unknown>; drawn: number} {
    const {rng, count} = countingRng(seed);
    const result = outcome(() => {
        const {equal, message} = compare(a, b, options, rng);
        return {equal, message};
    });
    return {result, drawn: count()};
}

/** Formats a compare result as the A/B harness does. */
function describeCompare(result: Outcome<unknown>): string {
    if ("threw" in result) {
        return "threw";
    }
    const {value} = result;
    if (typeof value !== "object" || value === null) {
        return String(value);
    }
    const equal = String(Reflect.get(value, "equal"));
    return `${equal} ${JSON.stringify(Reflect.get(value, "message"))}`;
}

const consecutivePairs: [string, string][] = testInputs
    .slice(1)
    .map((input, i): [string, string] => [testInputs[i], input]);

describe.each([
    {name: "pairs from the copied tests", pairs: testPairs},
    {name: "consecutive test inputs", pairs: consecutivePairs},
])("with $name, compare matches the old KAS", ({pairs}) => {
    test.each(pairs.map((pair, i) => ({a: pair[0], b: pair[1], seed: i})))(
        "$a vs $b",
        ({a, b, seed}) => {
            // Arrange
            const parsed = parsePair(a, b);
            if (parsed === null) {
                return;
            }
            const [oldA, oldB] = parsed.old;
            const [newA, newB] = parsed.new;

            // Act
            const actual = compareOptionSets.map((options) =>
                newCompare(newA, newB, options, seed),
            );
            const expected = compareOptionSets.map((options) =>
                oldCompare(oldA, oldB, options, seed),
            );

            // Assert
            compareOptionSets.forEach((options, i) => {
                const oldResult = describeCompare(expected[i].result);
                const newResult = describeCompare(actual[i].result);
                if (
                    oldResult === newResult ||
                    !isRegistered(
                        "compare",
                        [a, b],
                        [parseOptions, options],
                        oldResult,
                        newResult,
                    )
                ) {
                    expect(actual[i]).toEqual(expected[i]);
                }
            });
        },
    );
});

function tree(fn: () => Node): Outcome<Node> {
    return outcome(() => canonical(fn()));
}

function oldTree(fn: () => unknown): Outcome<Node> {
    return outcome(() => {
        const value = fn();
        if (!isOldNode(value)) {
            throw new Error("not a node");
        }
        return fromOld(value);
    });
}

describe("equation functions match the old KAS", () => {
    test.each(testInputs)("%j", (input) => {
        // Arrange
        const old = oldParseResult(input, parseOptions);
        const result = parse(input, parseOptions);
        if (!old.parsed || !result.parsed || result.expr.kind !== "eq") {
            return;
        }
        const node = result.expr;
        const oldExpr = old.expr;
        if (!(oldExpr instanceof Old.Eq)) {
            throw new Error("the old KAS didn't parse an equation");
        }

        // Act
        const actual = {
            asExpr: tree(() => asExpr(node)),
            asExprUnfactored: tree(() => asExpr(node, true)),
            divideThrough: tree(() => divideThrough(node, node.left)),
            isSimplified: outcome(() => isSimplified(node)),
            solveForX: tree(() =>
                solveLinearEquationForVariable(node, variable("x")),
            ),
            sameFormSelf: outcome(() => sameForm(node, node)),
        };
        const expected = {
            asExpr: oldTree(() => oldExpr.asExpr()),
            asExprUnfactored: oldTree(() => oldExpr.asExpr(true)),
            divideThrough: oldTree(() => oldExpr.divideThrough(oldExpr.left)),
            isSimplified: outcome(() => oldExpr.isSimplified()),
            solveForX: oldTree(() =>
                oldExpr.solveLinearEquationForVariable(new Old.Var("x")),
            ),
            sameFormSelf: outcome(() => oldExpr.sameForm(oldExpr)),
        };

        // Assert
        expect(actual).toEqual(expected);
    });
});

test("sameForm throws comparing an equation with an expression", () => {
    // Arrange
    const result = parse("y=x");
    const other = parse("x");
    if (!result.parsed || !other.parsed) {
        throw new Error("parse failed");
    }
    const eq = result.expr;
    const expr = other.expr;

    // Act, Assert
    expect(() => sameForm(eq, expr)).toThrow(TypeError);
    expect(() => toOld(eq).sameForm(toOld(expr))).toThrow(TypeError);
});
