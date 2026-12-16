import {canonical, fromOld, oldParseResult} from "../__testutils__/old-kas";
import {testInputs} from "../__testutils__/test-inputs";
import {print} from "../print/print";

import {parse} from "./parse";

import type {ParseOptions} from "./parse";

const optionSets: {name: string; options?: ParseOptions}[] = [
    {name: "no options"},
    {name: "functions f, g, h", options: {functions: ["f", "g", "h"]}},
    {name: "decimal comma", options: {decimal_separator: ","}},
    {name: "divide colon", options: {divide_symbol: ":"}},
];

describe.each(optionSets)(
    "parse matches the old KAS with $name",
    ({options}) => {
        test.each(testInputs)("%j", (input) => {
            // Arrange
            const old = oldParseResult(input, options);

            // Act
            const result = parse(input, options);

            // Assert
            if (old.parsed) {
                expect(result.parsed && canonical(result.expr)).toEqual(
                    fromOld(old.expr),
                );
                expect(result.parsed && print(result.expr)).toBe(
                    old.expr.print(),
                );
            } else {
                expect(result).toEqual({parsed: false, error: old.error});
            }
        });
    },
);

describe("parse", () => {
    test("never treats i as a function", () => {
        // Arrange, Act
        const result = parse("i(x)", {functions: ["i"]});

        // Assert
        expect(result.parsed && print(result.expr)).toBe("i*x");
    });
});
