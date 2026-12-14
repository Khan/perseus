import ts from "typescript";

import {indexDeclarations} from "./declaration-index";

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
        ['import type {KeypadKey} from "./keypad";'],
        ['import {KeypadKeys} from "./keypad";'],
        ['import keypad from "./keypad";'],
        ['export {KeypadKey} from "./keypad";'],
        ['export * from "./keypad";'],
        ['type B = import("./keypad").KeypadKey;'],
        ['type B = {key: typeof import("./keypad")};'],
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

    it("leaves out statements that aren't declarations", () => {
        // Arrange
        const sourceFile = parse(`
            export function f() {}
            enum E {A}
            type T = string;
        `);

        // Act
        const index = indexDeclarations(sourceFile);

        // Assert
        expect([...index.keys()]).toEqual(["T"]);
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
