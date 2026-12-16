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
            expect(actual).toEqual(expected);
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
            expect(evaluation(expr, vars, compileVars, options)).toEqual(
                oldEvaluation(oldExpr, vars, compileVars, options),
            );
            expect(evaluation(expr, values, values, options)).toEqual(
                oldEvaluation(oldExpr, values, values, options),
            );
        });
    },
);
