import fs from "node:fs";

import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {DATA_SCHEMA_PATH} from "./schema-paths";
import {typeErrors} from "./testing/type-errors";
import {readUserInputSources, readWidgetUserInputs} from "./user-input-types";
import {generateWidgetReferences} from "./widget-references";

function parse(text: string): ts.SourceFile {
    return ts.createSourceFile("schema.ts", text, ts.ScriptTarget.Latest);
}

function realSchema(): ts.SourceFile {
    return parse(fs.readFileSync(DATA_SCHEMA_PATH, "utf8"));
}

describe("generateWidgetReferences", () => {
    it("emits each widget's options type and what it reaches, in schema order", () => {
        // Arrange
        const schema = [
            "export interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            '    "number-line": NumberLineWidget;',
            "}",
            "",
            'export type RadioWidget = WidgetOptions<"radio", RadioOptions>;',
            'export type NumberLineWidget = WidgetOptions<"number-line", NumberLineOptions>;',
            "",
            "/** A point on a line. */",
            "export type Tick = number;",
            "",
            "export type NumberLineOptions = {",
            "    // TODO: Rename this.",
            "    ticks: Tick[];",
            "};",
            "",
            "export type RadioOptions = {",
            "    /** The choices, in order. */",
            "    choices: string[];",
            "    ticks: Tick[];",
            "};",
        ].join("\n");

        // Act
        const result = generateWidgetReferences(parse(schema), new Map());

        // Assert
        expect(Object.fromEntries(result)).toMatchInlineSnapshot(`
          {
            "number-line": "// Generated from data-schema.ts and validation.types.ts in
          // @khanacademy/perseus-core. Do not edit.
          //
          // Widget type: \`number-line\`
          // Options type: \`NumberLineOptions\`

          /** A point on a line. */
          export type Tick = number;

          export type NumberLineOptions = {
              ticks: Tick[];
          };
          ",
            "radio": "// Generated from data-schema.ts and validation.types.ts in
          // @khanacademy/perseus-core. Do not edit.
          //
          // Widget type: \`radio\`
          // Options type: \`RadioOptions\`

          /** A point on a line. */
          export type Tick = number;

          export type RadioOptions = {
              /** The choices, in order. */
              choices: string[];
              ticks: Tick[];
          };
          ",
          }
        `);
    });

    it("imports the core types it reaches without declaring them", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    explanation: ExplanationWidget;",
            "}",
            "type ExplanationWidget =",
            '    WidgetOptions<"explanation", ExplanationOptions>;',
            "type ExplanationOptions = {",
            "    hint: PerseusRenderer;",
            "    widgets: PerseusWidgetsMap;",
            "};",
            "type PerseusRenderer = {content: string};",
            "type PerseusWidgetsMap = {[id: string]: ExplanationWidget};",
        ].join("\n");

        // Act
        const result = generateWidgetReferences(parse(schema), new Map());

        // Assert
        expect(result.get("explanation")).toBe(
            [
                "// Generated from data-schema.ts and validation.types.ts in",
                "// @khanacademy/perseus-core. Do not edit.",
                "//",
                "// Widget type: `explanation`",
                "// Options type: `ExplanationOptions`",
                "",
                'import type {PerseusRenderer, PerseusWidgetsMap} from "../index";',
                "",
                "type ExplanationOptions = {",
                "    hint: PerseusRenderer;",
                "    widgets: PerseusWidgetsMap;",
                "};",
                "",
            ].join("\n"),
        );
    });

    it("adds the widget's user input type after its options types", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    dropdown: DropdownWidget;",
            "}",
            'type DropdownWidget = WidgetOptions<"dropdown", DropdownOptions>;',
            "type Choice = string;",
            "type DropdownOptions = {choices: string[]};",
            "type PerseusRenderer = {content: string};",
        ].join("\n");
        const userInputs = new Map([
            [
                "dropdown",
                {
                    typeName: "DropdownUserInput",
                    schemaNames: ["Choice"],
                    coreNames: ["UserInputMap"],
                    declarations: ["type DropdownUserInput = {value: Choice};"],
                },
            ],
        ]);

        // Act
        const result = generateWidgetReferences(parse(schema), userInputs);

        // Assert
        expect(result.get("dropdown")).toBe(
            [
                "// Generated from data-schema.ts and validation.types.ts in",
                "// @khanacademy/perseus-core. Do not edit.",
                "//",
                "// Widget type: `dropdown`",
                "// Options type: `DropdownOptions`",
                "// User input type: `DropdownUserInput`",
                "",
                'import type {UserInputMap} from "../index";',
                "",
                "type Choice = string;",
                "",
                "type DropdownOptions = {choices: string[]};",
                "",
                "type DropdownUserInput = {value: Choice};",
                "",
            ].join("\n"),
        );
    });

    it("throws on a user input for a widget type the schema doesn't have", () => {
        // Arrange
        const schema = "interface PerseusWidgetTypes {}";
        const userInputs = new Map([
            [
                "radio",
                {
                    typeName: "RadioUserInput",
                    schemaNames: [],
                    coreNames: [],
                    declarations: [],
                },
            ],
        ]);

        // Act
        const underTest = () =>
            generateWidgetReferences(parse(schema), userInputs);

        // Assert
        expect(underTest).toThrow(
            '"radio" has a user input type but isn\'t a widget type in ' +
                "schema.ts",
        );
    });

    it("emits references that each type-check beside the core reference, from the real schema", () => {
        // Arrange
        const sourceFile = realSchema();
        const files: Record<string, string> = {
            "/schema/index.ts": generateCoreReference(sourceFile),
        };
        const userInputs = readWidgetUserInputs(
            readUserInputSources(sourceFile),
        );
        for (const [type, source] of generateWidgetReferences(
            sourceFile,
            userInputs,
        )) {
            files[`/schema/${type}/index.ts`] = source;
        }

        // Act
        const errors = typeErrors(files);

        // Assert
        expect(errors).toEqual([]);
    });
});
