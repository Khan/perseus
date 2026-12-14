import {collectReach} from "./reach";

import type {DeclarationIndex} from "./declaration-index";
import type ts from "typescript";

/**
 * The types an agent needs to write any item, whatever its widgets.
 */
const CORE_ROOTS = [
    "PerseusItem",
    "PerseusArticle",
    "PerseusRenderer",
    "Hint",
    "PerseusAnswerArea",
    "WidgetOptions",
];

/**
 * `PerseusWidgetsMap` is built from every widget's options, which would pull
 * every widget into the core reference. The core reference declares it as the
 * generic shape instead, and each widget's reference describes its own
 * options.
 */
const WIDGETS_MAP = "PerseusWidgetsMap";

const WIDGETS_MAP_DECLARATION = `/**
 * A map of widget IDs to widget options, such as \`radio 1\` or
 * \`interactive-graph 2\`. Each ID is a widget type and a number, and has
 * exactly one \`[[☃ <widget-id>]]\` in the renderer's \`content\`. The shape of
 * \`options\` depends on \`type\`; see the reference for that widget.
 */
export type ${WIDGETS_MAP} = {
    [widgetId: string]: WidgetOptions<string, Record<string, any>>;
};`;

const HEADER =
    "// Generated from data-schema.ts in @khanacademy/perseus-core. Do not\n" +
    "// edit.\n";

/**
 * Returns the source of the core reference: the declarations that the item,
 * article, renderer, hint, answer area and widget options reach, in the order
 * they appear in the schema.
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

    // A `const` statement that declares several names is emitted once.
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
