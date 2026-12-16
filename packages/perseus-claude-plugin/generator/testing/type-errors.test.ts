import {typeErrors} from "./type-errors";

describe("typeErrors", () => {
    it("returns no errors for files that type-check", () => {
        // Arrange, Act
        const errors = typeErrors({"a.ts": "export const a: number = 1;"});

        // Assert
        expect(errors).toEqual([]);
    });

    it("returns a type error with the name of its file", () => {
        // Arrange, Act
        const errors = typeErrors({"a.ts": 'export const a: number = "one";'});

        // Assert
        expect(errors).toEqual([
            "a.ts: Type 'string' is not assignable to type 'number'.",
        ]);
    });

    it("resolves a relative import to another given file", () => {
        // Arrange, Act
        const errors = typeErrors({
            "/schema/index.ts": "export type Core = string;",
            "/schema/radio/index.ts": [
                'import type {Core} from "../index";',
                "export const a: Core = 1;",
            ].join("\n"),
        });

        // Assert
        expect(errors).toEqual([
            "/schema/radio/index.ts: Type 'number' is not assignable to " +
                "type 'string'.",
        ]);
    });

    it("doesn't let one file use a name another declares without importing it", () => {
        // Arrange, Act
        const errors = typeErrors({
            "a.ts": "export type Core = string;",
            "b.ts": 'export const b: Core = "one";',
        });

        // Assert
        expect(errors).toEqual(["b.ts: Cannot find name 'Core'."]);
    });
});
