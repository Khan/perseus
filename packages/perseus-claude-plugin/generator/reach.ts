import ts from "typescript";

import {location} from "./source-location";

import type {DeclarationIndex} from "./declaration-index";

/**
 * Global types a schema may reference without declaring them. The compiler
 * API has no list of them without loading TypeScript's lib files, so a new
 * built-in type that the schema starts to use has to be added here.
 */
const BUILT_IN_TYPES: ReadonlySet<string> = new Set([
    "Array",
    "ReadonlyArray",
    "Record",
]);

/**
 * Returns the names of the declarations that `roots` reach, roots included,
 * in the order they appear in the file. A type reference root contributes
 * both the type name and any names in its type arguments.
 *
 * A declaration reaches the names it refers to through type references,
 * `typeof` queries, `extends` clauses and the types a `const` is cast to. A
 * `const` initializer may hold only literal values. A name in the index takes precedence over a built-in type of the
 * same name. Throws on a name that isn't declared in the index, isn't in
 * scope as a type parameter and isn't a built-in type.
 *
 * A name in `stopAt` is returned when reached, but the names it refers to
 * aren't followed from it.
 */
export function collectReach(
    sourceFile: ts.SourceFile,
    index: DeclarationIndex,
    roots: ReadonlyArray<string | ts.TypeReferenceNode>,
    stopAt: ReadonlySet<string> = new Set(),
): string[] {
    const reached = new Set<string>();
    const pending: Array<{name: string; from: ts.Node | null}> = [];

    function enqueueReferences(node: ts.Node) {
        for (const reference of referencesIn(sourceFile, node)) {
            pending.push({name: reference.text, from: reference});
        }
    }

    for (const root of roots) {
        if (typeof root === "string") {
            pending.push({name: root, from: null});
        } else {
            enqueueReferences(root);
        }
    }

    for (let next = pending.pop(); next != null; next = pending.pop()) {
        const {name, from} = next;
        if (reached.has(name)) {
            continue;
        }
        const declaration = index.get(name);
        if (declaration == null) {
            if (BUILT_IN_TYPES.has(name)) {
                continue;
            }
            if (from == null) {
                throw new Error(
                    `${sourceFile.fileName}: root "${name}" isn't declared`,
                );
            }
            throw new Error(
                `${location(sourceFile, from)}: unresolved name "${name}". ` +
                    "If it's a TypeScript built-in type, add it to " +
                    "BUILT_IN_TYPES in reach.ts",
            );
        }
        reached.add(name);
        if (stopAt.has(name)) {
            continue;
        }
        enqueueReferences(declaration);
    }

    return [...index.keys()].filter((name) => reached.has(name));
}

/**
 * Throws when any declaration in the index refers to a name that doesn't
 * resolve, whether or not a reference reaches that declaration.
 */
export function checkEveryNameResolves(
    sourceFile: ts.SourceFile,
    index: DeclarationIndex,
): void {
    collectReach(sourceFile, index, [...index.keys()]);
}

/**
 * The identifiers a declaration uses to refer to other declarations, leaving
 * out the type parameters in scope where each is used.
 */
function referencesIn(
    sourceFile: ts.SourceFile,
    declaration: ts.Node,
): ts.Identifier[] {
    const references: ts.Identifier[] = [];

    function refer(identifier: ts.Identifier, scope: ReadonlySet<string>) {
        if (!scope.has(identifier.text)) {
            references.push(identifier);
        }
    }

    function visit(node: ts.Node, outerScope: ReadonlySet<string>) {
        const scope = withTypeParameters(node, outerScope);
        if (ts.isVariableDeclaration(node) && node.initializer != null) {
            const unsupported = firstNonLiteral(node.initializer);
            if (unsupported != null) {
                throw new Error(
                    `${location(sourceFile, unsupported)}: ` +
                        "unsupported expression in a const initializer",
                );
            }
        }
        if (ts.isAsExpression(node) && ts.isConstTypeReference(node.type)) {
            // `as const` parses as a reference to a type named `const`.
            visit(node.expression, scope);
            return;
        }
        if (ts.isTypeReferenceNode(node)) {
            refer(leftmost(node.typeName), scope);
        } else if (ts.isTypeQueryNode(node)) {
            refer(leftmost(node.exprName), scope);
        } else if (
            ts.isExpressionWithTypeArguments(node) &&
            ts.isIdentifier(node.expression)
        ) {
            // An `extends` clause.
            refer(node.expression, scope);
        }
        ts.forEachChild(node, (child) => visit(child, scope));
    }
    visit(declaration, new Set());

    return references;
}

/**
 * The scope inside `node`: `scope` plus the type parameters `node` declares.
 */
function withTypeParameters(
    node: ts.Node,
    scope: ReadonlySet<string>,
): ReadonlySet<string> {
    const names: string[] = [];
    if (
        ts.isTypeAliasDeclaration(node) ||
        ts.isInterfaceDeclaration(node) ||
        ts.isFunctionLike(node)
    ) {
        names.push(...(node.typeParameters ?? []).map((p) => p.name.text));
    } else if (ts.isMappedTypeNode(node)) {
        names.push(node.typeParameter.name.text);
    } else if (ts.isConditionalTypeNode(node)) {
        names.push(...inferredNames(node.extendsType));
    }
    return names.length === 0 ? scope : new Set([...scope, ...names]);
}

/**
 * The names declared by `infer` types within `node`.
 */
function inferredNames(node: ts.Node): string[] {
    const names: string[] = [];
    if (ts.isInferTypeNode(node)) {
        names.push(node.typeParameter.name.text);
    }
    ts.forEachChild(node, (child) => names.push(...inferredNames(child)));
    return names;
}

/**
 * The first part of a `const` initializer that isn't a literal value, or null
 * when all of it is. Literal values are strings, numbers, booleans, `null`,
 * and arrays and objects of them, with or without an `as` cast.
 */
function firstNonLiteral(expression: ts.Expression): ts.Node | null {
    if (
        ts.isStringLiteralLike(expression) ||
        ts.isNumericLiteral(expression) ||
        expression.kind === ts.SyntaxKind.TrueKeyword ||
        expression.kind === ts.SyntaxKind.FalseKeyword ||
        expression.kind === ts.SyntaxKind.NullKeyword
    ) {
        return null;
    }
    if (ts.isAsExpression(expression)) {
        return firstNonLiteral(expression.expression);
    }
    if (ts.isArrayLiteralExpression(expression)) {
        return firstOf(expression.elements, firstNonLiteral);
    }
    if (ts.isObjectLiteralExpression(expression)) {
        return firstOf(expression.properties, (property) =>
            ts.isPropertyAssignment(property) &&
            !ts.isComputedPropertyName(property.name)
                ? firstNonLiteral(property.initializer)
                : property,
        );
    }
    return expression;
}

/**
 * The first non-null result of `find` over `nodes`, or null.
 */
function firstOf<T extends ts.Node>(
    nodes: ReadonlyArray<T>,
    find: (node: T) => ts.Node | null,
): ts.Node | null {
    for (const node of nodes) {
        const found = find(node);
        if (found != null) {
            return found;
        }
    }
    return null;
}

/**
 * The first identifier of a qualified name: `A` for `A.B.C`.
 */
function leftmost(name: ts.EntityName): ts.Identifier {
    return ts.isIdentifier(name) ? name : leftmost(name.left);
}
