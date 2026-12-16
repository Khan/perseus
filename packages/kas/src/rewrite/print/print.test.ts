import {fromOld, toOld} from "../__testutils__/old-kas";
import {sampleNodes} from "../__testutils__/sample-nodes";

import {print} from "./print";

describe("print", () => {
    test.each(sampleNodes)("prints %j like the old KAS", (node) => {
        // Arrange
        const expected = toOld(node).print();

        // Act
        const result = print(node);

        // Assert
        expect(result).toBe(expected);
    });

    test("prints the same tree the old KAS round-trips", () => {
        // Arrange
        const node = fromOld(toOld(sampleNodes[3]));

        // Act
        const result = print(node);

        // Assert
        expect(result).toBe("x*(y+1)");
    });
});
