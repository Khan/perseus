/**
 * Runs every test input through the old and the new KAS and compares
 * evaluation, symbols and every transform.
 */
import {oldParseResult} from "./__testutils__/old-kas";
import {
    compiledFunctions,
    evaluation,
    functionDefinitions,
    oldEvaluation,
    oldTransforms,
    transforms,
    variableValues,
} from "./__testutils__/operations";
import {expectParity} from "./__testutils__/registered";
import {testInputs} from "./__testutils__/test-inputs";
import {getVars} from "./evaluate/symbols";
import {parse} from "./parse/parse";

import type {EvalVars} from "./evaluate/evaluate";
import type {ParseOptions} from "./parse/parse";
import type {CompileVars} from "./print/codegen";

const optionSets: {name: string; options?: ParseOptions}[] = [
    {name: "no options"},
    {name: "functions f, g, h", options: {functions: ["f", "g", "h"]}},
];

describe.each(optionSets)(
    "with $name, evaluation and transforms match the old KAS",
    ({options}) => {
        test.each(testInputs)("%j", (input) => {
            // Arrange
            const old = oldParseResult(input, options);
            const result = parse(input, options);
            if (!old.parsed || !result.parsed) {
                return;
            }
            const oldExpr = old.expr;
            const expr = result.expr;

            // Act
            const actual = transforms(expr);
            const expected = oldTransforms(oldExpr);

            // Assert
            expectParity("parse", [input], options, actual, expected);
            if (expr.kind === "eq") {
                return;
            }
            const names = getVars(expr, true);
            const values = variableValues(names);
            const vars: EvalVars = {...functionDefinitions, ...values};
            const compileVars: CompileVars = {
                ...compiledFunctions,
                ...values,
            };
            expectParity(
                "eval",
                [input],
                options,
                evaluation(expr, vars, compileVars, options),
                oldEvaluation(oldExpr, vars, compileVars, options),
            );
            expectParity(
                "eval",
                [input],
                options,
                evaluation(expr, values, values, options),
                oldEvaluation(oldExpr, values, values, options),
            );
        });
    },
);
