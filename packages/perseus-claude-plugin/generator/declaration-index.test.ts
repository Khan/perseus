import ts from "typescript";

import {
    indexDeclarations,
    indexDeclarationsAndImports,
    statementsDeclaring,
} from "./declaration-index";

function parse(text: string): ts.SourceFile {
    return ts.createSourceFile("data-schema.ts", text, ts.ScriptTarget.Latest);
}

describe("indexDeclarations", () => {
    it("indexes type aliases, interfaces and consts by name", () => {
        // Arrange
        const sourceFile = parse(
            [
                "export type Coord = [x: number, y: number];",
                "type Internal = string;",
                "export interface Registry {radio: string}",
                'export const colors = ["red", "blue"] as const;',
            ].join("\n"),
        );

        // Act
        const index = indexDeclarations(sourceFile);

        // Assert
        expect([...index.keys()]).toEqual([
            "Coord",
            "Internal",
            "Registry",
            "colors",
        ]);
    });

    it("indexes every name in a const statement", () => {
        // Arrange
        const sourceFile = parse("export const a = 1, b = 2;");

        // Act
        const index = indexDeclarations(sourceFile);

        // Assert
        expect([...index.keys()]).toEqual(["a", "b"]);
        expect(index.get("a")?.getText(sourceFile)).toBe(
            "export const a = 1, b = 2;",
        );
        expect(index.get("b")).toBe(index.get("a"));
    });

    it.each([
        ['import {KeypadKeys} from "./keypad";'],
        ['import keypad = require("./keypad");'],
        ['export {KeypadKey} from "./keypad";'],
        ['type B = import("./keypad").KeypadKey;'],
    ])("throws on an import or re-export: %s", (statement) => {
        // Arrange
        const sourceFile = parse(`type A = string;\n${statement}`);

        // Act
        const underTest = () => indexDeclarations(sourceFile);

        // Assert
        expect(underTest).toThrow(
            "data-schema.ts:2: data-schema.ts must not import or re-export " +
                "anything",
        );
    });

    it("throws on a name declared twice", () => {
        // Arrange
        const sourceFile = parse("type A = string;\ninterface A {b: string}");

        // Act
        const underTest = () => indexDeclarations(sourceFile);

        // Assert
        expect(underTest).toThrow('data-schema.ts:2: "A" is already declared');
    });

    it.each([
        ["a function", "export function f() {}"],
        ["a let", "let x = 1;"],
    ])("throws on %s", (_, statement) => {
        // Arrange
        const sourceFile = parse(`type A = string;\n${statement}`);

        // Act
        const underTest = () => indexDeclarations(sourceFile);

        // Assert
        expect(underTest).toThrow(
            "data-schema.ts:2: data-schema.ts may only declare types, " +
                "interfaces and consts",
        );
    });

    it("throws on a destructuring declaration", () => {
        // Arrange
        const sourceFile = parse("export const {a} = {a: 1};");

        // Act
        const underTest = () => indexDeclarations(sourceFile);

        // Assert
        expect(underTest).toThrow(
            "data-schema.ts:1: destructuring declarations aren't supported",
        );
    });
});

describe("indexDeclarationsAndImports", () => {
    it("lists each imported name with the specifier it comes from", () => {
        // Arrange
        const sourceFile = parse(
            [
                'import type {A, B} from "./data-schema";',
                'import {C} from "./types";',
                "type D = A | B | C;",
            ].join("\n"),
        );

        // Act
        const result = indexDeclarationsAndImports(sourceFile);

        // Assert
        expect(result.imports).toEqual([
            {name: "A", specifier: "./data-schema"},
            {name: "B", specifier: "./data-schema"},
            {name: "C", specifier: "./types"},
        ]);
        expect([...result.declarations.keys()]).toEqual(["D"]);
    });

    it.each([
        ["a renamed import", 'import {A as B} from "./x";'],
        ["a default import", 'import A from "./x";'],
        ["a namespace import", 'import * as A from "./x";'],
        ["an import for side effects", 'import "./x";'],
    ])("throws on %s", (_, statement) => {
        // Arrange
        const sourceFile = parse(`type Z = string;\n${statement}`);

        // Act
        const underTest = () => indexDeclarationsAndImports(sourceFile);

        // Assert
        expect(underTest).toThrow(
            "data-schema.ts:2: an import must look like " +
                '`import {A, B} from "./x"`, with no renamed names',
        );
    });

    it.each([['export {A} from "./x";'], ['type B = import("./x").A;']])(
        "throws on a re-export or an inline import: %s",
        (statement) => {
            // Arrange
            const sourceFile = parse(`type Z = string;\n${statement}`);

            // Act
            const underTest = () => indexDeclarationsAndImports(sourceFile);

            // Assert
            expect(underTest).toThrow(
                "data-schema.ts:2: data-schema.ts must not re-export anything " +
                    "or import a type inline",
            );
        },
    );
});

describe("statementsDeclaring", () => {
    it("returns a const statement once for the names it declares", () => {
        // Arrange
        const sourceFile = parse(
            "type First = string;\nconst a = 1, b = 2;\ntype Last = string;",
        );
        const index = indexDeclarations(sourceFile);

        // Act
        const statements = statementsDeclaring(index, ["Last", "a", "b"]);

        // Assert
        expect(statements.map((s) => s.getText(sourceFile))).toEqual([
            "type Last = string;",
            "const a = 1, b = 2;",
        ]);
    });

    it("throws on a name that isn't in the index", () => {
        // Arrange
        const index = indexDeclarations(parse("type A = string;"));

        // Act
        const underTest = () => statementsDeclaring(index, ["A", "Missing"]);

        // Assert
        expect(underTest).toThrow(
            new Error('"Missing" isn\'t in the declaration index'),
        );
    });
});
