import {indexDeclarations, statementsDeclaring} from "./declaration-index";
import {collectReach} from "./reach";
import {sourceTextWithoutComments} from "./source-text";

import type ts from "typescript";

/**
 * The types the core reference starts from. Everything else in it is reached
 * from these.
 */
const CORE_ROOTS = [
    // The data entry points.
    "PerseusItem",
    "PerseusArticle",
    "PerseusRenderer",

    // We stop the walk at `PerseusWidgetsMap` (see below), and the real
    // `PerseusWidgetsMap` is the only route to `WidgetOptions`, so the walk
    // never reaches it. We emit our own `PerseusWidgetsMap`, which uses
    // `WidgetOptions`, but the walk never reads that type either. So we
    // restart the walk here, from the real `WidgetOptions`. Remove this entry
    // if our `PerseusWidgetsMap` stops using `WidgetOptions`.
    "WidgetOptions",
];

/**
 * The comment that opens every generated reference file.
 */
export const GENERATED_HEADER =
    "// Generated from data-schema.ts and validation.types.ts in\n" +
    "// @khanacademy/perseus-core. Do not edit.\n";

/**
 * The name of the type that maps widget IDs to widgets.
 */
export const WIDGETS_MAP = "PerseusWidgetsMap";

/**
 * The core reference declares a custom version of `PerseusWidgetsMap` itself
 * instead of slicing it from the schema. The real one is built from
 * `PerseusWidgetTypes`, which refers to every widget's options, so including
 * it would pull every widget into the core reference. Slicing copies a
 * declaration whole, so there's no way to keep the declaration and cut what it
 * refers to.
 *
 * The JSDoc included here is specifically written for agents. The real one is
 * addressed to code that consumes the type, and links to `PerseusWidgetTypes`,
 * which this reference doesn't contain.
 */
const WIDGETS_MAP_DECLARATION = `/**
 * A map of widget IDs to widget options. Each ID is a widget type and a
 * number, such as \`radio 1\`, and appears exactly once in the renderer's
 * \`content\` string as \`[[☃ radio 1]]\`. The shape of \`options\` depends on
 * \`type\`; see the reference for that widget.
 */
export type ${WIDGETS_MAP} = {
    [widgetId: string]: WidgetOptions<string, Record<string, any>>;
};`;

/**
 * The names of the user input types that the core reference declares.
 */
export const CORE_USER_INPUT_TYPES: ReadonlyArray<string> = [
    "UserInput",
    "UserInputMap",
];

/**
 * The core reference declares the top-level user input types itself, for the
 * same reason as `PerseusWidgetsMap`: the real ones are built from the
 * registry of every widget's user input type. Each widget's reference holds
 * that widget's user input type.
 */
const USER_INPUT_DECLARATIONS = `/**
 * What the learner has entered into one widget. Its shape depends on the
 * widget's type; see the user input type in the reference for that widget.
 * A widget that takes no input has no user input.
 */
export type UserInput = unknown;

/**
 * A map of widget IDs, such as \`radio 1\`, to each widget's user input.
 */
export type UserInputMap = {
    [widgetId: string]: UserInput;
};`;

/**
 * Returns the source of the core reference: the declarations that the item,
 * article and renderer reach, in the order they appear in the schema, then
 * the top-level user input types.
 */
export function generateCoreReference(sourceFile: ts.SourceFile): string {
    const index = indexDeclarations(sourceFile);
    const names = collectReach(
        sourceFile,
        index,
        CORE_ROOTS,
        new Set([WIDGETS_MAP]),
    );

    const declarations = statementsDeclaring(index, names).map((statement) =>
        statement === index.get(WIDGETS_MAP)
            ? WIDGETS_MAP_DECLARATION
            : sourceTextWithoutComments(sourceFile, statement),
    );

    return (
        GENERATED_HEADER +
        "\n" +
        [...declarations, USER_INPUT_DECLARATIONS].join("\n\n") +
        "\n"
    );
}
