/**
 * Runs every test input through the old and the new KAS and compares the
 * results of each operation ported so far.
 */
import {canonical, fromOld, oldParseResult} from "./__testutils__/old-kas";
import {outcome} from "./__testutils__/outcome";
import {expectParity} from "./__testutils__/registered";
import {testInputs} from "./__testutils__/test-inputs";
import {parse} from "./parse/parse";
import {print} from "./print/print";
import {repr} from "./print/repr";
import {asTex, tex} from "./print/tex";

import type {AbOperation} from "./behavior-changes";
import type {ParseOptions} from "./parse/parse";
import type {AsTexOptions} from "./print/tex";

const optionSets: {name: string; options?: ParseOptions}[] = [
    {name: "no options"},
    {name: "functions f, g, h", options: {functions: ["f", "g", "h"]}},
    {name: "decimal comma", options: {decimal_separator: ","}},
    {name: "divide colon", options: {divide_symbol: ":"}},
];

const texOptionSets: (AsTexOptions | undefined)[] = [undefined, {}];
for (const display of [false, true]) {
    for (const dynamic of [false, true]) {
        for (const times of [false, true]) {
            texOptionSets.push({display, dynamic, times});
        }
    }
}

describe.each(optionSets)(
    "with $name, the rewrite matches the old KAS",
    ({options}) => {
        test.each(testInputs)("%j", (input) => {
            // Arrange
            const old = oldParseResult(input, options);

            // Act
            const result = parse(input, options);

            // Assert
            if (!old.parsed) {
                expect(result).toEqual({parsed: false, error: old.error});
                return;
            }
            if (!result.parsed) {
                throw new Error("the rewrite failed to parse " + input);
            }
            const oldExpr = old.expr;
            const expr = result.expr;
            function check(
                operation: AbOperation,
                newValue: unknown,
                oldValue: unknown,
            ): void {
                expectParity(operation, [input], options, newValue, oldValue);
            }
            check("parse", canonical(expr), fromOld(oldExpr));
            check("print", print(expr), oldExpr.print());
            check("repr", repr(expr), oldExpr.repr());
            check(
                "tex",
                outcome(() => tex(expr)),
                outcome(() => oldExpr.tex()),
            );
            for (const texOptions of texOptionSets) {
                check(
                    "tex",
                    outcome(() => asTex(expr, texOptions)),
                    outcome(() => oldExpr.asTex(texOptions && {...texOptions})),
                );
            }
        });
    },
);

test("parse never treats i as a function", () => {
    // Arrange, Act
    const result = parse("i(x)", {functions: ["i"]});

    // Assert
    expect(result.parsed && print(result.expr)).toBe("i*x");
});
