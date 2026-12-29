import {toOld} from "../__testutils__/old-kas";
import {
    evaluation,
    oldEvaluation,
    oldTransforms,
    transforms,
} from "../__testutils__/operations";
import {sampleNodes} from "../__testutils__/sample-nodes";
import {NumNeg} from "../ast/constants";
import {add, float, int, mul, pow, unit, variable} from "../ast/nodes";

import type {Node} from "../ast/nodes";

const x = variable("x");

const extraNodes: Node[] = [
    unit("m"),
    unit("in"),
    unit("rad"),
    mul([float(5), unit("erg")]),
    mul([int(3), unit("m"), pow(unit("s"), int(-2)), unit("g")]),
    pow(unit("m"), float(0.5)),
    pow(x, int(-3)),
    pow(x, int(3)),
    mul([NumNeg, pow(x, int(-3))]),
    add([x, NumNeg]),
];

describe("transforms", () => {
    test.each([...sampleNodes, ...extraNodes])(
        "transform %j like the old KAS",
        (node) => {
            // Arrange
            const expected = oldTransforms(toOld(node));

            // Act
            const result = transforms(node);

            // Assert
            expect(result).toEqual(expected);
        },
    );
});

describe("evaluation", () => {
    test.each([...sampleNodes, ...extraNodes].filter((n) => n.kind !== "eq"))(
        "evaluates %j like the old KAS",
        (node) => {
            // Arrange
            const vars = {x: 2, y: -3, f: "x^2", x_0: 4};
            const expected = oldEvaluation(toOld(node), vars, vars);

            // Act
            const result = evaluation(node, vars, vars);

            // Assert
            expect(result).toEqual(expected);
        },
    );
});
