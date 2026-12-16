import {NumDiv, NumNeg} from "../ast/constants";
import {createOrAppend, flatten, handleDivide} from "../ast/constructors";
import {add, int, mul, pow, rational} from "../ast/nodes";
import {mapChildren} from "../ast/rebuild";
import {
    assertNever,
    denominator,
    isRationalLike,
    partition,
} from "../ast/traversal";

import {collect} from "./collect";
import {findGCD} from "./gcd";
import {equals} from "./normalize";
import {isNegative} from "./sign";
import {simplify} from "./simplify";

import type {FactorOptions} from "./options";
import type {AddNode, ExprNode, MulNode, Node, PowNode} from "../ast/nodes";

/** Naively factors out like terms. */
export function factor(node: ExprNode, options?: FactorOptions): ExprNode;
export function factor(node: Node, options?: FactorOptions): Node;
export function factor(node: Node, options?: FactorOptions): Node {
    switch (node.kind) {
        case "add":
            return factorAdd(node, options);
        case "mul":
            return factorMul(node, options);
        case "pow":
            return factorPow(node);
        case "eq":
        case "log":
        case "trig":
        case "abs":
        case "func":
        case "var":
        case "const":
        case "unit":
        case "rational":
        case "int":
        case "float":
            return mapChildren(node, (child) => factor(child, options));
        default:
            return assertNever(node);
    }
}

/**
 * Factors out whatever all the terms have in common, and a common -1 unless
 * `keepNegative` is set. Unlike other transforms, this doesn't factor the
 * terms themselves first.
 */
function factorAdd(node: AddNode, options?: FactorOptions): ExprNode {
    const terms = node.terms.map((term) => collect(term));
    if (terms.length === 0) {
        // The old KAS failed with a TypeError on an empty sum.
        throw new TypeError("Cannot factor an empty sum");
    }

    // The first term is collected, but the old KAS compared the others
    // uncollected; that's kept for parity.
    let factors = terms[0].kind === "mul" ? terms[0].terms : [terms[0]];
    for (const term of node.terms.slice(1)) {
        factors = factors.map((f) => findGCD(term, f));
    }

    if (!options?.keepNegative && isNegative(node)) {
        factors = [...factors, NumNeg];
    }

    const left = collect(flatten(mul(factors)));
    const remainder = terms.map((term) => simplify(handleDivide(term, left)));
    const right = flatten(add(remainder));

    return flatten(createOrAppend("mul", left, right));
}

/** Combines factored out fractions into one, without collecting it. */
function factorMul(node: MulNode, options?: FactorOptions): ExprNode {
    const factored = flatten(mul(node.terms.map((t) => factor(t, options))));
    if (factored.kind !== "mul") {
        return factored;
    }

    const [rationals, others] = partition(factored.terms, isRationalLike);
    let n = 1;
    let d = 1;
    for (const r of rationals) {
        n *= r.n;
        d *= denominator(r);
    }
    const combined = d === 1 ? int(n) : rational(n, d);

    return flatten(mul([...others, combined]));
}

/** Distributes a power over a product, without flattening the result. */
function factorPow(node: PowNode): ExprNode {
    // The old KAS didn't pass the options down here.
    const base = factor(node.base);
    const exp = factor(node.exp);
    if (base.kind !== "mul") {
        return pow(base, exp);
    }
    return mul(
        base.terms.map((term) =>
            // Anything that can be a Rational should be a Rational
            // e.g. 2^(-1) -> 1/2
            term.kind === "int" && equals(exp, NumDiv)
                ? rational(1, term.n)
                : pow(term, exp),
        ),
    );
}
