/**
 * Converts between the old KAS's class instances and the rewrite's AST, so
 * tests can feed the same tree to both implementations and compare the
 * results structurally, hints included.
 */
import * as Old from "../../index";
import {assertNever} from "../ast/traversal";

import type {Hints} from "../ast/hints";
import type {ConstSymbol, EqType, ExprNode, Node} from "../ast/nodes";
import type {ParseOptions} from "../parse/parse";

export {Old};

export type OldNode = InstanceType<typeof Old.Add>["terms"][number];

const eqTypes: string[] = ["=", "<", ">", "<>", "<=", ">="];

function isEqType(type: string): type is EqType {
    return eqTypes.includes(type);
}

function isConstSymbol(symbol: string): symbol is ConstSymbol {
    return symbol === "pi" || symbol === "e";
}

export function isOldNode(value: unknown): value is OldNode {
    return (
        value instanceof Old.Add ||
        value instanceof Old.Mul ||
        value instanceof Old.Pow ||
        value instanceof Old.Log ||
        value instanceof Old.Trig ||
        value instanceof Old.Abs ||
        value instanceof Old.Eq ||
        value instanceof Old.Func ||
        value instanceof Old.Var ||
        value instanceof Old.Const ||
        value instanceof Old.Unit ||
        value instanceof Old.Rational ||
        value instanceof Old.Float
    );
}

/** Keeps only the hints that are set. */
function trueHints(hints: Hints): Hints {
    const result: Hints = {};
    for (const [name, value] of Object.entries(hints)) {
        if (value === true && isHintName(name)) {
            result[name] = true;
        }
    }
    return result;
}

const hintNames: string[] = [
    "parens",
    "divide",
    "root",
    "subtract",
    "fraction",
    "entered",
    "negate",
    "open",
];

function isHintName(name: string): name is keyof Hints {
    return hintNames.includes(name);
}

function fromOldExpr(node: OldNode): ExprNode {
    const result = fromOld(node);
    if (result.kind === "eq") {
        throw new Error("equation nested in an expression");
    }
    return result;
}

/** Converts an old KAS node to the rewrite's AST. */
export function fromOld(node: OldNode): Node {
    const hints = trueHints(node.hints);
    if (node instanceof Old.Add) {
        return {kind: "add", terms: node.terms.map(fromOldExpr), hints};
    }
    if (node instanceof Old.Mul) {
        return {kind: "mul", terms: node.terms.map(fromOldExpr), hints};
    }
    if (node instanceof Old.Pow) {
        return {
            kind: "pow",
            base: fromOldExpr(node.base),
            exp: fromOldExpr(node.exp),
            hints,
        };
    }
    if (node instanceof Old.Log) {
        return {
            kind: "log",
            base: fromOldExpr(node.base),
            power: fromOldExpr(node.power),
            hints,
        };
    }
    if (node instanceof Old.Trig) {
        const arg = fromOldExpr(node.arg);
        return node.exp
            ? {
                  kind: "trig",
                  type: node.type,
                  arg,
                  exp: fromOldExpr(node.exp),
                  hints,
              }
            : {kind: "trig", type: node.type, arg, hints};
    }
    if (node instanceof Old.Abs) {
        return {kind: "abs", arg: fromOldExpr(node.arg), hints};
    }
    if (node instanceof Old.Eq) {
        if (!isEqType(node.type)) {
            throw new Error("unknown equation type " + node.type);
        }
        return {
            kind: "eq",
            left: fromOldExpr(node.left),
            type: node.type,
            right: fromOldExpr(node.right),
            hints,
        };
    }
    if (node instanceof Old.Func) {
        return {
            kind: "func",
            symbol: node.symbol,
            arg: fromOldExpr(node.arg),
            hints,
        };
    }
    if (node instanceof Old.Var) {
        return node.subscript
            ? {
                  kind: "var",
                  symbol: node.symbol,
                  subscript: fromOldExpr(node.subscript),
                  hints,
              }
            : {kind: "var", symbol: node.symbol, hints};
    }
    if (node instanceof Old.Const) {
        if (!isConstSymbol(node.symbol)) {
            throw new Error("unknown constant " + node.symbol);
        }
        return {kind: "const", symbol: node.symbol, hints};
    }
    if (node instanceof Old.Unit) {
        return {kind: "unit", symbol: node.symbol, hints};
    }
    if (node instanceof Old.Int) {
        // The old unitParse made ints from exponent strings, such as
        // Int("2"); the rewrite uses numbers (see the Findings log).
        return {kind: "int", n: Number(node.n), hints};
    }
    if (node instanceof Old.Rational) {
        return {kind: "rational", n: node.n, d: node.d, hints};
    }
    if (node instanceof Old.Float) {
        return {kind: "float", n: node.n, hints};
    }
    throw new Error("unknown old node " + node.repr());
}

/** Converts a rewrite node to an equivalent old KAS node. */
export function toOld(node: Node): OldNode {
    const result = buildOld(node);
    result.hints = {...node.hints};
    return result;
}

function buildOld(node: Node): OldNode {
    switch (node.kind) {
        case "add":
            return new Old.Add(node.terms.map(toOld));
        case "mul":
            return new Old.Mul(node.terms.map(toOld));
        case "pow":
            return new Old.Pow(toOld(node.base), toOld(node.exp));
        case "log":
            return new Old.Log(toOld(node.base), toOld(node.power));
        case "trig": {
            const trig = new Old.Trig(node.type, toOld(node.arg));
            if (node.exp) {
                trig.exp = toOld(node.exp);
            }
            return trig;
        }
        case "abs":
            return new Old.Abs(toOld(node.arg));
        case "eq":
            return new Old.Eq(toOld(node.left), node.type, toOld(node.right));
        case "func":
            return new Old.Func(node.symbol, toOld(node.arg));
        case "var":
            return new Old.Var(
                node.symbol,
                node.subscript ? toOld(node.subscript) : undefined,
            );
        case "const":
            return new Old.Const(node.symbol);
        case "unit":
            return new Old.Unit(node.symbol);
        case "rational": {
            const rational = new Old.Rational(node.n, node.d);
            // Keep a negative denominator, which the constructor would flip.
            rational.n = node.n;
            rational.d = node.d;
            return rational;
        }
        case "int":
            return new Old.Int(node.n);
        case "float":
            return new Old.Float(node.n);
        default:
            return assertNever(node);
    }
}

/**
 * Drops unset hints and undefined optional fields, so that two trees that
 * mean the same thing compare equal with `toEqual`.
 */
export function canonical(node: Node): Node {
    return fromOld(toOld(node));
}

/** The old KAS's parse, narrowed to a typed result. */
export function oldParse(
    input: string,
    options?: {
        functions?: string[];
        decimal_separator?: string;
        divide_symbol?: string;
    },
): OldNode | null {
    const result = Old.parse(input, options);
    const expr: unknown = result.expr;
    return result.parsed && isOldNode(expr) ? expr : null;
}

type OldParseResult =
    | {parsed: true; expr: OldNode}
    | {parsed: false; error: string};

/** The old KAS's parse result, typed. */
export function oldParseResult(
    input: string,
    options?: ParseOptions,
): OldParseResult {
    const result = Old.parse(input, options);
    const expr: unknown = result.expr;
    if (result.parsed && isOldNode(expr)) {
        return {parsed: true, expr};
    }
    return {parsed: false, error: String(result.error)};
}
