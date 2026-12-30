import fs from "node:fs";

import ts from "typescript";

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

    it("preserves generic options and follows their type arguments", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {radio: RadioWidget;}",
            'type RadioWidget = WidgetOptions<"radio", Options<',
            "    Choice, string",
            ">>;",
            "type Options<T, U> = {choices: T[]; label: U};",
            "type Choice = {id: ChoiceId};",
            "type ChoiceId = string;",
        ].join("\n");

        // Act
        const result = generateWidgetReferences(parse(schema));

        // Assert
        const radio = result.get("radio");
        expect(radio).toContain("// Options type: `Options<Choice, string>`");
        expect(radio).toContain(
            "type Options<T, U> = {choices: T[]; label: U};",
        );
        expect(radio).toContain("type Choice = {id: ChoiceId};");
        expect(radio).toContain("type ChoiceId = string;");
    });

    it("leaves out a widget whose options reach PerseusRenderer", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "    explanation: ExplanationWidget;",
            "}",
            'type RadioWidget = WidgetOptions<"radio", RadioOptions>;',
            "type ExplanationWidget =",
            '    WidgetOptions<"explanation", ExplanationOptions>;',
            "type RadioOptions = {choices: string[]};",
            "type ExplanationOptions = {explanation: PerseusRenderer};",
            "type PerseusRenderer = {content: string};",
        ].join("\n");

        // Act
        const result = generateWidgetReferences(parse(schema));

        // Assert
        expect([...result.keys()]).toEqual(["radio"]);
    });

    it("emits a reference for every widget in the real schema except those with a nested renderer", () => {
        // Arrange
        const sourceFile = realSchema();
        const widgetTypes = readWidgetTypes(
            sourceFile,
            indexDeclarations(sourceFile),
        ).map((widget) => widget.type);

        // Act
        const result = generateWidgetReferences(sourceFile);

        // Assert
        expect(widgetTypes.filter((type) => !result.has(type))).toEqual([
            "explanation",
            "fill-in-the-blank",
            "graded-group-set",
            "graded-group",
            "group",
            "orderer",
        ]);
    });

    it("emits references that each type-check on their own, from the real schema", () => {
        // Arrange
        const references = generateWidgetReferences(realSchema());
        const files = Object.fromEntries(
            [...references].map(([type, source]) => [`${type}.ts`, source]),
        );

        // Act
        const errors = typeErrors(files);

        // Assert
        expect(errors).toEqual([]);
    });
});
