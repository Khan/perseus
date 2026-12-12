import {
    clampDomain,
    getDashArrayForWeight,
} from "@khanacademy/perseus-graph-logic";

import {dashedStrokeStyle} from "./utils";

describe("clampDomain", () => {
    test.each<any>`
        domain                   | graphXBounds | expected
        ${[-Infinity, Infinity]} | ${[-10, 10]} | ${[-10, 10]}
        ${[-20, Infinity]}       | ${[-10, 10]} | ${[-10, 10]}
        ${[-10, Infinity]}       | ${[-10, 10]} | ${[-10, 10]}
        ${[-5, Infinity]}        | ${[-10, 10]} | ${[-5, 10]}
        ${[-Infinity, 20]}       | ${[-10, 10]} | ${[-10, 10]}
        ${[-Infinity, 10]}       | ${[-10, 10]} | ${[-10, 10]}
        ${[-Infinity, 5]}        | ${[-10, 10]} | ${[-10, 5]}
        ${[-Infinity, -5]}       | ${[-10, 10]} | ${[-10, -5]}
        ${[-Infinity, -10]}      | ${[-10, 10]} | ${[-10, -10]}
        ${[10, -10]}             | ${[-10, 10]} | ${[-10, 10]}
        ${[-10, -20]}            | ${[-10, 10]} | ${[-10, 10]}
        ${[10, 10]}              | ${[-10, 10]} | ${[10, 10]}
        ${[-10, 10]}             | ${[-10, 10]} | ${[-10, 10]}
        ${[-Infinity, -9]}       | ${[-10, 10]} | ${[-10, -9]}
        ${[-Infinity, -11]}      | ${[-10, 10]} | ${null}
        ${[11, Infinity]}        | ${[-10, 10]} | ${null}
        ${[null, null]}          | ${[-10, 10]} | ${[-10, 10]}
        ${[-5, null]}            | ${[-10, 10]} | ${[-5, 10]}
        ${[null, 5]}             | ${[-10, 10]} | ${[-10, 5]}
    `(
        "clampedDomain($domain, $graphXBounds) = $expected",
        ({domain, graphXBounds, expected}) => {
            expect(clampDomain(domain, graphXBounds)).toEqual(expected);
        },
    );
});

describe("getDashArrayForWeight", () => {
    test.each<any>`
        weight      | expected
        ${"thin"}   | ${"4, 3"}
        ${"medium"} | ${"8, 6"}
        ${"thick"}  | ${"16, 12"}
    `(
        "scales the dash pattern with the $weight stroke width -> $expected",
        ({weight, expected}) => {
            // Arrange, Act
            const dashArray = getDashArrayForWeight(weight);

            // Assert
            expect(dashArray).toBe(expected);
        },
    );
});

describe("dashedStrokeStyle", () => {
    it.each<any>`
        weight      | expected
        ${"thin"}   | ${"4, 3"}
        ${"medium"} | ${"8, 6"}
        ${"thick"}  | ${"16, 12"}
    `(
        "sets the weight-scaled dash pattern for a dashed $weight figure",
        ({weight, expected}) => {
            // Arrange, Act
            const style = dashedStrokeStyle(true, weight);

            // Assert
            expect(style).toEqual({
                "--mafs-line-stroke-dash-style": expected,
            });
        },
    );

    it("returns undefined for a solid figure so no inline style is emitted", () => {
        // Arrange, Act
        const style = dashedStrokeStyle(false, "thick");

        // Assert
        expect(style).toBeUndefined();
    });
});
