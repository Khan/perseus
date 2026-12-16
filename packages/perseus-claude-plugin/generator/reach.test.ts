import ts from "typescript";

import {indexDeclarations} from "./declaration-index";
import {collectReach} from "./reach";

function reach(text: string, roots: ReadonlyArray<string>): string[] {
    const sourceFile = ts.createSourceFile(
        "schema.ts",
        text,
        ts.ScriptTarget.Latest,
    );
    return collectReach(sourceFile, indexDeclarations(sourceFile), roots);
}

describe("collectReach", () => {
    it("returns the root alone when it refers to nothing", () => {
        // Arrange, Act
        const result = reach("type A = string;\ntype B = number;", ["A"]);

        // Assert
        expect(result).toEqual(["A"]);
    });

    it("returns the reached names in source order, not discovery order", () => {
        // Arrange
        const schema = [
            "type C = string;",
            "type B = C;",
            "type A = {b: B; c: C};",
            "type Unrelated = number;",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["C", "B", "A"]);
    });

    it("follows names inside generics, unions, tuples and function types", () => {
        // Arrange
        const schema = [
            "type A = Array<B> | [C, D?] | ((x: E) => F);",
            "type B = string;",
            "type C = string;",
            "type D = string;",
            "type E = string;",
            "type F = string;",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["A", "B", "C", "D", "E", "F"]);
    });

    it("follows an extends clause", () => {
        // Arrange
        const schema =
            "interface Base {a: string}\ninterface A extends Base {}";

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["Base", "A"]);
    });

    it("follows the root of a qualified name", () => {
        // Arrange
        const schema = "type Colors = {red: string};\ntype A = Colors.red;";

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["Colors", "A"]);
    });

    it("follows a typeof query to a const", () => {
        // Arrange
        const schema = [
            'const colors = ["red", "blue"] as const;',
            "type Color = (typeof colors)[number];",
        ].join("\n");

        // Act
        const result = reach(schema, ["Color"]);

        // Assert
        expect(result).toEqual(["colors", "Color"]);
    });

    it("follows the names a const's initializer refers to", () => {
        // Arrange
        const schema = [
            "type Point = [number, number];",
            "const origin = [0, 0] as Point;",
            "type Origin = typeof origin;",
        ].join("\n");

        // Act
        const result = reach(schema, ["Origin"]);

        // Assert
        expect(result).toEqual(["Point", "origin", "Origin"]);
    });

    it("handles types that refer to themselves", () => {
        // Arrange
        const schema = "type Tree = {children: Tree[]};";

        // Act
        const result = reach(schema, ["Tree"]);

        // Assert
        expect(result).toEqual(["Tree"]);
    });

    it("doesn't look up type parameters", () => {
        // Arrange
        const schema = [
            "type Box<T> = {value: T};",
            "type Mapped<K extends string> = {[P in K]: P};",
            "type Unwrap<T> = T extends Box<infer U> ? U : never;",
        ].join("\n");

        // Act
        const result = reach(schema, ["Mapped", "Unwrap"]);

        // Assert
        expect(result).toEqual(["Box", "Mapped", "Unwrap"]);
    });

    it("doesn't look up built-in types", () => {
        // Arrange
        const schema = "type A = Array<Record<string, ReadonlyArray<number>>>;";

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["A"]);
    });

    it("doesn't follow names that appear only in comments", () => {
        // Arrange
        const schema = [
            "type Other = string;",
            "/** Like {@link Other}. */",
            "// Other",
            "type A = string;",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["A"]);
    });

    it("throws on a name that isn't declared, with its location", () => {
        // Arrange
        const schema = "type A = string;\ntype B = {a: A; m: Missing};";

        // Act
        const underTest = () => reach(schema, ["B"]);

        // Assert
        expect(underTest).toThrow('schema.ts:2: unresolved name "Missing"');
    });

    it("tells how to add a built-in type when a name doesn't resolve", () => {
        // Arrange
        const schema = "type A = {when: Date};";

        // Act
        const underTest = () => reach(schema, ["A"]);

        // Assert
        expect(underTest).toThrow(
            'schema.ts:1: unresolved name "Date". If it\'s a TypeScript ' +
                "built-in type, add it to BUILT_IN_TYPES in reach.ts",
        );
    });

    it("throws on a root that isn't declared", () => {
        // Arrange, Act
        const underTest = () => reach("type A = string;", ["Nope"]);

        // Assert
        expect(underTest).toThrow('schema.ts: unresolved name "Nope"');
    });

    it("ignores unresolved names in declarations it doesn't reach", () => {
        // Arrange
        const schema = "type A = string;\ntype B = Missing;";

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["A"]);
    });

    it("follows a name that a generic function's type parameter shadows elsewhere", () => {
        // Arrange
        const schema = [
            "type T = string;",
            "type A = {map: <T>(value: T) => T; other: T};",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["T", "A"]);
    });

    it("doesn't follow mapped and inferred type parameters", () => {
        // Arrange
        const schema = [
            'type Keys = {[K in "a" | "b"]: K};',
            "type Item<L> = L extends (infer U)[] ? U : never;",
            "type A = {keys: Keys; item: Item<string[]>};",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["Keys", "Item", "A"]);
    });

    it("throws on a const initializer that uses another const", () => {
        // Arrange
        const schema = [
            'const base = ["a"] as const;',
            "const items = [...base] as const;",
            "type A = (typeof items)[number];",
        ].join("\n");

        // Act
        const underTest = () => reach(schema, ["A"]);

        // Assert
        expect(underTest).toThrow(
            "schema.ts:2: unsupported expression in a const initializer",
        );
    });

    it("doesn't follow property names in a const initializer", () => {
        // Arrange
        const schema = [
            "type red = string;",
            "const colors = {red: 1};",
            "type A = typeof colors;",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["colors", "A"]);
    });

    it("throws on a const initializer that runs code", () => {
        // Arrange
        const schema = [
            'const base = ["a"] as const;',
            "const items = base.map((x) => x);",
            "type A = typeof items;",
        ].join("\n");

        // Act
        const underTest = () => reach(schema, ["A"]);

        // Assert
        expect(underTest).toThrow(
            "schema.ts:2: unsupported expression in a const initializer",
        );
    });

    it("prefers a declared type over a built-in type of the same name", () => {
        // Arrange
        const schema = [
            "type Other = string;",
            "type Record<K, V> = {key: Other};",
            "type A = Record<string, number>;",
        ].join("\n");

        // Act
        const result = reach(schema, ["A"]);

        // Assert
        expect(result).toEqual(["Other", "Record", "A"]);
    });
});
