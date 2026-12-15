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

    // Listed only because `WIDGETS_MAP_DECLARATION` below uses it. The walk
    // stops at the real `PerseusWidgetsMap` and never reads our replacement's
    // text, so nothing else reaches `WidgetOptions`. It is a plain wrapper, so
    // it brings in only `Alignment` and `Version`. Remove it from this list if
    // the replacement stops mentioning `WidgetOptions`.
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
