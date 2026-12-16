import {negateNumber} from "../numbers/rational";
import {equals} from "../transform/normalize";

import {
    ConstE,
    NumDiv,
    NumNeg,
    NumOne,
    NumSqrt,
    NumSub,
    NumTen,
    NumZero,
} from "./constants";
import {float, int, log, mul, pow, rational, seq, trig} from "./nodes";
import {has, isInt, isNum, isRationalLike, partition} from "./traversal";

import type {HintName} from "./hints";
import type {
    AddNode,
    ConstNode,
    ExprNode,
    FloatNode,
    IntNode,
    LogNode,
    MulNode,
    Node,
    NumNode,
    PowNode,
    RationalNode,
    SeqNode,
    TrigNode,
} from "./nodes";

/*
 * Smart constructors. The parser calls these, so they shape the parsed tree
 * and its hints exactly as the old KAS did. Where the old code mutated or
 * aliased a node (see "In-place mutation" in PLAN.md), these return new
 * nodes instead.
 */

/**
 * A copy of the node with a hint set; no hint returns the node itself.
 *
 * The old `addHint` rebuilt the node from its constructor arguments, which
 * also dropped a trig node's parse-time `exp` and normalized a negative
 * denominator. Neither kind of node ever reaches `addHint`, so a plain copy
 * gives the same result.
 */
export function addHint<T extends Node>(
    node: T,
    hint: HintName | undefined,
): T {
    if (!hint) {
        return node;
    }
    return {...node, hints: {...node.hints, [hint]: true}};
}

/** Copies hints from one node to a freshly built one. */
function withHints<T extends Node>(node: T, from: Node): T {
    return {...node, hints: from.hints};
}

/** Appends to `left` if it's already a sequence of the same kind. */
export function createOrAppend(
    kind: "add",
    left: ExprNode,
    right: ExprNode,
): AddNode;
export function createOrAppend(
    kind: "mul",
    left: ExprNode,
    right: ExprNode,
): MulNode;
export function createOrAppend(
    kind: SeqNode["kind"],
    left: ExprNode,
    right: ExprNode,
): SeqNode {
    return left.kind === kind
        ? seq(kind, [...left.terms, right])
        : seq(kind, [left, right]);
}

/**
 * A new sequence with one term replaced (by a term or a list of terms) or,
 * with no new term, removed. The old term is found by identity or index.
 */
export function replaceTerm<T extends SeqNode>(
    node: T,
    oldTerm: ExprNode | number,
    newTerm?: ExprNode | ExprNode[],
): T {
    const index =
        typeof oldTerm === "number" ? oldTerm : node.terms.indexOf(oldTerm);
    const newTerms =
        newTerm === undefined
            ? []
            : Array.isArray(newTerm)
              ? newTerm
              : [newTerm];
    const terms = node.terms
        .slice(0, index)
        .concat(newTerms)
        .concat(node.terms.slice(index + 1));
    return {...node, terms, hints: {}};
}

/** Splits a sequence into its numeric and non-numeric terms. */
export function partitionSeq<T extends SeqNode>(node: T): [T, T] {
    const [numbers, others] = partition(node.terms, isNum);
    return [
        {...node, terms: numbers, hints: {}},
        {...node, terms: others, hints: {}},
    ];
}

/**
 * Removes identity terms and nested sequences of the same kind. Returns a
 * single term, or the identity, when fewer than two terms are left.
 */
export function flatten(node: SeqNode): ExprNode {
    const identity = node.kind === "add" ? NumZero : NumOne;
    const terms = node.terms.filter((term) => !equals(term, identity));

    if (terms.length === 0) {
        return identity;
    }
    if (terms.length === 1) {
        return terms[0];
    }

    const same: ExprNode[] = [];
    const others: ExprNode[] = [];
    for (const term of terms) {
        if (term.kind === node.kind) {
            same.push(...term.terms);
        } else {
            others.push(term);
        }
    }
    return seq(node.kind, others.concat(same));
}

export function negativeOne(hint: HintName | undefined): IntNode {
    if (hint === "subtract") {
        return NumSub;
    } else if (hint === "divide") {
        return NumDiv;
    }
    return NumNeg;
}

/**
 * Negates while parsing. Negative signs fold into positive numbers when
 * possible; the hint records whether this was a negation, a subtraction or
 * a division, so the input can be rendered as typed.
 */
export function handleNegative(expr: ExprNode, hint?: HintName): ExprNode {
    if (isNum(expr) && expr.n > 0) {
        // e.g. - 2 -> -2
        return addHint(withHints(negateNumber(expr), expr), hint);
    } else if (expr.kind === "mul") {
        // e.g. - x*2*3 -> x*-2*3
        // e.g. - x*y -> -1*x*y
        // e.g. - x*-2 -> -1*x*-2
        return factorIn(expr, hint);
    }
    // e.g. - x -> -1*x
    return mul([negativeOne(hint), expr]);
}

/**
 * Factors a single -1 into a product: into its first number if all of its
 * numbers are positive, otherwise as a new leading term.
 */
function factorIn(node: MulNode, hint: HintName | undefined): MulNode {
    const numbers = node.terms.filter(isNum);
    if (numbers.length > 0 && numbers.every((num) => num.n > 0)) {
        // e.g. - x*2*3 -> x*-2*3
        const num = withHints(negateNumber(numbers[0]), numbers[0]);
        return replaceTerm(node, numbers[0], addHint(num, hint));
    }
    // e.g. - x*y -> -1*x*y
    // e.g. - x*-2 -> -1*x*-2
    return mul([negativeOne(hint), ...node.terms]);
}

/** Division while parsing, which makes either a fraction or a product. */
export function handleDivide(left: ExprNode, right: ExprNode): ExprNode {
    // dividing by a Mul is the same as repeated division by its terms
    if (right.kind === "mul") {
        const first = handleDivide(left, right.terms[0]);
        const rest = flatten(mul(right.terms.slice(1)));
        return handleDivide(first, rest);
    }

    // for simplification purposes, fold Ints into Rationals if possible
    // e.g. 3x / 4 -> 3/4 * x (will still render as 3x/4)
    if (isInt(right) && left.kind === "mul" && left.terms.some(isInt)) {
        // search from the right
        const reversed = left.terms.slice().reverse();
        const num = reversed.find(isRationalLike);

        if (num === undefined || !isInt(num)) {
            return mul([
                ...left.terms,
                addHint(rational(1, right.n), "fraction"),
            ]);
        }

        let fraction: RationalNode = withHints(rational(num.n, right.n), num);

        // in the case of something like 1/3 * 6/8, we want the
        // 6/8 to be considered a fraction, not just a division
        if (num === reversed[0]) {
            fraction = addHint(fraction, "fraction");
        }

        if (num.n < 0 && right.n < 0) {
            // The old code negated the denominator after building the
            // fraction, leaving it negative.
            const negativeD: RationalNode = {...fraction, d: -fraction.d};
            return replaceTerm(left, num, [NumNeg, negativeD]);
        }
        return replaceTerm(left, num, fraction);
    }

    if (left.kind === "mul") {
        const divided = divide(left.terms[left.terms.length - 1], right);
        return mul(left.terms.slice(0, -1).concat(divided));
    }
    return flatten(mul(divide(left, right)));
}

function divide(a: ExprNode, b: ExprNode): ExprNode[] {
    if (isInt(b)) {
        if (isInt(a)) {
            if (a.n < 0 && b.n < 0) {
                // e.g. -2 / -3 -> -1*-2/3
                return [NumNeg, addHint(rational(a.n, -b.n), "fraction")];
            }
            // e.g. 2 / 3 -> 2/3
            // e.g. -2 / 3 -> -2/3
            // e.g. 2 / -3 -> -2/3
            return [addHint(rational(a.n, b.n), "fraction")];
        }
        // e.g. x / 3 -> x*1/3
        // e.g. x / -3 -> x*-1/3
        const inverse = rational(1, b.n);
        return b.n < 0 ? [a, addHint(inverse, "negate")] : [a, inverse];
    }

    let divisor = b;
    if (divisor.kind === "trig" && divisor.exp) {
        // e.g. sin^2(x) -> sin(x)^2
        divisor = pow({...divisor, exp: undefined}, divisor.exp);
    }

    let inverse: PowNode;
    if (divisor.kind === "pow") {
        // e.g. (x^2) ^ -1 -> x^-2
        // e.g. (x^y) ^ -1 -> x^(-1*y)
        // e.g. (x^(yz)) ^ -1 -> x^(-1*y*z)
        inverse = pow(divisor.base, handleNegative(divisor.exp, "divide"));
    } else {
        // e.g. x ^ -1 -> x^-1
        inverse = pow(divisor, NumDiv);
    }

    if (isInt(a) && a.n === 1) {
        // e.g. 1 / x -> x^-1
        return [inverse];
    }
    // e.g. 2 / x -> 2*x^-1
    return [a, inverse];
}

/**
 * Folds negative signs into numbers, and multiplicative terms into open
 * trig and log nodes, while parsing.
 *
 * Negative signs are not the same as multiplying by negative one:
 * - `-x` -> `-1*x` (simplified)
 * - `-2*x` -> `-2*x` (simplified)
 * - `-x*2` -> `-1*x*2` (not simplified) -> `x*-2` (simplified)
 * - `-1*x*2` -> `-1*x*2` (not simplified)
 *
 * Open trig and log nodes absorb the next factor:
 * - `(sin x)*x` -> `sin(x)*x`
 * - `sin x*x` -> `sin(x*x)`
 * - `sin(x)*x` -> `sin(x)*x`
 */
export function fold(expr: ExprNode): ExprNode {
    if (expr.kind !== "mul") {
        return expr;
    }

    let node = expr;
    const initial = node.terms.slice(0, -1);
    const trigLog = initial.find(
        (term): term is TrigNode | LogNode =>
            (term.kind === "trig" || term.kind === "log") &&
            Boolean(term.hints.open),
    );

    if (trigLog) {
        const index = node.terms.indexOf(trigLog);
        const last = node.terms[node.terms.length - 1];
        if (
            trigLog.hints.parens ||
            last.hints.parens ||
            has(last, "trig") ||
            has(last, "log")
        ) {
            // The old code closed the node in place.
            const closed = {...trigLog, hints: {...trigLog.hints, open: false}};
            const terms = node.terms.slice();
            terms[index] = closed;
            node = {...node, terms};
        } else {
            const newTrigLog =
                trigLog.kind === "trig"
                    ? createTrig(
                          [trigLog.type, trigLog.exp],
                          fold(createOrAppend("mul", trigLog.arg, last)),
                      )
                    : createLog(
                          trigLog.base,
                          fold(createOrAppend("mul", trigLog.power, last)),
                      );

            if (index === 0) {
                return newTrigLog;
            }
            return fold(mul(node.terms.slice(0, index).concat(newTrigLog)));
        }
    }

    const numbers = node.terms.filter(isNum);

    function isPositive(num: NumNode): boolean {
        return num.n > 0;
    }
    function isNegation(num: NumNode): boolean {
        return num.n === -1 && Boolean(num.hints.negate);
    }

    const posNum = numbers.find(isPositive);
    const negNum = numbers.find(isNegation);
    if (
        numbers.length > 1 &&
        negNum &&
        posNum &&
        numbers.every((num) => isPositive(num) || isNegation(num))
    ) {
        const firstNeg = node.terms.indexOf(negNum);
        const firstNum = node.terms.indexOf(posNum);

        // e.g. -x*2 -> x*-2
        if (firstNeg < firstNum) {
            return replaceTerm(
                replaceTerm(node, firstNum, negateNumber(posNum)),
                firstNeg,
            );
        }
    }

    return node;
}

/** Builds a trig node from the parser's `[name, exponent?]` pair. */
export function createTrig(
    pair: [string, ExprNode | undefined],
    arg: ExprNode,
): TrigNode {
    let [type, exp] = pair;

    if (exp && equals(exp, NumNeg)) {
        // e.g. sin^-1(x) -> arcsin(x)
        type = "arc" + type;
        exp = undefined;
    }

    let node = trig(type, arg);
    if (!arg.hints.parens) {
        node = addHint(node, "open");
    }
    return exp ? {...node, exp} : node;
}

export function createLog(base: ExprNode, power: ExprNode): LogNode {
    const node = log(base, power);
    return power.hints.parens ? node : addHint(node, "open");
}

/** The base of `ln`. */
export function naturalLogBase(): ConstNode {
    return ConstE;
}

/** The base of `log` with no subscript. */
export function commonLogBase(): IntNode {
    return NumTen;
}

export function sqrt(arg: ExprNode): PowNode {
    return pow(arg, NumSqrt);
}

export function nthroot(radicand: ExprNode, degree: ExprNode): PowNode {
    const exp = fold(handleDivide(int(1), degree));
    return pow(radicand, addHint(exp, "root"));
}

/** An integer the learner typed. */
export function enteredInt(n: number): IntNode {
    return addHint(int(n), "entered");
}

/** A decimal the learner typed. */
export function enteredFloat(n: number): FloatNode {
    return addHint(float(n), "entered");
}
