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
 * A name a file imports, as in `import type {<name>} from "<specifier>"`.
 */
export type NamedImport = {
    name: string;
    specifier: string;
};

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
    return index(sourceFile, false).declarations;
}

/**
 * Indexes the top-level declarations of a file that imports names from other
 * files, such as `validation.types.ts`, and lists those imports.
 *
 * Throws as `indexDeclarations` does, except that it accepts imports of the
 * form `import {A, B} from "./x"`. It throws on a default import, a namespace
 * import and a renamed import (`A as B`).
 */
export function indexDeclarationsAndImports(sourceFile: ts.SourceFile): {
    declarations: DeclarationIndex;
    imports: NamedImport[];
} {
    return index(sourceFile, true);
}

function index(
    sourceFile: ts.SourceFile,
    allowNamedImports: boolean,
): {declarations: DeclarationIndex; imports: NamedImport[]} {
    const declarations = new Map<string, IndexedDeclaration>();
    const imports: NamedImport[] = [];

    function add(name: string, statement: IndexedDeclaration) {
        if (declarations.has(name)) {
            throw new Error(
                `${location(sourceFile, statement)}: "${name}" is already ` +
                    "declared",
            );
        }
        declarations.set(name, statement);
    }

    function rejectImports(node: ts.Node) {
        if (allowNamedImports && ts.isImportDeclaration(node)) {
            return;
        }
        if (
            ts.isImportDeclaration(node) ||
            ts.isImportEqualsDeclaration(node) ||
            ts.isExportDeclaration(node) ||
            ts.isImportTypeNode(node)
        ) {
            throw new Error(
                `${location(sourceFile, node)}: ` +
                    `${baseName(sourceFile)} must not ` +
                    (allowNamedImports
                        ? "re-export anything or import a type inline"
                        : "import or re-export anything"),
            );
        }
        ts.forEachChild(node, rejectImports);
    }
    rejectImports(sourceFile);

    for (const statement of sourceFile.statements) {
        if (ts.isImportDeclaration(statement)) {
            imports.push(...namedImports(sourceFile, statement));
        } else if (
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

    return {declarations, imports};
}

/**
 * The names an `import {A, B} from "./x"` statement imports. Throws on any
 * other form of import.
 */
function namedImports(
    sourceFile: ts.SourceFile,
    statement: ts.ImportDeclaration,
): NamedImport[] {
    const bindings = statement.importClause?.namedBindings;
    if (
        statement.importClause?.name != null ||
        bindings == null ||
        !ts.isNamedImports(bindings) ||
        !ts.isStringLiteral(statement.moduleSpecifier) ||
        bindings.elements.some((element) => element.propertyName != null)
    ) {
        throw new Error(
            `${location(sourceFile, statement)}: an import must look like ` +
                '`import {A, B} from "./x"`, with no renamed names',
        );
    }
    const specifier = statement.moduleSpecifier.text;
    return bindings.elements.map((element) => ({
        name: element.name.text,
        specifier,
    }));
}

/**
 * Returns the statements that declare the given names, in the order of the
 * names. A `const` statement that declares several of the names is returned
 * once, at the first of them. Throws on a name that isn't in the index.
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
