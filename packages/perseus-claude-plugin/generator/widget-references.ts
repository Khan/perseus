import {GENERATED_HEADER, WIDGETS_MAP} from "./core-reference";
import {indexDeclarations, statementsDeclaring} from "./declaration-index";
import {collectReach} from "./reach";
import {sourceTextWithoutComments} from "./source-text";
import {readWidgetTypes} from "./widget-types";

import type {WidgetUserInput} from "./user-input-types";
import type {WidgetRegistration} from "./widget-registrations";
import type {WidgetType} from "./widget-types";
import type ts from "typescript";

/**
 * The types of the consts that every widget reference declares.
 */
const CONST_TYPES = ["Alignment", "Version"];

/**
 * The types a widget reference imports from the core reference and doesn't
 * declare, so the walk stops at them. `PerseusRenderer` and
 * `PerseusWidgetsMap` hold widgets of every type.
 */
const CORE_TYPES: ReadonlySet<string> = new Set([
    "PerseusRenderer",
    WIDGETS_MAP,
    ...CONST_TYPES,
]);

/**
 * Returns the source of each widget's reference, keyed by widget type. A
 * reference holds consts for the widget's version and alignments, then the
 * declarations that the widget's options type and user input type reach.
 * Those from the schema come first, in the order they appear there, then the
 * rest of what the user input type reaches.
 *
 * `userInputs` holds the user input of each widget that takes input, keyed by
 * widget type. Throws when it has a widget type that the schema doesn't.
 * `readRegistration` returns a widget's version and alignments, given its
 * type.
 *
 * A reference imports the core types it uses from the core reference, which
 * is `index.ts` in the folder above it.
 */
export function generateWidgetReferences(
    sourceFile: ts.SourceFile,
    userInputs: ReadonlyMap<string, WidgetUserInput>,
    readRegistration: (widgetType: string) => WidgetRegistration,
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
        const imported = new Set([
            ...reached.filter((name) => CORE_TYPES.has(name)),
            ...(userInput?.coreNames ?? []),
            ...CONST_TYPES,
        ]);
        const declared = reached.filter((name) => !CORE_TYPES.has(name));
        const declarations = [
            ...statementsDeclaring(index, declared).map((statement) =>
                sourceTextWithoutComments(sourceFile, statement),
            ),
            ...(userInput?.declarations ?? []),
        ];
        const sections = [
            header(widget, userInput),
            coreImport([...imported].sort()),
            registrationConsts(readRegistration(widget.type)),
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

function registrationConsts(registration: WidgetRegistration): string {
    const {major, minor} = registration.version;
    const alignments = registration.supportedAlignments
        .map((alignment) => `    ${JSON.stringify(alignment)},\n`)
        .join("");
    const defaultAlignment = JSON.stringify(registration.defaultAlignment);
    return `/**
 * The current version of this widget's options. Write it as the widget's
 * \`version\`.
 */
export const version: Version = {major: ${major}, minor: ${minor}};

/**
 * The alignments this widget supports. When a widget sets \`alignment\`, it
 * must be one of these.
 */
export const supportedAlignments: ReadonlyArray<Alignment> = [
${alignments}];

/**
 * The alignment this widget gets when it doesn't set \`alignment\`.
 */
export const defaultAlignment: Alignment = ${defaultAlignment};
`;
}
