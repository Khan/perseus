import {NumOne} from "../ast/constants";
import {eq, float, int, mul, pow, rational, unit, variable} from "../ast/nodes";
import {assertNever} from "../ast/traversal";
import {asExpr, solveLinearEquationForVariable} from "../equation/equation";
import {evaluate} from "../evaluate/evaluate";
import {getConsts, getVars} from "../evaluate/symbols";
import {compile} from "../print/codegen";
import {print} from "../print/print";
import {repr} from "../print/repr";
import {asTex, tex} from "../print/tex";
import {collect} from "../transform/collect";
import {expand} from "../transform/expand";
import {factor} from "../transform/factor";
import {findGCD} from "../transform/gcd";
import {equals, normalize} from "../transform/normalize";
import {isSimplified, simplify} from "../transform/simplify";
import {strip} from "../transform/strip";

import type {Hints} from "../ast/hints";
import type {
    EqNode,
    EqType,
    ExprNode,
    FloatNode,
    IntNode,
    MulNode,
    Node,
    PowNode,
    RationalNode,
    UnitNode,
    VarNode,
} from "../ast/nodes";
import type {EvalVars} from "../evaluate/evaluate";
import type {ParseOptions} from "../parse/parse";
import type {CompiledFunction} from "../print/codegen";
import type {AsTexOptions} from "../print/tex";
import type {FactorOptions, TransformOptions} from "../transform/options";

/*
 * The public class facade. Each object wraps an immutable AST node and
 * delegates to the pure functions; the classes hold no logic of their own.
 */

/**
 * Marks expressions that came from `parse` or from a facade method. It
 * exists only in types: the old declarations rejected nodes built with
 * constructors (and `unitParse`'s units) as `compare` arguments, and the
 * copied tests assert that with `@ts-expect-error`.
 */
declare const parsedBrand: unique symbol;

/** A parsed expression, as `parse` returns and `compare` takes. */
export type Expression = Expr & {readonly [parsedBrand]: true};

const nodes = new WeakMap<Expr, Node>();

/** The node behind a facade object. */
export function nodeOf(expr: Expr): Node {
    const node = nodes.get(expr);
    if (node === undefined) {
        throw new TypeError("Not a KAS expression");
    }
    return node;
}

/** The node behind a facade object that can't be an equation. */
function exprNodeOf(expr: Expr): ExprNode {
    const node = nodeOf(expr);
    if (node.kind === "eq") {
        throw new TypeError("An equation can't be part of an expression");
    }
    return node;
}

function abstractMethod(node: Node): never {
    throw new Error("Abstract method - must override for expr: " + print(node));
}

function notAnEquation(name: string): never {
    throw new TypeError(name + " is only defined for equations");
}

abstract class Expr {
    hints: Hints;

    constructor(node: Node) {
        nodes.set(this, node);
        this.hints = {...node.hints};
    }

    /** Takes the node, with its parse hints, in place of a rebuilt one. */
    protected adopt(node: Node): void {
        nodes.set(this, node);
        this.hints = {...node.hints};
    }

    print(): string {
        return print(nodeOf(this));
    }

    tex(): string {
        return tex(nodeOf(this));
    }

    asTex(options?: AsTexOptions): string {
        return asTex(nodeOf(this), options);
    }

    repr(): string {
        return repr(nodeOf(this));
    }

    /** The arguments the old constructor took, for the same node. */
    args(): (string | number | Expr | undefined)[] {
        const node = nodeOf(this);
        switch (node.kind) {
            case "add":
            case "mul":
                return node.terms.map(wrap);
            case "pow":
                return [wrap(node.base), wrap(node.exp)];
            case "log":
                return [wrap(node.base), wrap(node.power)];
            case "trig":
                return [node.type, wrap(node.arg)];
            case "abs":
                return [wrap(node.arg)];
            case "eq":
                return [wrap(node.left), node.type, wrap(node.right)];
            case "func":
                return [node.symbol, wrap(node.arg)];
            case "var":
                return [
                    node.symbol,
                    node.subscript === undefined
                        ? undefined
                        : wrap(node.subscript),
                ];
            case "const":
            case "unit":
                return [node.symbol];
            case "rational":
                return [node.n, node.d];
            case "int":
            case "float":
                return [node.n];
            default:
                return assertNever(node);
        }
    }

    eval(vars: EvalVars = {}, options?: ParseOptions): number {
        const node = nodeOf(this);
        return node.kind === "eq"
            ? abstractMethod(node)
            : evaluate(node, vars, options);
    }

    compile(): CompiledFunction {
        const node = nodeOf(this);
        return node.kind === "eq" ? abstractMethod(node) : compile(node);
    }

    normalize(): Expression {
        return wrap(normalize(nodeOf(this)));
    }

    strip(): Expression {
        return wrap(strip(nodeOf(this)));
    }

    expand(): Expression {
        return wrap(expand(nodeOf(this)));
    }

    factor(options?: FactorOptions): Expression {
        return wrap(factor(nodeOf(this), options));
    }

    collect(options?: TransformOptions): Expression {
        return wrap(collect(nodeOf(this), options));
    }

    simplify(options?: TransformOptions): Expression {
        return wrap(simplify(nodeOf(this), options));
    }

    isSimplified(): boolean {
        return isSimplified(nodeOf(this));
    }

    /** The greatest common divisor with another expression. */
    findGCD(other: Expr): Expression {
        const node = nodeOf(this);
        const factorNode = nodeOf(other);
        if (node.kind === "eq") {
            return equals(node, factorNode) ? wrap(factorNode) : wrap(NumOne);
        }
        if (factorNode.kind === "eq") {
            return wrap(NumOne);
        }
        return wrap(findGCD(node, factorNode));
    }

    getVars(excludeFunc?: boolean): string[] {
        return getVars(nodeOf(this), excludeFunc);
    }

    getConsts(): string[] {
        return getConsts(nodeOf(this));
    }

    /** An equation as an expression set to zero (equations only). */
    asExpr(unfactored = false): Expression {
        const node = nodeOf(this);
        return node.kind === "eq"
            ? wrap(asExpr(node, unfactored))
            : notAnEquation("asExpr");
    }

    /** Solves a + bx (= 0) for the variable (equations only). */
    solveLinearEquationForVariable(variable: Var): Expression {
        const node = nodeOf(this);
        const varNode = nodeOf(variable);
        if (node.kind !== "eq") {
            return notAnEquation("solveLinearEquationForVariable");
        }
        if (varNode.kind !== "var") {
            throw new TypeError("Can only solve for a variable");
        }
        return wrap(solveLinearEquationForVariable(node, varNode));
    }
}

/** The old `Seq` constructor took its terms as one array or as arguments. */
function termsFrom(args: [Expr[]] | Expr[]): ExprNode[] {
    const [first] = args;
    const terms = Array.isArray(first) ? first : args.filter(isExpr);
    return terms.map(exprNodeOf);
}

function isExpr(value: Expr | Expr[]): value is Expr {
    return !Array.isArray(value);
}

export class Mul extends Expr {
    readonly func = Mul;

    constructor(terms: Expr[]);
    constructor(...terms: Expr[]);
    constructor(...args: [Expr[]] | Expr[]) {
        super(mul(termsFrom(args)));
    }
}

export class Pow extends Expr {
    readonly func = Pow;

    constructor(base: Expr, exp: Expr) {
        super(pow(exprNodeOf(base), exprNodeOf(exp)));
    }
}

export class Eq extends Expr {
    readonly func = Eq;

    constructor(left: Expr, type: EqType, right: Expr) {
        super(eq(exprNodeOf(left), type, exprNodeOf(right)));
    }
}

export class Var extends Expr {
    readonly func = Var;

    constructor(symbol: string, subscript?: Expr) {
        super(
            variable(
                symbol,
                subscript === undefined ? undefined : exprNodeOf(subscript),
            ),
        );
    }
}

export class Unit extends Expr {
    readonly func = Unit;

    constructor(symbol: string) {
        super(unit(symbol));
    }
}

export class Rational extends Expr {
    readonly func: typeof Rational | typeof Int = Rational;
    n: number;
    d: number;

    constructor(n: number, d: number) {
        const node = rational(n, d);
        super(node);
        this.n = node.n;
        this.d = node.d;
    }
}

export class Int extends Rational {
    readonly func = Int;

    constructor(n: number) {
        super(n, 1);
        this.adopt(int(n));
    }
}

export class Float extends Expr {
    readonly func = Float;
    n: number;

    constructor(n: number) {
        super(float(n));
        this.n = n;
    }
}

/*
 * The classes that `parse` and the facade methods return. Kinds with a
 * public constructor get a subclass, so that `instanceof` still works while
 * only these carry the parsed brand; the other kinds have no public class.
 */

class ParsedMul extends Mul {
    declare readonly [parsedBrand]: true;

    constructor(node: MulNode) {
        super(node.terms.map(wrap));
        this.adopt(node);
    }
}

class ParsedPow extends Pow {
    declare readonly [parsedBrand]: true;

    constructor(node: PowNode) {
        super(wrap(node.base), wrap(node.exp));
        this.adopt(node);
    }
}

class ParsedEq extends Eq {
    declare readonly [parsedBrand]: true;

    constructor(node: EqNode) {
        super(wrap(node.left), node.type, wrap(node.right));
        this.adopt(node);
    }
}

class ParsedVar extends Var {
    declare readonly [parsedBrand]: true;

    constructor(node: VarNode) {
        super(node.symbol);
        this.adopt(node);
    }
}

class ParsedUnit extends Unit {
    declare readonly [parsedBrand]: true;

    constructor(node: UnitNode) {
        super(node.symbol);
        this.adopt(node);
    }
}

class ParsedRational extends Rational {
    declare readonly [parsedBrand]: true;

    constructor(node: RationalNode) {
        super(node.n, node.d);
        // Keep a negative denominator, which the constructor would flip.
        this.adopt(node);
        this.n = node.n;
        this.d = node.d;
    }
}

class ParsedInt extends Int {
    declare readonly [parsedBrand]: true;

    constructor(node: IntNode) {
        super(node.n);
        this.adopt(node);
    }
}

class ParsedFloat extends Float {
    declare readonly [parsedBrand]: true;

    constructor(node: FloatNode) {
        super(node.n);
        this.adopt(node);
    }
}

class Add extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Add;
}

class Log extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Log;
}

class Trig extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Trig;
}

class Abs extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Abs;
}

class Func extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Func;
}

class Const extends Expr {
    declare readonly [parsedBrand]: true;
    readonly func = Const;
}

export function wrapProduct(node: MulNode): Mul {
    return new ParsedMul(node);
}

export function wrapPower(node: PowNode): Pow {
    return new ParsedPow(node);
}

/** Wraps a node in the facade class for its kind. */
export function wrap(node: Node): Expression {
    switch (node.kind) {
        case "add":
            return new Add(node);
        case "mul":
            return new ParsedMul(node);
        case "pow":
            return new ParsedPow(node);
        case "log":
            return new Log(node);
        case "trig":
            return new Trig(node);
        case "abs":
            return new Abs(node);
        case "eq":
            return new ParsedEq(node);
        case "func":
            return new Func(node);
        case "var":
            return new ParsedVar(node);
        case "const":
            return new Const(node);
        case "unit":
            return new ParsedUnit(node);
        case "rational":
            return new ParsedRational(node);
        case "int":
            return new ParsedInt(node);
        case "float":
            return new ParsedFloat(node);
        default:
            return assertNever(node);
    }
}
