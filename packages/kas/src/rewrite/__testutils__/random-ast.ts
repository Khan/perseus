/**
 * A small random expression generator for property tests, built on the
 * seeded source so every failure reproduces from its seed.
 */
import {
    abs,
    add,
    constant,
    float,
    func,
    int,
    log,
    mul,
    pow,
    rational,
    trig,
    variable,
} from "../ast/nodes";

import type {ExprNode} from "../ast/nodes";
import type {Rng} from "../compare/random";

const trigTypes = ["sin", "cos", "tan", "csc", "sec", "cot", "sinh", "cosh"];

function pick<T>(rng: Rng, items: T[]): T {
    return items[Math.floor(rng() * items.length)];
}

function integer(rng: Rng, min: number, max: number): number {
    return min + Math.floor(rng() * (max - min + 1));
}

function randomLeaf(rng: Rng): ExprNode {
    switch (integer(rng, 0, 5)) {
        case 0:
            return int(integer(rng, 0, 9));
        case 1:
            return rational(integer(rng, 1, 5), integer(rng, 2, 7));
        case 2:
            return float(pick(rng, [0.5, 1.25, 2.5]));
        case 3:
            return constant(pick(rng, ["pi", "e"] as const));
        default:
            return variable(pick(rng, ["x", "y", "z"]));
    }
}

function children(rng: Rng, depth: number): ExprNode[] {
    const count = integer(rng, 2, 3);
    return Array.from({length: count}, () => randomExpr(rng, depth - 1));
}

/** A random expression at most `depth` levels deep. */
export function randomExpr(rng: Rng, depth: number): ExprNode {
    if (depth === 0 || rng() < 0.25) {
        return randomLeaf(rng);
    }
    switch (integer(rng, 0, 7)) {
        case 0:
        case 1:
            return add(children(rng, depth));
        case 2:
        case 3:
            return mul(children(rng, depth));
        case 4:
            return pow(
                randomExpr(rng, depth - 1),
                rng() < 0.5 ? int(integer(rng, 2, 3)) : randomLeaf(rng),
            );
        case 5:
            return trig(pick(rng, trigTypes), randomExpr(rng, depth - 1));
        case 6:
            return rng() < 0.5
                ? log(constant("e"), randomExpr(rng, depth - 1))
                : abs(randomExpr(rng, depth - 1));
        default:
            return func("f", randomExpr(rng, depth - 1));
    }
}
