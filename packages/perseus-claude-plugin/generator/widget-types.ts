import ts from "typescript";

import {location} from "./source-location";

import type {DeclarationIndex} from "./declaration-index";

const WIDGET_TYPES = "PerseusWidgetTypes";
const WIDGET_OPTIONS = "WidgetOptions";

/**
 * A widget type, such as `radio`, and the name of the type of its options.
 */
export type WidgetType = {
    type: string;
    optionsType: string;
};

/**
 * Reads the widget types from the `PerseusWidgetTypes` interface, in the order
 * it lists them.
 *
 * Each member must be `<type>: <Alias>`, where the alias is declared as
 * `WidgetOptions<"<type>", <OptionsType>>` and `<OptionsType>` is a name.
 * Throws when the interface is missing or a member has another shape.
 */
export function readWidgetTypes(
    sourceFile: ts.SourceFile,
    index: DeclarationIndex,
): WidgetType[] {
    const widgetTypes = index.get(WIDGET_TYPES);
    if (widgetTypes == null || !ts.isInterfaceDeclaration(widgetTypes)) {
        throw new Error(
            `${sourceFile.fileName}: "${WIDGET_TYPES}" isn't declared as an ` +
                "interface",
        );
    }

    return widgetTypes.members.map((member) => {
        const alias = registryEntry(member);
        if (alias == null) {
            throw new Error(
                `${location(sourceFile, member)}: a widget entry must look ` +
                    "like `radio: RadioWidget`",
            );
        }
        const optionsType = optionsTypeOf(index.get(alias.name), alias.type);
        if (optionsType == null) {
            throw new Error(
                `${location(sourceFile, member)}: "${alias.name}" must be ` +
                    `declared as ${WIDGET_OPTIONS}<"${alias.type}", ` +
                    "SomeOptionsType>",
            );
        }
        return {type: alias.type, optionsType};
    });
}

/**
 * The key and type name of a `<type>: <Name>` member of a registry interface
 * that is keyed by widget type, or null when the member has another shape.
 */
export function registryEntry(
    member: ts.TypeElement,
): {type: string; name: string} | null {
    if (
        !ts.isPropertySignature(member) ||
        !(ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)) ||
        member.type == null ||
        !ts.isTypeReferenceNode(member.type) ||
        !ts.isIdentifier(member.type.typeName)
    ) {
        return null;
    }
    return {type: member.name.text, name: member.type.typeName.text};
}

/**
 * The name of the options type in a declaration of the form
 * `type Alias = WidgetOptions<"<widgetType>", <OptionsType>>`, or null when
 * the declaration has another shape or names another widget type.
 */
function optionsTypeOf(
    declaration: ts.Node | undefined,
    widgetType: string,
): string | null {
    if (
        declaration == null ||
        !ts.isTypeAliasDeclaration(declaration) ||
        !ts.isTypeReferenceNode(declaration.type) ||
        !ts.isIdentifier(declaration.type.typeName) ||
        declaration.type.typeName.text !== WIDGET_OPTIONS
    ) {
        return null;
    }
    const [type, options] = declaration.type.typeArguments ?? [];
    if (
        type == null ||
        !ts.isLiteralTypeNode(type) ||
        !ts.isStringLiteral(type.literal) ||
        type.literal.text !== widgetType ||
        options == null ||
        !ts.isTypeReferenceNode(options) ||
        !ts.isIdentifier(options.typeName)
    ) {
        return null;
    }
    return options.typeName.text;
}
