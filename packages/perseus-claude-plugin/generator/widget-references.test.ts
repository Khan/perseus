import fs from "node:fs";

import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {DATA_SCHEMA_PATH} from "./schema-paths";
import {typeErrors} from "./testing/type-errors";
import {readUserInputSources, readWidgetUserInputs} from "./user-input-types";
import {generateWidgetReferences} from "./widget-references";
import {readWidgetRegistration} from "./widget-registrations";

import type {WidgetRegistration} from "./widget-registrations";

function parse(text: string): ts.SourceFile {
    return ts.createSourceFile("schema.ts", text, ts.ScriptTarget.Latest);
}

/**
 * The registration of every widget in the tests that don't set their own.
 */
function blockRegistration(): WidgetRegistration {
    return {
        version: {major: 0, minor: 0},
        supportedAlignments: ["block"],
        defaultAlignment: "block",
    };
}

/**
 * The lines that a reference holds for `blockRegistration()`.
 */
const BLOCK_REGISTRATION_LINES = [
    "/**",
    " * The current version of this widget's options. Write it as the widget's",
    " * `version`.",
    " */",
    "export const version: Version = {major: 0, minor: 0};",
    "",
    "/**",
    " * The alignments this widget supports. When a widget sets `alignment`, it",
    " * must be one of these.",
    " */",
    "export const supportedAlignments: ReadonlyArray<Alignment> = [",
    '    "block",',
    "];",
    "",
    "/**",
    " * The alignment this widget gets when it doesn't set `alignment`.",
    " */",
    'export const defaultAlignment: Alignment = "block";',
    "",
];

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
        const result = generateWidgetReferences(
            parse(schema),
            new Map(),
            blockRegistration,
        );

        // Assert
        expect(Object.fromEntries(result)).toMatchInlineSnapshot(`
          {
            "number-line": "// Generated from data-schema.ts and validation.types.ts in
          // @khanacademy/perseus-core. Do not edit.
          //
          // Widget type: \`number-line\`
          // Options type: \`NumberLineOptions\`

          import type {Alignment, Version} from "../index";

          /**
           * The current version of this widget's options. Write it as the widget's
           * \`version\`.
           */
          export const version: Version = {major: 0, minor: 0};

          /**
           * The alignments this widget supports. When a widget sets \`alignment\`, it
           * must be one of these.
           */
          export const supportedAlignments: ReadonlyArray<Alignment> = [
              "block",
          ];

          /**
           * The alignment this widget gets when it doesn't set \`alignment\`.
           */
          export const defaultAlignment: Alignment = "block";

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

          import type {Alignment, Version} from "../index";

          /**
           * The current version of this widget's options. Write it as the widget's
           * \`version\`.
           */
          export const version: Version = {major: 0, minor: 0};

          /**
           * The alignments this widget supports. When a widget sets \`alignment\`, it
           * must be one of these.
           */
          export const supportedAlignments: ReadonlyArray<Alignment> = [
              "block",
          ];

          /**
           * The alignment this widget gets when it doesn't set \`alignment\`.
           */
          export const defaultAlignment: Alignment = "block";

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
        const result = generateWidgetReferences(
            parse(schema),
            new Map(),
            blockRegistration,
        );

        // Assert
        expect(result.get("explanation")).toBe(
            [
                "// Generated from data-schema.ts and validation.types.ts in",
                "// @khanacademy/perseus-core. Do not edit.",
                "//",
                "// Widget type: `explanation`",
                "// Options type: `ExplanationOptions`",
                "",
                'import type {Alignment, PerseusRenderer, PerseusWidgetsMap, Version} from "../index";',
                "",
                ...BLOCK_REGISTRATION_LINES,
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
        const result = generateWidgetReferences(
            parse(schema),
            userInputs,
            blockRegistration,
        );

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
                'import type {Alignment, UserInputMap, Version} from "../index";',
                "",
                ...BLOCK_REGISTRATION_LINES,
                "type Choice = string;",
                "",
                "type DropdownOptions = {choices: string[]};",
                "",
                "type DropdownUserInput = {value: Choice};",
                "",
            ].join("\n"),
        );
    });

    it("declares the widget's version and alignments before its types", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    image: ImageWidget;",
            "}",
            'type ImageWidget = WidgetOptions<"image", ImageOptions>;',
            "type ImageOptions = {url: string};",
        ].join("\n");
        const readRegistration = (): WidgetRegistration => ({
            version: {major: 3, minor: 1},
            supportedAlignments: ["wrap-left", "block"],
            defaultAlignment: "wrap-left",
        });

        // Act
        const result = generateWidgetReferences(
            parse(schema),
            new Map(),
            readRegistration,
        );

        // Assert
        expect(result.get("image")).toBe(
            [
                "// Generated from data-schema.ts and validation.types.ts in",
                "// @khanacademy/perseus-core. Do not edit.",
                "//",
                "// Widget type: `image`",
                "// Options type: `ImageOptions`",
                "",
                'import type {Alignment, Version} from "../index";',
                "",
                "/**",
                " * The current version of this widget's options. Write it as the widget's",
                " * `version`.",
                " */",
                "export const version: Version = {major: 3, minor: 1};",
                "",
                "/**",
                " * The alignments this widget supports. When a widget sets `alignment`, it",
                " * must be one of these.",
                " */",
                "export const supportedAlignments: ReadonlyArray<Alignment> = [",
                '    "wrap-left",',
                '    "block",',
                "];",
                "",
                "/**",
                " * The alignment this widget gets when it doesn't set `alignment`.",
                " */",
                'export const defaultAlignment: Alignment = "wrap-left";',
                "",
                "type ImageOptions = {url: string};",
                "",
            ].join("\n"),
        );
    });

    it("reads each widget's registration by its widget type", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "    video: VideoWidget;",
            "}",
            'type RadioWidget = WidgetOptions<"radio", RadioOptions>;',
            'type VideoWidget = WidgetOptions<"video", VideoOptions>;',
            "type RadioOptions = {};",
            "type VideoOptions = {};",
        ].join("\n");
        const readRegistration = (widgetType: string): WidgetRegistration => ({
            ...blockRegistration(),
            version: {major: widgetType === "radio" ? 3 : 7, minor: 0},
        });

        // Act
        const result = generateWidgetReferences(
            parse(schema),
            new Map(),
            readRegistration,
        );

        // Assert
        expect(result.get("radio")).toContain(
            "export const version: Version = {major: 3, minor: 0};",
        );
        expect(result.get("video")).toContain(
            "export const version: Version = {major: 7, minor: 0};",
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
            generateWidgetReferences(
                parse(schema),
                userInputs,
                blockRegistration,
            );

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
            readWidgetRegistration,
        )) {
            files[`/schema/${type}/index.ts`] = source;
        }

        // Act
        const errors = typeErrors(files);

        // Assert
        expect(errors).toEqual([]);
    });
});
