/**
 * Hand-built trees covering every node kind, for tests that compare the
 * rewrite with the old KAS before the parser exists.
 */
import {NumDiv, NumNeg, NumSqrt, NumSub, NumTen} from "../ast/constants";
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
} from "../ast/nodes";

import type {Node} from "../ast/nodes";

const x = variable("x");
const y = variable("y");

export const sampleNodes: Node[] = [
    add([]),
    add([x, y]),
    add([y, x, int(2)]),
    mul([x, add([y, int(1)])]),
    mul([NumNeg, x]),
    mul([x, NumSub, y]),
    pow(x, int(2)),
    pow(add([x, y]), int(2)),
    pow(pow(x, y), int(2)),
    pow(mul([x, y]), NumDiv),
    pow(x, NumSqrt),
    log(constant("e"), x),
    log(NumTen, mul([y, x])),
    trig("sin", x),
    trig("arcsinh", x),
    abs(add([x, NumNeg])),
    eq(y, "=", x),
    eq(y, ">", x),
    eq(y, ">=", mul([int(2), x])),
    eq(y, "<", x),
    func("f", add([x, int(1)])),
    variable("x", int(0)),
    variable("theta"),
    constant("pi"),
    unit("kg"),
    rational(1, 2),
    rational(-3, 4),
    int(-5),
    float(2.5),
];
