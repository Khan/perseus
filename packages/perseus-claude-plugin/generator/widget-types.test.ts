import ts from "typescript";

import {indexDeclarations} from "./declaration-index";
import {readWidgetTypes} from "./widget-types";

/**
 * Reads the widget types from schema source text, as if it were
 * `data-schema.ts`.
 */
function widgetTypes(text: string) {
    const sourceFile = ts.createSourceFile(
        "schema.ts",
        text,
        ts.ScriptTarget.Latest,
    );
    return readWidgetTypes(sourceFile, indexDeclarations(sourceFile)).map(
        ({type, optionsType}) => ({
            type,
            optionsType: optionsType.getText(sourceFile),
        }),
    );
}

describe("readWidgetTypes", () => {
    it("returns each widget type with its options type in order", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            '    "number-line": NumberLineWidget;',
            "}",
            'type RadioWidget = WidgetOptions<"radio", Options<Choice>>;',
            "type NumberLineWidget =",
            "    WidgetOptions<'number-line', NumberLineOptions>;",
        ].join("\n");

        // Act
        const result = widgetTypes(schema);

        // Assert
        expect(result).toEqual([
            {type: "radio", optionsType: "Options<Choice>"},
            {type: "number-line", optionsType: "NumberLineOptions"},
        ]);
    });

    it("throws when PerseusWidgetTypes isn't an interface", () => {
        // Arrange
        const schema = "type PerseusWidgetTypes = {radio: RadioWidget};";

        // Act
        const underTest = () => widgetTypes(schema);

        // Assert
        expect(underTest).toThrow(
            new Error(
                'schema.ts: "PerseusWidgetTypes" isn\'t declared as an ' +
                    "interface",
            ),
        );
    });

    it("throws on a member that isn't a property naming an alias", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: {type: string};",
            "}",
        ].join("\n");

        // Act
        const underTest = () => widgetTypes(schema);

        // Assert
        expect(underTest).toThrow(
            new Error(
                "schema.ts:2: a widget entry must look like " +
                    "`radio: RadioWidget`",
            ),
        );
    });

    it("throws when the alias isn't declared as WidgetOptions", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "}",
            "type RadioWidget = {type: string};",
        ].join("\n");

        // Act
        const underTest = () => widgetTypes(schema);

        // Assert
        expect(underTest).toThrow(
            new Error(
                'schema.ts:2: "RadioWidget" must be declared as ' +
                    'WidgetOptions<"radio", SomeOptionsType>',
            ),
        );
    });

    it("throws when the alias names a different widget type than its key", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "}",
            'type RadioWidget = WidgetOptions<"dropdown", RadioOptions>;',
        ].join("\n");

        // Act
        const underTest = () => widgetTypes(schema);

        // Assert
        expect(underTest).toThrow(
            new Error(
                'schema.ts:2: "RadioWidget" must be declared as ' +
                    'WidgetOptions<"radio", SomeOptionsType>',
            ),
        );
    });

    it("throws when the options type is written inline", () => {
        // Arrange
        const schema = [
            "interface PerseusWidgetTypes {",
            "    radio: RadioWidget;",
            "}",
            'type RadioWidget = WidgetOptions<"radio", {choices: string[]}>;',
        ].join("\n");

        // Act
        const underTest = () => widgetTypes(schema);

        // Assert
        expect(underTest).toThrow(
            new Error(
                'schema.ts:2: "RadioWidget" must be declared as ' +
                    'WidgetOptions<"radio", SomeOptionsType>',
            ),
        );
    });
});
