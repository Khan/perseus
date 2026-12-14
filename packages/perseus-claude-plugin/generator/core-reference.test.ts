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
        expect(result).toMatchSnapshot();
    });

    it("leaves out the widgets map's real definition and every widget type", () => {
        // Arrange, Act
        const result = coreReference(SCHEMA);

        // Assert
        expect(result).not.toContain("MakeWidgetMap");
        expect(result).not.toContain("PerseusWidgetTypes");
        expect(result).not.toContain("RadioWidget");
    });

    it("keeps the JSDoc above each declaration", () => {
        // Arrange, Act
        const result = coreReference(SCHEMA);

        // Assert
        expect(result).toContain("/** The shape shared by all widgets. */");
    });

    it("emits a const that several names share once", () => {
        // Arrange
        const schema = SCHEMA.replace(
            'export const ItemExtras = ["calculator"] as const;',
            'export const ItemExtras = ["calculator"] as const, Other = 1;',
        );

        // Act
        const result = coreReference(schema);

        // Assert
        expect(result.match(/export const ItemExtras/g)).toHaveLength(1);
    });

    it("throws when a root isn't in the schema", () => {
        // Arrange
        const schema = SCHEMA.replace("export type Hint =", "type NotHint =");

        // Act
        const underTest = () => coreReference(schema);

        // Assert
        expect(underTest).toThrow('unresolved name "Hint"');
    });
});
