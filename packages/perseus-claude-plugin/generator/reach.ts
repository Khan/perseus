import ts from "typescript";

import {location} from "./declaration-index";

import type {DeclarationIndex} from "./declaration-index";

/**
 * Global types a schema may reference without declaring them.
 */
const BUILT_IN_TYPES: ReadonlySet<string> = new Set([
    "Array",
    "ReadonlyArray",
    "Record",
    "Partial",
    "Required",
    "Readonly",
    "Pick",
    "Omit",
    "Exclude",
    "Extract",
    "NonNullable",
    "ReturnType",
    "Parameters",
    "Awaited",
    "Promise",
    "Map",
    "Set",
    "Date",
    "RegExp",
]);

/**
 * Returns the names of the declarations that `roots` reach, roots included,
 * in the order they appear in the file.
 *
 * A declaration reaches the names it refers to through type references,
 * `typeof` queries and `extends` clauses. Throws on a name that isn't
 * declared in the index, isn't a type parameter and isn't a built-in type.
 */
export function collectReach(
    sourceFile: ts.SourceFile,
    index: DeclarationIndex,
    roots: ReadonlyArray<string>,
): string[] {
    const reached = new Set<string>();
    const pending: Array<{name: string; from: ts.Node | null}> = roots.map(
        (name) => ({name, from: null}),
    );

    while (pending.length > 0) {
        const {name, from} = pending.pop()!;
        if (reached.has(name)) {
            continue;
        }
        const declaration = index.get(name);
        if (declaration == null) {
            throw new Error(
                `${from ? location(sourceFile, from) : sourceFile.fileName}: ` +
                    `unresolved name "${name}"`,
            );
        }
        reached.add(name);
        for (const reference of referencesIn(declaration)) {
            pending.push({name: reference.text, from: reference});
        }
    }

    return [...index.keys()].filter((name) => reached.has(name));
}

/**
 * The identifiers a declaration uses to refer to other declarations, leaving
 * out the type parameters it declares and built-in types.
 */
function referencesIn(declaration: ts.Node): ts.Identifier[] {
    const typeParameters = new Set<string>();
    const references: ts.Identifier[] = [];

    function visit(node: ts.Node) {
        if (ts.isTypeParameterDeclaration(node)) {
            typeParameters.add(node.name.text);
        }
        if (ts.isAsExpression(node) && ts.isConstTypeReference(node.type)) {
            // `as const` parses as a reference to a type named `const`.
            visit(node.expression);
            return;
        }
        if (ts.isTypeReferenceNode(node)) {
            references.push(leftmost(node.typeName));
        } else if (ts.isTypeQueryNode(node)) {
            references.push(leftmost(node.exprName));
        } else if (
            ts.isExpressionWithTypeArguments(node) &&
            ts.isIdentifier(node.expression)
        ) {
            // An `extends` clause.
            references.push(node.expression);
        }
        ts.forEachChild(node, visit);
    }
    visit(declaration);

    return references.filter(
        (reference) =>
            !typeParameters.has(reference.text) &&
            !BUILT_IN_TYPES.has(reference.text),
    );
}

function leftmost(name: ts.EntityName): ts.Identifier {
    return ts.isIdentifier(name) ? name : leftmost(name.left);
}
