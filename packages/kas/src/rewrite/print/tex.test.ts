import {toOld} from "../__testutils__/old-kas";
import {outcome} from "../__testutils__/outcome";
import {sampleNodes} from "../__testutils__/sample-nodes";
import {unit, variable} from "../ast/nodes";

import {asTex, needsExplicitMul, tex} from "./tex";

describe("tex", () => {
    test.each(sampleNodes)("renders %j like the old KAS", (node) => {
        // Arrange
        const expected = outcome(() => toOld(node).tex());

        // Act
        const result = outcome(() => tex(node));

        // Assert
        expect(result).toEqual(expected);
    });

    test("renders a unit as its symbol", () => {
        // Arrange, Act
        const result = tex(unit("kg"));

        // Assert
        expect(result).toBe("kg");
    });
});

describe("asTex", () => {
    test("defaults to display style with dynamic parentheses", () => {
        // Arrange, Act
        const result = asTex(variable("x", variable("n")));

        // Assert
        expect(result).toBe("\\displaystyle x_{n}");
    });
});

describe("needsExplicitMul", () => {
    test.each(sampleNodes)("answers for %j like the old KAS", (node) => {
        // Arrange
        const expected = outcome(() => toOld(node).needsExplicitMul());

        // Act
        const result = outcome(() => needsExplicitMul(node));

        // Assert
        expect(result).toEqual(expected);
    });
});
