import fs from "node:fs";

import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {DATA_SCHEMA_PATH} from "./data-schema-path";

/**
 * Generates the core reference from schema source text, as if it were
 * `data-schema.ts`.
 */
function coreReference(text: string): string {
    const sourceFile = ts.createSourceFile(
        "schema.ts",
        text,
        ts.ScriptTarget.Latest,
    );
    return generateCoreReference(sourceFile);
}

/**
 * Type-checks the source on its own, with no other project files, and returns
 * the messages of its type errors. An empty array means it type-checks.
 */
function typeErrors(source: string): string[] {
    const options: ts.CompilerOptions = {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: ts.ScriptTarget.ESNext,
        types: [],
    };
    const host = ts.createCompilerHost(options);
    const getSourceFile = host.getSourceFile.bind(host);
    host.getSourceFile = (fileName, languageVersion, onError) =>
        fileName === "index.ts"
            ? ts.createSourceFile(fileName, source, languageVersion)
            : getSourceFile(fileName, languageVersion, onError);
    host.fileExists = (fileName) =>
        fileName === "index.ts" || ts.sys.fileExists(fileName);

    const program = ts.createProgram(["index.ts"], options, host);
    return ts
        .getPreEmitDiagnostics(program)
        .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
}

/**
 * A small stand-in for `data-schema.ts`: the core types, a widget, the real
 * `PerseusWidgetsMap` that reaches every widget, and a `const` that a type
 * refers to with `typeof`.
 */
const SCHEMA = [
    "export type MakeWidgetMap<T> = {[K in keyof T]: T[K]};",
    "",
    "export interface PerseusWidgetTypes {",
    "    radio: RadioWidget;",
    "}",
    "",
    "/** Built from every widget. */",
    "export type PerseusWidgetsMap = MakeWidgetMap<PerseusWidgetTypes>;",
    "",
    'export type RadioWidget = WidgetOptions<"radio", {choices: string[]}>;',
    "",
    "export type PerseusRenderer = {",
    "    /** The Markdown. */",
    "    content: string;",
    "    widgets: PerseusWidgetsMap;",
    "};",
    "",
    "export type Hint = PerseusRenderer & {replace?: boolean};",
    "",
    "export type PerseusItem = {",
    "    question: PerseusRenderer;",
    "    hints: Hint[];",
    "    // TODO: Remove the `| undefined` once the parser never returns it.",
    "    answerArea?: PerseusAnswerArea;",
    "};",
    "",
    "export type PerseusArticle = PerseusRenderer | PerseusRenderer[];",
    "",
    'export const ItemExtras = ["calculator"] as const;',
    "",
    "export type PerseusAnswerArea = Record<(typeof ItemExtras)[number], boolean>;",
    "",
    "/** The shape shared by all widgets. */",
    "export type WidgetOptions<Type extends string, Options> = {",
    "    type: Type;",
    "    options: Options;",
    "};",
].join("\n");

describe("generateCoreReference", () => {
    it("emits the core types and what they reach in schema order", () => {
        // Arrange, Act
        const result = coreReference(SCHEMA);

        // Assert
        expect(result).toMatchInlineSnapshot(`
          "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not
          // edit.

          /**
           * A map of widget IDs to widget options. Each ID is a widget type and a
           * number, such as \`radio 1\`, and appears exactly once in the renderer's
           * \`content\` string as \`[[☃ radio 1]]\`. The shape of \`options\` depends on
           * \`type\`; see the reference for that widget.
           */
          export type PerseusWidgetsMap = {
              [widgetId: string]: WidgetOptions<string, Record<string, any>>;
          };

          export type PerseusRenderer = {
              /** The Markdown. */
              content: string;
              widgets: PerseusWidgetsMap;
          };

          export type Hint = PerseusRenderer & {replace?: boolean};

          export type PerseusItem = {
              question: PerseusRenderer;
              hints: Hint[];
              answerArea?: PerseusAnswerArea;
          };

          export type PerseusArticle = PerseusRenderer | PerseusRenderer[];

          export const ItemExtras = ["calculator"] as const;

          export type PerseusAnswerArea = Record<(typeof ItemExtras)[number], boolean>;

          /** The shape shared by all widgets. */
          export type WidgetOptions<Type extends string, Options> = {
              type: Type;
              options: Options;
          };
          "
        `);
    });

    it("emits no // comments from the real schema", () => {
        // Arrange
        const dataSchemaPath = path.join(
            ancesdir(import.meta.dirname, "pnpm-workspace.yaml"),
            "packages/perseus-core/src/data-schema.ts",
        );
        const headerLines = 2;

        // Act
        const lines = coreReference(fs.readFileSync(dataSchemaPath, "utf8"))
            .split("\n")
            .slice(headerLines);

        // Assert
        expect(lines.filter((line) => line.trim().startsWith("//"))).toEqual(
            [],
        );
    });

    it("emits declarations that type-check on their own, from the real schema", () => {
        // Arrange, Act
        const errors = typeErrors(
            coreReference(fs.readFileSync(DATA_SCHEMA_PATH, "utf8")),
        );

        // Assert
        expect(errors).toEqual([]);
    });

    it("declares the core types and the widget map, from the real schema", () => {
        // Arrange, Act
        const result = coreReference(fs.readFileSync(DATA_SCHEMA_PATH, "utf8"));
        const declared = [
            ...result.matchAll(/^export (?:type|interface|const) (\w+)/gm),
        ].map((match) => match[1]);

        // Assert
        expect(declared).toEqual(
            expect.arrayContaining([
                "PerseusItem",
                "PerseusArticle",
                "PerseusRenderer",
                "PerseusWidgetsMap",
                "WidgetOptions",
            ]),
        );
    });
});
