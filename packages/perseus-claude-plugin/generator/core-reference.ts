import {collectReach} from "./reach";

import type {DeclarationIndex} from "./declaration-index";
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

    // We cut the walk at `PerseusWidgetsMap` (see below), and the real
    // `PerseusWidgetsMap` is the only route to `WidgetOptions`, so the walk
    // never reaches it. We emit our own `PerseusWidgetsMap`, defined to make
    // that cut, and it uses `WidgetOptions`, but the walk never reads that
    // type either. So we restart the walk here, from the real `WidgetOptions`.
    // Remove this entry if our `PerseusWidgetsMap` stops using `WidgetOptions`.
    "WidgetOptions",
];

/**
 * The core reference declares `PerseusWidgetsMap` itself instead of slicing
 * it from the schema. The real one is built from `PerseusWidgetTypes`, which
 * refers to every widget's options, so reaching it would pull every widget
 * into the core reference. Slicing copies a declaration whole, so there's no
 * way to keep the declaration and cut what it refers to.
 *
 * The JSDoc below is written for agents. The real one is addressed to code
 * that consumes the type, and links to `PerseusWidgetTypes`, which this
 * reference doesn't contain.
 */
const WIDGETS_MAP = "PerseusWidgetsMap";

const WIDGETS_MAP_DECLARATION = `/**
 * A map of widget IDs to widget options. Each ID is a widget type and a
 * number, such as \`radio 1\`, and appears exactly once in the renderer's
 * \`content\` string as \`[[☃ radio 1]]\`. The shape of \`options\` depends on
 * \`type\`; see the reference for that widget.
 */
export type ${WIDGETS_MAP} = {
    [widgetId: string]: WidgetOptions<string, Record<string, any>>;
};`;

const HEADER =
    "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not\n" +
    "// edit.\n";

/**
 * Returns the source of the core reference: the declarations that the item,
 * article and renderer reach, in the order they appear in the schema.
 */
export function generateCoreReference(
    sourceFile: ts.SourceFile,
    index: DeclarationIndex,
): string {
    const names = collectReach(
        sourceFile,
        index,
        CORE_ROOTS,
        new Set([WIDGETS_MAP]),
    );

    // The index lists a `const` statement once per name it declares, so emit
    // each statement once.
    const statements = new Set(names.map((name) => index.get(name)!));
    const declarations = [...statements].map((statement) =>
        statement === index.get(WIDGETS_MAP)
            ? WIDGETS_MAP_DECLARATION
            : sourceText(sourceFile, statement),
    );

    return HEADER + "\n" + declarations.join("\n\n") + "\n";
}

/**
 * A statement's source, with the JSDoc comment above it.
 */
function sourceText(sourceFile: ts.SourceFile, statement: ts.Node): string {
    return sourceFile.text.slice(
        statement.getStart(sourceFile, true),
        statement.end,
    );
}
