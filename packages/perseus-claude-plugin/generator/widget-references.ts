import {GENERATED_HEADER, WIDGETS_MAP} from "./core-reference";
import {indexDeclarations, statementsDeclaring} from "./declaration-index";
import {collectReach} from "./reach";
import {sourceTextWithoutComments} from "./source-text";
import {readWidgetTypes} from "./widget-types";

import type {WidgetType} from "./widget-types";
import type ts from "typescript";

/**
 * The types a widget reference imports from the core reference and doesn't
 * declare. Each holds widgets of every type, so the walk stops at them.
 */
const CORE_TYPES: ReadonlySet<string> = new Set([
    "PerseusRenderer",
    WIDGETS_MAP,
]);

/**
 * Returns the source of each widget's reference, keyed by widget type: the
 * declarations that the widget's options type reaches, in the order they
 * appear in the schema.
 *
 * A reference imports the `CORE_TYPES` it reaches from the core reference,
 * which is `index.ts` in the folder above it.
 */
export function generateWidgetReferences(
    sourceFile: ts.SourceFile,
): Map<string, string> {
    const index = indexDeclarations(sourceFile);
    const references = new Map<string, string>();

    for (const widget of readWidgetTypes(sourceFile, index)) {
        const reached = collectReach(
            sourceFile,
            index,
            [widget.optionsType],
            CORE_TYPES,
        );
        const imported = reached.filter((name) => CORE_TYPES.has(name));
        const declared = reached.filter((name) => !CORE_TYPES.has(name));
        const declarations = statementsDeclaring(index, declared).map(
            (statement) => sourceTextWithoutComments(sourceFile, statement),
        );
        const sections = [
            header(widget),
            ...(imported.length > 0 ? [coreImport(imported)] : []),
            declarations.join("\n\n") + "\n",
        ];
        references.set(widget.type, sections.join("\n"));
    }

    return references;
}

function coreImport(names: ReadonlyArray<string>): string {
    return `import type {${names.join(", ")}} from "../index";\n`;
}

function header(widget: WidgetType): string {
    return (
        GENERATED_HEADER +
        "//\n" +
        `// Widget type: \`${widget.type}\`\n` +
        `// Options type: \`${widget.optionsType}\`\n`
    );
}
