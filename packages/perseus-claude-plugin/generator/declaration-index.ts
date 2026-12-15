import ts from "typescript";

import {location} from "./source-location";

/**
 * A top-level statement that declares one or more names.
 */
export type IndexedDeclaration =
    | ts.TypeAliasDeclaration
    | ts.InterfaceDeclaration
    | ts.VariableStatement;

/**
 * Maps each top-level name in a file to the statement that declares it. A
 * `const` statement that declares several names appears once per name.
 */
export type DeclarationIndex = ReadonlyMap<string, IndexedDeclaration>;

/**
 * Indexes the top-level declarations of a file that must stand alone, such as
 * `data-schema.ts`.
 *
 * Throws on any import or re-export, including an inline `import("./x")`
 * type anywhere in the file, on a name declared twice and on any statement
 * that isn't a type, an interface or a `const`: the file holds data
 * definitions only, with no behavior.
 */
export function indexDeclarations(sourceFile: ts.SourceFile): DeclarationIndex {
    const index = new Map<string, IndexedDeclaration>();

    function add(name: string, statement: IndexedDeclaration) {
        if (index.has(name)) {
            throw new Error(
                `${location(sourceFile, statement)}: "${name}" is already ` +
                    "declared",
            );
        }
        index.set(name, statement);
    }

    function rejectImports(node: ts.Node) {
        if (
            ts.isImportDeclaration(node) ||
            ts.isImportEqualsDeclaration(node) ||
            ts.isExportDeclaration(node) ||
            ts.isImportTypeNode(node)
        ) {
            throw new Error(
                `${location(sourceFile, node)}: ` +
                    `${baseName(sourceFile)} must not import or re-export ` +
                    "anything",
            );
        }
        ts.forEachChild(node, rejectImports);
    }
    rejectImports(sourceFile);

    for (const statement of sourceFile.statements) {
        if (
            ts.isTypeAliasDeclaration(statement) ||
            ts.isInterfaceDeclaration(statement)
        ) {
            add(statement.name.text, statement);
        } else if (
            ts.isVariableStatement(statement) &&
            (statement.declarationList.flags & ts.NodeFlags.Const) !== 0
        ) {
            for (const declaration of statement.declarationList.declarations) {
                if (!ts.isIdentifier(declaration.name)) {
                    throw new Error(
                        `${location(sourceFile, declaration)}: ` +
                            "destructuring declarations aren't supported",
                    );
                }
                add(declaration.name.text, statement);
            }
        } else {
            throw new Error(
                `${location(sourceFile, statement)}: ` +
                    `${baseName(sourceFile)} may only declare types, ` +
                    "interfaces and consts",
            );
        }
    }

    return index;
}

/**
 * Returns the statements that declare the given names, each once, in the order
 * of the first name that refers to it. A `const` statement that declares
 * several names is returned once. Throws on a name that isn't in the index.
 */
export function statementsDeclaring(
    index: DeclarationIndex,
    names: ReadonlyArray<string>,
): IndexedDeclaration[] {
    const statements = names.map((name) => {
        const statement = index.get(name);
        if (statement == null) {
            throw new Error(`"${name}" isn't in the declaration index`);
        }
        return statement;
    });
    return [...new Set(statements)];
}

function baseName(sourceFile: ts.SourceFile): string {
    return sourceFile.fileName.split("/").pop() ?? sourceFile.fileName;
}
