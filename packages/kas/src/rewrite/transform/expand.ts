import {ConstE, NumDiv, NumOne} from "../ast/constants";
import {flatten, handleDivide} from "../ast/constructors";
import {getTrigFunction, isInverseTrig} from "../ast/functions";
import {abs, add, log, mul, pow, trig} from "../ast/nodes";
import {mapChildren} from "../ast/rebuild";
import {assertNever, partition} from "../ast/traversal";
import {isNaturalLog} from "../print/print";

import {collect} from "./collect";
import {getDenominator} from "./gcd";
import {getFactors, isNegative} from "./sign";

import type {
    AbsNode,
    AddNode,
    ExprNode,
    LogNode,
    MulNode,
    Node,
    PowNode,
    TrigNode,
} from "../ast/nodes";

/** Expands products of sums, powers, logs and trig functions. */
export function expand(node: ExprNode): ExprNode;
export function expand(node: Node): Node;
export function expand(node: Node): Node {
    switch (node.kind) {
        case "add":
            return flatten(add(node.terms.map((term) => expand(term))));
        case "mul":
            return expandMul(node);
        case "pow":
            return expandPow(node);
        case "log":
            return expandLog(node);
        case "trig":
            return expandTrig(node);
        case "abs":
            return expandAbs(node);
        case "eq":
        case "func":
        case "var":
        case "const":
        case "unit":
        case "rational":
        case "int":
        case "float":
            return mapChildren(node, (child) => expand(child));
        default:
            return assertNever(node);
    }
}

function isInverse(term: ExprNode): term is PowNode {
    return term.kind === "pow" && isNegative(term.exp);
}

function isAdd(term: ExprNode): term is AddNode {
    return term.kind === "add";
}

/** Expands the numerator and the denominator separately. */
function expandMul(node: MulNode): ExprNode {
    const expanded = flatten(mul(node.terms.map((term) => expand(term))));
    const factors = getFactors(expanded);

    const hasAdd = factors.some(isAdd);
    const hasInverseAdd = factors.some(
        (term) => isInverse(term) && isAdd(term.base),
    );

    if (!(hasAdd || hasInverseAdd)) {
        return expanded;
    }

    let [inverses, normals]: [ExprNode[], ExprNode[]] = partition(
        factors,
        isInverse,
    );

    if (hasAdd) {
        const [adds, others] = partition(normals, isAdd);
        // Every way of picking one term from each sum.
        let choices: ExprNode[][] = [[]];
        for (const sum of adds) {
            choices = choices.flatMap((choice) =>
                sum.terms.map((term) => [...choice, term]),
            );
        }
        normals = [
            add(choices.map((choice) => flatten(mul([...others, ...choice])))),
        ];
    }

    if (hasInverseAdd) {
        const denominator = flatten(mul(inverses.map(getDenominator)));
        inverses = [pow(expand(denominator), NumDiv)];
    }

    return flatten(mul([...normals, ...inverses]));
}

function expandPow(node: PowNode): ExprNode {
    const base = expand(node.base);
    const exp = expand(node.exp);

    if (base.kind === "mul") {
        // e.g. (ab)^c -> a^c*b^c
        return expand(mul(base.terms.map((term) => pow(term, exp))));
    } else if (
        base.kind === "add" &&
        exp.kind === "int" &&
        Math.abs(exp.n) > 1
    ) {
        return expandPowerOfSum(base, exp.n);
    } else if (exp.kind === "add") {
        // e.g. x^(a+b) -> x^a*x^b
        const terms = exp.terms.map((term) => expand(pow(base, term)));
        return expand(mul(terms));
    }
    return pow(base, exp);
}

/**
 * Multiplies out a sum raised to an integer power, by squaring repeatedly.
 * e.g. (a+b)^2 -> a*a+a*b+a*b+b*b
 * e.g. (a+b)^-2 -> (a*a+a*b+a*b+b*b)^-1
 */
function expandPowerOfSum(base: AddNode, exponent: number): ExprNode {
    const n = Math.abs(exponent);
    function signed(product: ExprNode): ExprNode {
        return exponent > 0 ? product : pow(product, NumDiv);
    }

    // compute and cache powers of 2 up to n
    const cache = new Map<number, ExprNode>([[1, base]]);
    let square: ExprNode = base;
    for (let i = 2; i <= n; i *= 2) {
        square = collect(expand(mul([square, square])));
        cache.set(i, square);
    }

    // if n is a power of 2, you're done!
    const power = cache.get(n);
    if (power !== undefined) {
        return signed(power);
    }

    // otherwise decompose n into powers of 2 and combine
    const digits = n.toString(2).split("");
    const factors: ExprNode[] = [];
    digits.forEach((digit, i) => {
        const index = Number(digit) * Math.pow(2, digits.length - i - 1);
        const factor = cache.get(index);
        if (factor !== undefined) {
            factors.push(factor);
        }
    });
    return signed(collect(expand(mul(factors))));
}

function expandLog(node: LogNode): ExprNode {
    const base = expand(node.base);
    const power = expand(node.power);

    if (power.kind === "mul") {
        // e.g. ln(xy) -> ln(x) + ln(y)
        // (expand again in case new log powers are Pows)
        return add(power.terms.map((term) => expand(log(base, term))));
    } else if (power.kind === "pow") {
        // e.g. ln(x^y) -> y*ln(x)
        return flatten(mul([power.exp, expand(log(base, power.base))]));
    }
    const result = log(base, power);
    if (!isNaturalLog(result)) {
        // e.g. log_b(x) -> ln(x)/ln(b)
        return handleDivide(log(ConstE, power), log(ConstE, base));
    }
    return result;
}

function expandTrig(node: TrigNode): ExprNode {
    const arg = expand(node.arg);
    const result = trig(node.type, arg);
    // Inverse functions don't expand. Checking the name first also covers
    // inverse hyperbolic functions, which aren't in the table.
    if (isInverseTrig(node.type)) {
        return result;
    }
    const expansion = getTrigFunction(node.type).expand;
    if (expansion.kind === "self") {
        return result;
    }
    // e.g. tan(x) -> sin(x)/cos(x)
    const numerator =
        expansion.numerator === 1 ? NumOne : trig(expansion.numerator, arg);
    return handleDivide(numerator, trig(expansion.denominator, arg));
}

function expandAbs(node: AbsNode): ExprNode {
    const arg = expand(node.arg);
    if (arg.kind === "mul") {
        // e.g. |xyz| -> |x|*|y|*|z|
        return mul(arg.terms.map((term) => abs(term)));
    }
    return abs(arg);
}
