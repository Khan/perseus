import fs from "node:fs";
import path from "node:path";

import ancesdir from "ancesdir";
import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {indexDeclarations} from "./declaration-index";

function coreReference(text: string): string {
    const sourceFile = ts.createSourceFile(
        "schema.ts",
        text,
        ts.ScriptTarget.Latest,
    );
    return generateCoreReference(sourceFile, indexDeclarations(sourceFile));
}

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

const SCHEMA = `
export type MakeWidgetMap<T> = {[K in keyof T]: T[K]};

export interface PerseusWidgetTypes {
    radio: RadioWidget;
}

/** Built from every widget. */
export type PerseusWidgetsMap = MakeWidgetMap<PerseusWidgetTypes>;

export type RadioWidget = WidgetOptions<"radio", {choices: string[]}>;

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
`;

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

    it("emits a const that several reached names share once", () => {
        // Arrange
        const schema = `
            export type PerseusItem = {a: typeof A; b: typeof B};
            export type PerseusArticle = string;
            export type PerseusRenderer = string;
            export type Hint = string;
            export type PerseusAnswerArea = string;
            export type WidgetOptions = string;
            export const A = 1, B = 2;
        `;

        // Act
        const result = coreReference(schema);

        // Assert
        expect(result.match(/export const A/g)).toHaveLength(1);
    });

    it("throws when a core root isn't in the schema", () => {
        // Arrange
        const schema = SCHEMA.replace("export type PerseusItem =", "type X =");

        // Act
        const underTest = () => coreReference(schema);

        // Assert
        expect(underTest).toThrow(
            new Error('schema.ts: root "PerseusItem" isn\'t declared'),
        );
    });

    it("emits declarations that type-check on their own, from the real schema", () => {
        // Arrange
        const dataSchemaPath = path.join(
            ancesdir(import.meta.dirname, "pnpm-workspace.yaml"),
            "packages/perseus-core/src/data-schema.ts",
        );

        // Act
        const errors = typeErrors(
            coreReference(fs.readFileSync(dataSchemaPath, "utf8")),
        );

        // Assert
        expect(errors).toEqual([]);
    });
});
