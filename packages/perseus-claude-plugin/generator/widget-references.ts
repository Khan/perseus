import ts from "typescript";

import {GENERATED_HEADER} from "./core-reference";
import {indexDeclarations, statementsDeclaring} from "./declaration-index";
import {collectReach} from "./reach";
import {sourceTextWithoutComments} from "./source-text";
import {readWidgetTypes} from "./widget-types";

import type {WidgetType} from "./widget-types";

const printer = ts.createPrinter({removeComments: true});

const RENDERER = "PerseusRenderer";

/**
 * Returns the source of each widget's reference, keyed by widget type: the
 * declarations that the widget's options type reaches, in the order they
 * appear in the schema.
 *
 * A widget whose options reach `PerseusRenderer` has no entry.
 */
export function generateWidgetReferences(
    sourceFile: ts.SourceFile,
): Map<string, string> {
    const index = indexDeclarations(sourceFile);
    const references = new Map<string, string>();

    for (const widget of readWidgetTypes(sourceFile, index)) {
        const names = collectReach(sourceFile, index, [widget.optionsType]);
        // TODO(PER-4761): Emit these widgets too, with `PerseusRenderer` left
        // as a name that points to the core reference. Reaching it today
        // pulls in every widget.
        if (names.includes(RENDERER)) {
            continue;
        }
        const declarations = statementsDeclaring(index, names).map(
            (statement) => sourceTextWithoutComments(sourceFile, statement),
        );
        references.set(
            widget.type,
            header(sourceFile, widget) +
                "\n" +
                declarations.join("\n\n") +
                "\n",
        );
    }

    return references;
}

function header(sourceFile: ts.SourceFile, widget: WidgetType): string {
    // Keep multiline type arguments inside the header comment.
    const optionsType = printer
        .printNode(ts.EmitHint.Unspecified, widget.optionsType, sourceFile)
        .replace(/\r?\n/g, "\n// ");
    return (
        GENERATED_HEADER +
        "//\n" +
        `// Widget type: \`${widget.type}\`\n` +
        `// Options type: \`${optionsType}\`\n`
    );
}
