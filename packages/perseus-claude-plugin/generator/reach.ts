import ts from "typescript";

import {location} from "./declaration-index";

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
 * in the order they appear in the file.
 *
 * A declaration reaches the names it refers to through type references,
 * `typeof` queries, `extends` clauses and the values a `const` initializer
 * uses. A name in the index takes precedence over a built-in type of the
 * same name. Throws on a name that isn't declared in the index, isn't in
 * scope as a type parameter and isn't a built-in type.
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
            if (BUILT_IN_TYPES.has(name)) {
                continue;
            }
            throw new Error(
                `${from ? location(sourceFile, from) : sourceFile.fileName}: ` +
                    `unresolved name "${name}". If it's a TypeScript ` +
                    "built-in type, add it to BUILT_IN_TYPES in reach.ts",
            );
        }
        reached.add(name);
        for (const reference of referencesIn(sourceFile, declaration)) {
            pending.push({name: reference.text, from: reference});
        }
    }

    return [...index.keys()].filter((name) => reached.has(name));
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

    function visit(
        node: ts.Node,
        parent: ts.Node | undefined,
        outerScope: ReadonlySet<string>,
    ) {
        const scope = withTypeParameters(node, outerScope);
        if (isUnsupportedExpression(node)) {
            throw new Error(
                `${location(sourceFile, node)}: ` +
                    "unsupported expression in a const initializer",
            );
        }
        if (ts.isAsExpression(node) && ts.isConstTypeReference(node.type)) {
            // `as const` parses as a reference to a type named `const`.
            visit(node.expression, node, scope);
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
        } else if (
            ts.isIdentifier(node) &&
            parent != null &&
            isValueReference(node, parent)
        ) {
            refer(node, scope);
        }
        ts.forEachChild(node, (child) => visit(child, node, scope));
    }
    visit(declaration, undefined, new Set());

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
 * Whether a `const` initializer uses `identifier` as a value, as opposed to
 * naming a property or a declaration.
 */
function isValueReference(identifier: ts.Identifier, parent: ts.Node): boolean {
    if (
        ts.isSpreadElement(parent) ||
        ts.isSpreadAssignment(parent) ||
        ts.isParenthesizedExpression(parent) ||
        ts.isAsExpression(parent) ||
        ts.isSatisfiesExpression(parent) ||
        ts.isNonNullExpression(parent) ||
        ts.isTypeAssertionExpression(parent) ||
        ts.isComputedPropertyName(parent) ||
        ts.isTemplateSpan(parent) ||
        ts.isPropertyAccessExpression(parent)
    ) {
        return parent.expression === identifier;
    }
    if (ts.isElementAccessExpression(parent)) {
        return (
            parent.expression === identifier ||
            parent.argumentExpression === identifier
        );
    }
    if (ts.isPropertyAssignment(parent) || ts.isVariableDeclaration(parent)) {
        return parent.initializer === identifier;
    }
    if (ts.isShorthandPropertyAssignment(parent)) {
        return parent.name === identifier;
    }
    return (
        ts.isArrayLiteralExpression(parent) ||
        ts.isBinaryExpression(parent) ||
        ts.isConditionalExpression(parent) ||
        ts.isPrefixUnaryExpression(parent) ||
        ts.isPostfixUnaryExpression(parent)
    );
}

/**
 * Expressions whose references the walk can't see: they run code, or declare
 * names of their own.
 */
function isUnsupportedExpression(node: ts.Node): boolean {
    return (
        ts.isCallExpression(node) ||
        ts.isNewExpression(node) ||
        ts.isArrowFunction(node) ||
        ts.isFunctionExpression(node)
    );
}

/**
 * The first identifier of a qualified name: `A` for `A.B.C`.
 */
function leftmost(name: ts.EntityName): ts.Identifier {
    return ts.isIdentifier(name) ? name : leftmost(name.left);
}
