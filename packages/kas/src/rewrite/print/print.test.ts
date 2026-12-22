import {fromOld, Old, toOld} from "../__testutils__/old-kas";
import {sampleNodes} from "../__testutils__/sample-nodes";
import {add, int, variable} from "../ast/nodes";

import {prettyPrint, print} from "./print";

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

describe("prettyPrint", () => {
    test.each([
        variable("x"),
        variable("x", int(1)),
        variable("x", variable("a")),
        variable("x", add([variable("n"), int(1)])),
    ])("prints %j like the old KAS", (node) => {
        // Arrange
        const old = toOld(node);
        const expected = old instanceof Old.Var ? old.prettyPrint() : null;

        // Act
        const result = prettyPrint(node);

        // Assert
        expect(result).toBe(expected);
    });
});
