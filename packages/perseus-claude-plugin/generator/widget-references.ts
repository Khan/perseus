import {GENERATED_HEADER, WIDGETS_MAP} from "./core-reference";
import {indexDeclarations, statementsDeclaring} from "./declaration-index";
import {collectReach} from "./reach";
import {sourceTextWithoutComments} from "./source-text";
import {readWidgetTypes} from "./widget-types";

import type {WidgetUserInput} from "./user-input-types";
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
 * declarations that the widget's options type and user input type reach.
 * Those from the schema come first, in the order they appear there, then the
 * rest of what the user input type reaches.
 *
 * `userInputs` holds the user input of each widget that takes input, keyed by
 * widget type. Throws when it has a widget type that the schema doesn't.
 *
 * A reference imports the core types it reaches from the core reference,
 * which is `index.ts` in the folder above it.
 */
export function generateWidgetReferences(
    sourceFile: ts.SourceFile,
    userInputs: ReadonlyMap<string, WidgetUserInput>,
): Map<string, string> {
    const index = indexDeclarations(sourceFile);
    const references = new Map<string, string>();

    for (const widget of readWidgetTypes(sourceFile, index)) {
        const userInput = userInputs.get(widget.type);
        const reached = collectReach(
            sourceFile,
            index,
            [widget.optionsType, ...(userInput?.schemaNames ?? [])],
            CORE_TYPES,
        );
        const imported = [
            ...reached.filter((name) => CORE_TYPES.has(name)),
            ...(userInput?.coreNames ?? []),
        ];
        const declared = reached.filter((name) => !CORE_TYPES.has(name));
        const declarations = [
            ...statementsDeclaring(index, declared).map((statement) =>
                sourceTextWithoutComments(sourceFile, statement),
            ),
            ...(userInput?.declarations ?? []),
        ];
        const sections = [
            header(widget, userInput),
            ...(imported.length > 0 ? [coreImport(imported)] : []),
            declarations.join("\n\n") + "\n",
        ];
        references.set(widget.type, sections.join("\n"));
    }

    const unknownType = [...userInputs.keys()].find(
        (type) => !references.has(type),
    );
    if (unknownType != null) {
        throw new Error(
            `"${unknownType}" has a user input type but isn't a widget type ` +
                `in ${sourceFile.fileName}`,
        );
    }

    return references;
}

function coreImport(names: ReadonlyArray<string>): string {
    return `import type {${names.join(", ")}} from "../index";\n`;
}

function header(widget: WidgetType, userInput?: WidgetUserInput): string {
    return (
        GENERATED_HEADER +
        "//\n" +
        `// Widget type: \`${widget.type}\`\n` +
        `// Options type: \`${widget.optionsType}\`\n` +
        (userInput == null
            ? ""
            : `// User input type: \`${userInput.typeName}\`\n`)
    );
}
