import type {Hints} from "./hints";

/*
 * The AST is a discriminated union with one variant per concrete class of
 * the old KAS. Field names match the old classes so that `repr()` and
 * `args()` map onto them directly.
 *
 * Nodes are never mutated. Every constructor here gives the new node fresh,
 * empty hints, like `new Add(...)` and friends in the old KAS.
 */

export type EqType = "=" | "<" | ">" | "<>" | "<=" | ">=";

export type ConstSymbol = "pi" | "e";

export type AddNode = {kind: "add"; terms: ExprNode[]; hints: Hints};
export type MulNode = {kind: "mul"; terms: ExprNode[]; hints: Hints};
export type PowNode = {
    kind: "pow";
    base: ExprNode;
    exp: ExprNode;
    hints: Hints;
};
export type LogNode = {
    kind: "log";
    base: ExprNode;
    power: ExprNode;
    hints: Hints;
};
/**
 * `type` is a string, not a union of known names: the parser can build names
 * that aren't in the function table (`sinh^-1 x` gives `arcsinh`), and the
 * old KAS throws only when such a node is evaluated or rendered as TeX.
 *
 * `exp` exists only while parsing, for `sin^2 x`. `completeParse` turns it
 * into a `pow`, and rebuilding the node drops it.
 */
export type TrigNode = {
    kind: "trig";
    type: string;
    arg: ExprNode;
    exp?: ExprNode;
    hints: Hints;
};
export type AbsNode = {kind: "abs"; arg: ExprNode; hints: Hints};
export type EqNode = {
    kind: "eq";
    left: ExprNode;
    type: EqType;
    right: ExprNode;
    hints: Hints;
};
export type FuncNode = {
    kind: "func";
    symbol: string;
    arg: ExprNode;
    hints: Hints;
};
export type VarNode = {
    kind: "var";
    symbol: string;
    subscript?: ExprNode;
    hints: Hints;
};
export type ConstNode = {kind: "const"; symbol: ConstSymbol; hints: Hints};
export type UnitNode = {kind: "unit"; symbol: string; hints: Hints};
/** `d` is normally positive, but division can build a negative one. */
export type RationalNode = {
    kind: "rational";
    n: number;
    d: number;
    hints: Hints;
};
export type IntNode = {kind: "int"; n: number; hints: Hints};
export type FloatNode = {kind: "float"; n: number; hints: Hints};

export type SeqNode = AddNode | MulNode;
export type NumNode = RationalNode | IntNode | FloatNode;
/** Ints are rationals with a denominator of 1, as in the old class tree. */
export type RationalLikeNode = RationalNode | IntNode;
export type SymNode = FuncNode | VarNode | ConstNode | UnitNode;

/** Every node except an equation. */
export type ExprNode =
    | AddNode
    | MulNode
    | PowNode
    | LogNode
    | TrigNode
    | AbsNode
    | FuncNode
    | VarNode
    | ConstNode
    | UnitNode
    | RationalNode
    | IntNode
    | FloatNode;

export type Node = ExprNode | EqNode;

export type NodeKind = Node["kind"];

export function add(terms: ExprNode[]): AddNode {
    return {kind: "add", terms, hints: {}};
}

export function mul(terms: ExprNode[]): MulNode {
    return {kind: "mul", terms, hints: {}};
}

export function seq(kind: SeqNode["kind"], terms: ExprNode[]): SeqNode {
    return kind === "add" ? add(terms) : mul(terms);
}

export function pow(base: ExprNode, exp: ExprNode): PowNode {
    return {kind: "pow", base, exp, hints: {}};
}

export function log(base: ExprNode, power: ExprNode): LogNode {
    return {kind: "log", base, power, hints: {}};
}

export function trig(type: string, arg: ExprNode): TrigNode {
    return {kind: "trig", type, arg, hints: {}};
}

export function abs(arg: ExprNode): AbsNode {
    return {kind: "abs", arg, hints: {}};
}

export function eq(left: ExprNode, type: EqType, right: ExprNode): EqNode {
    return {kind: "eq", left, type, right, hints: {}};
}

export function func(symbol: string, arg: ExprNode): FuncNode {
    return {kind: "func", symbol, arg, hints: {}};
}

export function variable(symbol: string, subscript?: ExprNode): VarNode {
    return subscript === undefined
        ? {kind: "var", symbol, hints: {}}
        : {kind: "var", symbol, subscript, hints: {}};
}

export function constant(symbol: ConstSymbol): ConstNode {
    return {kind: "const", symbol, hints: {}};
}

export function unit(symbol: string): UnitNode {
    return {kind: "unit", symbol, hints: {}};
}

/** Moves a negative denominator's sign to the numerator. */
export function rational(numerator: number, denominator: number): RationalNode {
    return denominator < 0
        ? {kind: "rational", n: -numerator, d: -denominator, hints: {}}
        : {kind: "rational", n: numerator, d: denominator, hints: {}};
}

export function int(n: number): IntNode {
    return {kind: "int", n, hints: {}};
}

export function float(n: number): FloatNode {
    return {kind: "float", n, hints: {}};
}

/** The class name the old KAS used for each kind, for `repr()`. */
export const classNames: Record<NodeKind, string> = {
    add: "Add",
    mul: "Mul",
    pow: "Pow",
    log: "Log",
    trig: "Trig",
    abs: "Abs",
    eq: "Eq",
    func: "Func",
    var: "Var",
    const: "Const",
    unit: "Unit",
    rational: "Rational",
    int: "Int",
    float: "Float",
};
