import fs from "node:fs";

import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {DATA_SCHEMA_PATH} from "./data-schema-path";
import {indexDeclarations} from "./declaration-index";
import {typeErrors} from "./testing/type-errors";
import {generateWidgetReferences} from "./widget-references";
import {readWidgetTypes} from "./widget-types";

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
        const result = generateWidgetReferences(parse(schema));

        // Assert
        expect(Object.fromEntries(result)).toMatchInlineSnapshot(`
          {
            "number-line": "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not
          // edit.
          //
          // Widget type: \`number-line\`
          // Options type: \`NumberLineOptions\`

          /** A point on a line. */
          export type Tick = number;

          export type NumberLineOptions = {
              ticks: Tick[];
          };
          ",
            "radio": "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not
          // edit.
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
        const result = generateWidgetReferences(parse(schema));

        // Assert
        expect(result.get("explanation")).toBe(
            [
                "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not",
                "// edit.",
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

    it("emits no import when the options reach no core type", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "}",
            'type RadioWidget = WidgetOptions<"radio", RadioOptions>;',
            "type RadioOptions = {choices: string[]};",
            "type PerseusRenderer = {content: string};",
        ].join("\n");

        // Act
        const result = generateWidgetReferences(parse(schema));

        // Assert
        expect(result.get("radio")).not.toContain("import");
    });

    it("emits a reference for every widget in the real schema", () => {
        // Arrange
        const sourceFile = realSchema();
        const widgetTypes = readWidgetTypes(
            sourceFile,
            indexDeclarations(sourceFile),
        ).map((widget) => widget.type);

        // Act
        const result = generateWidgetReferences(sourceFile);

        // Assert
        expect([...result.keys()]).toEqual(widgetTypes);
    });

    it("emits references that each type-check beside the core reference, from the real schema", () => {
        // Arrange
        const sourceFile = realSchema();
        const files: Record<string, string> = {
            "/schema/index.ts": generateCoreReference(sourceFile),
        };
        for (const [type, source] of generateWidgetReferences(sourceFile)) {
            files[`/schema/${type}/index.ts`] = source;
        }

        // Act
        const errors = typeErrors(files);

        // Assert
        expect(errors).toEqual([]);
    });
});
