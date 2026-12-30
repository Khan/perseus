import fs from "node:fs";
import path from "node:path";

import ts from "typescript";

import {CORE_USER_INPUT_TYPES} from "./core-reference";
import {
    indexDeclarations,
    indexDeclarationsAndImports,
    statementsDeclaring,
} from "./declaration-index";
import {collectReach} from "./reach";
import {DATA_SCHEMA_PATH, VALIDATION_TYPES_PATH} from "./schema-paths";
import {location} from "./source-location";
import {sourceTextWithoutComments} from "./source-text";
import {registryEntry} from "./widget-types";

import type {IndexedDeclaration} from "./declaration-index";

const USER_INPUT_REGISTRY = "UserInputRegistry";

/**
 * The files the user input types are read from.
 */
export type UserInputSources = {
    dataSchema: ts.SourceFile;
    validationTypes: ts.SourceFile;
    /**
     * Returns the file that an import specifier in `validationTypes` names.
     * For the specifier that names the data schema, it returns `dataSchema`
     * itself.
     */
    resolveImport: (specifier: string) => ts.SourceFile;
};

/**
 * A widget's user input type and what it reaches.
 */
export type WidgetUserInput = {
    /**
     * The name of the widget's user input type.
     */
    typeName: string;
    /**
     * The names it reaches that `data-schema.ts` declares. What those reach
     * in turn isn't included.
     */
    schemaNames: string[];
    /**
     * The names it reaches that the core reference declares.
     */
    coreNames: string[];
    /**
     * The source of every other declaration it reaches, in the order:
     * declarations imported from other files, then those in
     * `validation.types.ts`.
     */
    declarations: string[];
};

/**
 * Reads each widget's user input type from the `UserInputRegistry` interface
 * in `validation.types.ts`, keyed by widget type. A widget that takes no input
 * has no entry.
 *
 * A declaration that `validation.types.ts` imports from a file other than
 * the data schema is included when reached, but must not refer to any other
 * declaration: the file it comes from isn't read any further. Throws when a
 * user input type reaches one that does, or one that isn't a type, an
 * interface or a `const`.
 */
export function readWidgetUserInputs(
    sources: UserInputSources,
): Map<string, WidgetUserInput> {
    const {dataSchema, validationTypes, resolveImport} = sources;
    const schemaIndex = indexDeclarations(dataSchema);
    const {declarations: local, imports} =
        indexDeclarationsAndImports(validationTypes);

    for (const name of CORE_USER_INPUT_TYPES) {
        if (!local.has(name)) {
            throw new Error(
                `${validationTypes.fileName}: "${name}" isn't declared. The ` +
                    "core reference declares its own version of it",
            );
        }
    }

    // Imported names come first, so that a reference lists what a user input
    // type depends on before the type itself.
    const index = new Map<string, IndexedDeclaration>();
    const fromSchema = new Set<string>();
    const fileOfImported = new Map<IndexedDeclaration, ts.SourceFile>();
    for (const {name, specifier} of imports) {
        const file = resolveImport(specifier);
        if (file === dataSchema) {
            const declaration = schemaIndex.get(name);
            if (declaration == null) {
                throw new Error(
                    `${validationTypes.fileName}: "${name}" isn't declared ` +
                        `in ${dataSchema.fileName}`,
                );
            }
            index.set(name, declaration);
            fromSchema.add(name);
            continue;
        }
        // An import that isn't a type, an interface or a `const` is left out
        // of the index, so the walk fails only when a user input type reaches
        // it.
        const declaration = findDeclaration(file, name);
        if (declaration != null) {
            index.set(name, declaration);
            fileOfImported.set(declaration, file);
        }
    }
    const imported = new Set(index.keys());
    for (const [name, declaration] of local) {
        index.set(name, declaration);
    }

    // The walk stays inside `validation.types.ts`: an imported declaration
    // refers to names in its own file, which this index doesn't hold.
    const stopAt = new Set([...imported, ...CORE_USER_INPUT_TYPES]);

    const userInputs = new Map<string, WidgetUserInput>();
    for (const {type, name} of readRegistry(validationTypes, local)) {
        const reached = collectReach(validationTypes, index, [name], stopAt);
        const others = reached.filter(
            (reachedName) =>
                !fromSchema.has(reachedName) &&
                !CORE_USER_INPUT_TYPES.includes(reachedName),
        );
        userInputs.set(type, {
            typeName: name,
            schemaNames: reached.filter((reachedName) =>
                fromSchema.has(reachedName),
            ),
            coreNames: reached.filter((reachedName) =>
                CORE_USER_INPUT_TYPES.includes(reachedName),
            ),
            declarations: statementsDeclaring(index, others).map(
                (statement) => {
                    const file = fileOfImported.get(statement);
                    if (file == null) {
                        return sourceTextWithoutComments(
                            validationTypes,
                            statement,
                        );
                    }
                    checkStandsAlone(file, statement);
                    return sourceTextWithoutComments(file, statement);
                },
            ),
        });
    }
    return userInputs;
}

/**
 * Reads the user input sources from `@khanacademy/perseus-core` on disk.
 */
export function readUserInputSources(
    dataSchema: ts.SourceFile,
): UserInputSources {
    return {
        dataSchema,
        validationTypes: parseFile(VALIDATION_TYPES_PATH),
        resolveImport(specifier) {
            const filePath =
                path.resolve(path.dirname(VALIDATION_TYPES_PATH), specifier) +
                ".ts";
            return filePath === DATA_SCHEMA_PATH
                ? dataSchema
                : parseFile(filePath);
        },
    };
}

function parseFile(filePath: string): ts.SourceFile {
    return ts.createSourceFile(
        filePath,
        fs.readFileSync(filePath, "utf8"),
        ts.ScriptTarget.Latest,
    );
}

/**
 * The `<type>: <Name>` members of the `UserInputRegistry` interface, in the
 * order it lists them.
 */
function readRegistry(
    validationTypes: ts.SourceFile,
    local: ReadonlyMap<string, IndexedDeclaration>,
): Array<{type: string; name: string}> {
    const registry = local.get(USER_INPUT_REGISTRY);
    if (registry == null || !ts.isInterfaceDeclaration(registry)) {
        throw new Error(
            `${validationTypes.fileName}: "${USER_INPUT_REGISTRY}" isn't ` +
                "declared as an interface",
        );
    }
    return registry.members.map((member) => {
        const entry = registryEntry(member);
        if (entry == null) {
            throw new Error(
                `${location(validationTypes, member)}: a user input entry ` +
                    "must look like `radio: PerseusRadioUserInput`",
            );
        }
        return entry;
    });
}

/**
 * The top-level type, interface or `const` statement in `file` that declares
 * `name`, or null when there is none.
 */
function findDeclaration(
    file: ts.SourceFile,
    name: string,
): IndexedDeclaration | null {
    for (const statement of file.statements) {
        if (
            (ts.isTypeAliasDeclaration(statement) ||
                ts.isInterfaceDeclaration(statement)) &&
            statement.name.text === name
        ) {
            return statement;
        }
        if (
            ts.isVariableStatement(statement) &&
            (statement.declarationList.flags & ts.NodeFlags.Const) !== 0 &&
            statement.declarationList.declarations.some(
                (declaration) =>
                    ts.isIdentifier(declaration.name) &&
                    declaration.name.text === name,
            )
        ) {
            return statement;
        }
    }
    return null;
}

/**
 * Throws when `statement` refers to any declaration other than itself.
 */
function checkStandsAlone(
    file: ts.SourceFile,
    statement: IndexedDeclaration,
): void {
    const names = ts.isVariableStatement(statement)
        ? statement.declarationList.declarations.map((declaration) =>
              declaration.name.getText(file),
          )
        : [statement.name.text];
    try {
        collectReach(
            file,
            new Map(names.map((name) => [name, statement])),
            names,
        );
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(
            `${location(file, statement)}: validation.types.ts imports ` +
                "this declaration, so it must not refer to other " +
                `declarations (${detail})`,
        );
    }
}
