import ts from "typescript";

import {readWidgetUserInputs} from "./user-input-types";

function parse(fileName: string, lines: ReadonlyArray<string>): ts.SourceFile {
    return ts.createSourceFile(
        fileName,
        lines.join("\n"),
        ts.ScriptTarget.Latest,
    );
}

/**
 * Reads the user inputs from in-memory files, keyed by the specifier that
 * `validation.types.ts` imports each from. `./data-schema` is the data schema.
 */
function userInputs(
    validationTypes: ReadonlyArray<string>,
    imported: Record<string, ReadonlyArray<string>> = {},
) {
    const files = new Map(
        Object.entries({"./data-schema": [], ...imported}).map(
            ([specifier, lines]) => [
                specifier,
                parse(`${specifier.slice(2)}.ts`, lines),
            ],
        ),
    );
    return readWidgetUserInputs({
        dataSchema: files.get("./data-schema")!,
        validationTypes: parse("validation.types.ts", [
            ...validationTypes,
            "type UserInput = UserInputRegistry[keyof UserInputRegistry];",
            "type UserInputMap = {[id: string]: UserInput};",
        ]),
        resolveImport: (specifier) => files.get(specifier)!,
    });
}

describe("readWidgetUserInputs", () => {
    it("returns each widget's user input type with the declarations it reaches", () => {
        // Arrange
        const validationTypes = [
            "/** One marker. */",
            "type Marker = {label: string};",
            "type LabelImageUserInput = {",
            "    // TODO: Rename this.",
            "    markers: Marker[];",
            "};",
            "type DropdownUserInput = {value: number};",
            "interface UserInputRegistry {",
            '    "label-image": LabelImageUserInput;',
            "    dropdown: DropdownUserInput;",
            "}",
        ];

        // Act
        const result = userInputs(validationTypes);

        // Assert
        expect(Object.fromEntries(result)).toEqual({
            "label-image": {
                typeName: "LabelImageUserInput",
                schemaNames: [],
                coreNames: [],
                declarations: [
                    "/** One marker. */\ntype Marker = {label: string};",
                    "type LabelImageUserInput = {\n    markers: Marker[];\n};",
                ],
            },
            dropdown: {
                typeName: "DropdownUserInput",
                schemaNames: [],
                coreNames: [],
                declarations: ["type DropdownUserInput = {value: number};"],
            },
        });
    });

    it("names what it reaches in the data schema without its source", () => {
        // Arrange
        const validationTypes = [
            'import type {GraphType, Unused} from "./data-schema";',
            "type GraphUserInput = GraphType;",
            "interface UserInputRegistry {",
            "    graph: GraphUserInput;",
            "}",
        ];
        const dataSchema = [
            "type Coord = [number, number];",
            "type GraphType = {coords: Coord[]};",
            "type Unused = string;",
        ];

        // Act
        const result = userInputs(validationTypes, {
            "./data-schema": dataSchema,
        });

        // Assert
        expect(result.get("graph")).toEqual({
            typeName: "GraphUserInput",
            schemaNames: ["GraphType"],
            coreNames: [],
            declarations: ["type GraphUserInput = GraphType;"],
        });
    });

    it("includes the source of a declaration imported from another file, before the types that use it", () => {
        // Arrange
        const validationTypes = [
            'import type {Relationship} from "./types";',
            "type NumberLineUserInput = {rel: Relationship};",
            "interface UserInputRegistry {",
            '    "number-line": NumberLineUserInput;',
            "}",
        ];
        const types = [
            "export function unrelated() {}",
            'export type Relationship = "lt" | "gt";',
        ];

        // Act
        const result = userInputs(validationTypes, {"./types": types});

        // Assert
        expect(result.get("number-line")?.declarations).toEqual([
            'export type Relationship = "lt" | "gt";',
            "type NumberLineUserInput = {rel: Relationship};",
        ]);
    });

    it("names the core user input types it reaches without their source", () => {
        // Arrange
        const validationTypes = [
            "type GroupUserInput = UserInputMap;",
            "interface UserInputRegistry {",
            "    group: GroupUserInput;",
            "}",
        ];

        // Act
        const result = userInputs(validationTypes);

        // Assert
        expect(result.get("group")).toEqual({
            typeName: "GroupUserInput",
            schemaNames: [],
            coreNames: ["UserInputMap"],
            declarations: ["type GroupUserInput = UserInputMap;"],
        });
    });

    it("throws when a reached declaration from another file refers to other declarations", () => {
        // Arrange
        const validationTypes = [
            'import type {Relationship} from "./types";',
            "type NumberLineUserInput = {rel: Relationship};",
            "interface UserInputRegistry {",
            '    "number-line": NumberLineUserInput;',
            "}",
        ];
        const types = [
            'type Inequality = "lt" | "gt";',
            'export type Relationship = Inequality | "eq";',
        ];

        // Act
        const underTest = () => userInputs(validationTypes, {"./types": types});

        // Assert
        expect(underTest).toThrow(
            "types.ts:2: validation.types.ts imports this declaration, so " +
                "it must not refer to other declarations " +
                '(types.ts:2: unresolved name "Inequality".',
        );
    });

    it("throws when a user input type reaches an import that isn't a type, an interface or a const", () => {
        // Arrange
        const validationTypes = [
            'import type {Shape} from "./shapes";',
            "type ShapeUserInput = {shape: Shape};",
            "interface UserInputRegistry {",
            "    shape: ShapeUserInput;",
            "}",
        ];

        // Act
        const underTest = () =>
            userInputs(validationTypes, {"./shapes": ["class Shape {}"]});

        // Assert
        expect(underTest).toThrow(
            'validation.types.ts:2: unresolved name "Shape"',
        );
    });

    it("ignores an import it can't read when no user input type reaches it", () => {
        // Arrange
        const validationTypes = [
            'import type {Shape} from "./shapes";',
            "type Scorer = (shape: Shape) => void;",
            "type DropdownUserInput = {value: number};",
            "interface UserInputRegistry {",
            "    dropdown: DropdownUserInput;",
            "}",
        ];

        // Act
        const result = userInputs(validationTypes, {
            "./shapes": ["class Shape {}"],
        });

        // Assert
        expect([...result.keys()]).toEqual(["dropdown"]);
    });

    it("throws when an imported name isn't declared in the data schema", () => {
        // Arrange
        const validationTypes = [
            'import type {Missing} from "./data-schema";',
            "interface UserInputRegistry {}",
        ];

        // Act
        const underTest = () => userInputs(validationTypes);

        // Assert
        expect(underTest).toThrow(
            'validation.types.ts: "Missing" isn\'t declared in ' +
                "data-schema.ts",
        );
    });

    it("throws when the registry isn't declared", () => {
        // Arrange, Act
        const underTest = () => userInputs(["type A = string;"]);

        // Assert
        expect(underTest).toThrow(
            'validation.types.ts: "UserInputRegistry" isn\'t declared as an ' +
                "interface",
        );
    });

    it("throws on a registry member that doesn't name a type", () => {
        // Arrange
        const validationTypes = [
            "interface UserInputRegistry {",
            "    dropdown: {value: number};",
            "}",
        ];

        // Act
        const underTest = () => userInputs(validationTypes);

        // Assert
        expect(underTest).toThrow(
            "validation.types.ts:2: a user input entry must look like " +
                "`radio: PerseusRadioUserInput`",
        );
    });

    it("throws when a top-level user input type the core reference declares is missing", () => {
        // Arrange
        const sources = {
            dataSchema: parse("data-schema.ts", []),
            validationTypes: parse("validation.types.ts", [
                "interface UserInputRegistry {}",
                "type UserInput = string;",
            ]),
            resolveImport: () => parse("unused.ts", []),
        };

        // Act
        const underTest = () => readWidgetUserInputs(sources);

        // Assert
        expect(underTest).toThrow(
            'validation.types.ts: "UserInputMap" isn\'t declared. The core ' +
                "reference declares its own version of it",
        );
    });
});
