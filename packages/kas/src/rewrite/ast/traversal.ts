import type {
    ExprNode,
    IntNode,
    Node,
    NodeKind,
    NumNode,
    RationalLikeNode,
    SeqNode,
    SymNode,
} from "./nodes";

export function assertNever(value: never): never {
    throw new Error("Unexpected value: " + JSON.stringify(value));
}

export function isNum(node: Node): node is NumNode {
    return (
        node.kind === "rational" || node.kind === "int" || node.kind === "float"
    );
}

/** Matches the old `instanceof Rational`, which includes `Int`. */
export function isRationalLike(node: Node): node is RationalLikeNode {
    return node.kind === "rational" || node.kind === "int";
}

export function isInt(node: Node): node is IntNode {
    return node.kind === "int";
}

export function isSeq(node: Node): node is SeqNode {
    return node.kind === "add" || node.kind === "mul";
}

export function isSym(node: Node): node is SymNode {
    return (
        node.kind === "func" ||
        node.kind === "var" ||
        node.kind === "const" ||
        node.kind === "unit"
    );
}

/** The numeric value of a number node (the old `Num.eval`). */
export function numValue(num: NumNode): number {
    return num.kind === "rational" ? num.n / num.d : num.n;
}

/** The denominator of a rational or int. */
export function denominator(num: RationalLikeNode): number {
    return num.kind === "rational" ? num.d : 1;
}

/**
 * The child nodes of a node (the old `exprArgs`). A variable's subscript is
 * deliberately not a child: the old KAS never looked inside it.
 */
export function children(node: Node): ExprNode[] {
    switch (node.kind) {
        case "add":
        case "mul":
            return node.terms;
        case "pow":
            return [node.base, node.exp];
        case "log":
            return [node.base, node.power];
        case "eq":
            return [node.left, node.right];
        case "trig":
        case "abs":
        case "func":
            return [node.arg];
        case "var":
        case "const":
        case "unit":
        case "rational":
        case "int":
        case "float":
            return [];
        default:
            return assertNever(node);
    }
}

/** Whether the node, or any node below it, has the given kind. */
export function has(node: Node, kind: NodeKind): boolean {
    return node.kind === kind || children(node).some((c) => has(c, kind));
}

/** Splits a list in two, keeping order (the old `partition` helper). */
export function partition<T, S extends T>(
    list: T[],
    predicate: (item: T) => item is S,
): [S[], T[]];
export function partition<T>(
    list: T[],
    predicate: (item: T) => boolean,
): [T[], T[]];
export function partition<T>(
    list: T[],
    predicate: (item: T) => boolean,
): [T[], T[]] {
    const yes: T[] = [];
    const no: T[] = [];
    for (const item of list) {
        if (predicate(item)) {
            yes.push(item);
        } else {
            no.push(item);
        }
    }
    return [yes, no];
}
