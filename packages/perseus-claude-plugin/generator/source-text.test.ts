import ts from "typescript";

import {sourceTextWithoutComments} from "./source-text";

function textOf(source: string): string {
    const sourceFile = ts.createSourceFile(
        "schema.ts",
        source,
        ts.ScriptTarget.Latest,
    );
    return sourceTextWithoutComments(sourceFile, sourceFile.statements[0]);
}

describe("sourceTextWithoutComments", () => {
    it("removes a // comment on its own line, with the line", () => {
        // Arrange
        const source = [
            "type A = {",
            "    // The first field.",
            "    a: string;",
            "    b: number;",
            "};",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(
            ["type A = {", "    a: string;", "    b: number;", "};"].join("\n"),
        );
    });

    it("removes a // comment after code, with the spaces before it", () => {
        // Arrange
        const source = ["type A = {", "    a: string; // the name", "};"].join(
            "\n",
        );

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(["type A = {", "    a: string;", "};"].join("\n"));
    });

    it("removes a // comment before a closing brace", () => {
        // Arrange
        const source = [
            "type A = {",
            "    a: string;",
            "    // b: number;",
            "};",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(["type A = {", "    a: string;", "};"].join("\n"));
    });

    it("removes a block comment that isn't JSDoc", () => {
        // Arrange
        const source = [
            "type A = {",
            "    /* old */",
            "    a: string;",
            "};",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(["type A = {", "    a: string;", "};"].join("\n"));
    });

    it("keeps JSDoc on the declaration and on its members", () => {
        // Arrange
        const source = [
            "/** The shape. */",
            "type A = {",
            "    /** The name. */",
            "    a: string;",
            "};",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(source);
    });

    it("keeps a deprecated field with its JSDoc and drops the // comment after it", () => {
        // Arrange
        const source = [
            "type A = {",
            "    /**",
            "     * Old.",
            "     * @deprecated",
            "     */",
            "    old?: string; // remove after the migration",
            "};",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(
            [
                "type A = {",
                "    /**",
                "     * Old.",
                "     * @deprecated",
                "     */",
                "    old?: string;",
                "};",
            ].join("\n"),
        );
    });

    it("keeps only the last JSDoc comment above the declaration", () => {
        // Arrange
        const source = [
            "/** About the file. */",
            "",
            "/** The shape. */",
            "type A = string;",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(
            ["/** The shape. */", "type A = string;"].join("\n"),
        );
    });

    it("keeps // inside a string", () => {
        // Arrange
        const source = 'const url = "https://example.com";';

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(source);
    });

    it("leaves out comments above the declaration, other than its JSDoc", () => {
        // Arrange
        const source = [
            "// prettier-ignore",
            "/** The shape. */",
            "type A = string;",
        ].join("\n");

        // Act
        const result = textOf(source);

        // Assert
        expect(result).toBe(
            ["/** The shape. */", "type A = string;"].join("\n"),
        );
    });
});
