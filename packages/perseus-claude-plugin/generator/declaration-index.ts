import ts from "typescript";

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
 * Throws on any import or re-export, on a name declared twice, and on any
 * statement other than a type alias, an interface or a variable declaration,
 * so the generator never silently drops part of the schema.
 */
export function indexDeclarations(sourceFile: ts.SourceFile): DeclarationIndex {
    const index = new Map<string, IndexedDeclaration>();

    function add(name: string, statement: IndexedDeclaration) {
        if (index.has(name)) {
            throw new Error(
                `${location(sourceFile, statement)}: "${name}" is declared ` +
                    "more than once",
            );
        }
        index.set(name, statement);
    }

    for (const statement of sourceFile.statements) {
        if (
            ts.isImportDeclaration(statement) ||
            ts.isImportEqualsDeclaration(statement) ||
            ts.isExportDeclaration(statement)
        ) {
            throw new Error(
                `${location(sourceFile, statement)}: ` +
                    `${baseName(sourceFile)} must not import or re-export ` +
                    "anything",
            );
        }

        if (
            ts.isTypeAliasDeclaration(statement) ||
            ts.isInterfaceDeclaration(statement)
        ) {
            add(statement.name.text, statement);
        } else if (ts.isVariableStatement(statement)) {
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
                `${location(sourceFile, statement)}: unsupported statement ` +
                    `(${ts.SyntaxKind[statement.kind]})`,
            );
        }
    }

    return index;
}

function baseName(sourceFile: ts.SourceFile): string {
    return sourceFile.fileName.split("/").pop() ?? sourceFile.fileName;
}

function location(sourceFile: ts.SourceFile, node: ts.Node): string {
    const {line} = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile),
    );
    return `${sourceFile.fileName}:${line + 1}`;
}
