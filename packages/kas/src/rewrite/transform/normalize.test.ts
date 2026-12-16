import {canonical, fromOld, toOld} from "../__testutils__/old-kas";
import {sampleNodes} from "../__testutils__/sample-nodes";
import {variable} from "../ast/nodes";

import {equals, normalize, sortByKey} from "./normalize";

describe("normalize", () => {
    test.each(sampleNodes)("normalizes %j like the old KAS", (node) => {
        // Arrange
        const expected = fromOld(toOld(node).normalize());

        // Act
        const result = normalize(node);

        // Assert
        expect(canonical(result)).toEqual(expected);
    });
});

describe("equals", () => {
    test.each(sampleNodes)(
        "compares %j with each sample like the old KAS",
        (node) => {
            // Arrange
            const expected = sampleNodes.map((other) =>
                toOld(node).equals(toOld(other)),
            );

            // Act
            const result = sampleNodes.map((other) => equals(node, other));

            // Assert
            expect(result).toEqual(expected);
        },
    );

    test("ignores the order of commutative terms", () => {
        // Arrange
        const x = variable("x");
        const y = variable("y");

        // Act
        const result = equals(
            {kind: "add", terms: [x, y], hints: {}},
            {kind: "add", terms: [y, x], hints: {}},
        );

        // Assert
        expect(result).toBe(true);
    });
});

describe("sortByKey", () => {
    test("sorts by the key and keeps the order of equal keys", () => {
        // Arrange
        const items = ["b1", "a1", "b2", "a2"];

        // Act
        const result = sortByKey(items, (item) => item[0]);

        // Assert
        expect(result).toEqual(["a1", "a2", "b1", "b2"]);
    });
});
