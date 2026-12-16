import {NumDiv} from "../ast/constants";
import {flatten} from "../ast/constructors";
import {getTrigFunction, isInverseTrig} from "../ast/functions";
import {hasAnyHint} from "../ast/hints";
import {int, mul, pow} from "../ast/nodes";
import {
    assertNever,
    isNum,
    isRationalLike,
    isSeq,
    numValue,
} from "../ast/traversal";
import {absNumber, isSimpleNumber, negateNumber} from "../numbers/rational";

import {isNaturalLog} from "./print";

import type {
    EqType,
    ExprNode,
    MulNode,
    Node,
    NumNode,
    PowNode,
    RationalNode,
    TrigNode,
} from "../ast/nodes";

export type AsTexOptions = {
    /** Prefix with `\displaystyle`. Defaults to true. */
    display?: boolean;
    /** Use `\left(` and `\right)` for parentheses. Defaults to true. */
    dynamic?: boolean;
    /** Use `\times` instead of `\cdot`. Defaults to false. */
    times?: boolean;
};

const signs: Record<EqType, string> = {
    "=": " = ",
    "<": " < ",
    ">": " > ",
    "<>": " \\ne ",
    "<=": " \\le ",
    ">=": " \\ge ",
};

/** Renders the expression as TeX, following the hints from parsing. */
export function tex(node: Node): string {
    switch (node.kind) {
        case "add": {
            let result = "";
            for (const term of node.terms) {
                if (!result || isSubtract(term)) {
                    result += tex(term);
                } else {
                    result += "+" + tex(term);
                }
            }
            return result;
        }
        case "mul":
            return mulTex(node);
        case "pow":
            return powTex(node);
        case "log": {
            const power = "(" + tex(node.power) + ")";
            return isNaturalLog(node)
                ? "\\ln" + power
                : "\\log_{" + tex(node.base) + "}" + power;
        }
        case "trig": {
            const [func, arg] = texSplit(node);
            return func + arg;
        }
        case "abs":
            return "\\left|" + tex(node.arg) + "\\right|";
        case "eq":
            return tex(node.left) + signs[node.type] + tex(node.right);
        case "func":
            return node.symbol + "(" + tex(node.arg) + ")";
        case "var": {
            const sub = node.subscript ? "_{" + tex(node.subscript) + "}" : "";
            const prefix = node.symbol.length > 1 ? "\\" : "";
            return prefix + node.symbol + sub;
        }
        case "const":
            return node.symbol === "pi" ? "\\pi " : "e";
        case "unit":
            return node.symbol;
        case "rational": {
            const fraction =
                "\\frac{" +
                Math.abs(node.n).toString() +
                "}{" +
                node.d.toString() +
                "}";
            return node.n < 0 ? "-" + fraction : fraction;
        }
        case "int":
        case "float":
            return node.n.toString();
        default:
            return assertNever(node);
    }
}

/** Renders TeX, then applies the display, dynamic and times options. */
export function asTex(node: Node, options: AsTexOptions = {}): string {
    const {display = true, dynamic = true, times = false} = options;
    let result = tex(node);
    if (display) {
        result = "\\displaystyle " + result;
    }
    if (dynamic) {
        result = result.replace(/\(/g, "\\left(");
        result = result.replace(/\)/g, "\\right)");
    }
    if (times) {
        result = result.replace(/\\cdot/g, "\\times");
    }
    return result;
}

/** A trig function's TeX name and its parenthesized argument. */
export function texSplit(node: TrigNode): [func: string, arg: string] {
    return [getTrigFunction(node.type).tex, "(" + tex(node.arg) + ")"];
}

/** Whether a term should render with its own minus sign in a sum. */
function isSubtract(node: ExprNode): boolean {
    if (node.kind === "mul") {
        return node.terms.some(
            (term) => isNum(term) && Boolean(term.hints.subtract),
        );
    }
    return isNum(node) && Boolean(node.hints.subtract);
}

/** A power that is division the learner typed (`x^-1` from `1/x`). */
type DividePow = PowNode & {exp: NumNode | MulNode};

function isDivide(node: ExprNode): node is DividePow {
    if (node.kind !== "pow") {
        return false;
    }
    const {exp} = node;
    return (
        (isNum(exp) && Boolean(exp.hints.divide)) ||
        (exp.kind === "mul" &&
            exp.terms.some((term) => isNum(term) && Boolean(term.hints.divide)))
    );
}

/** Whether a power is a root the learner typed (`sqrt(x)`). */
function isRoot(node: PowNode): boolean {
    return isRationalLike(node.exp) && Boolean(node.exp.hints.root);
}

/** For a power that is typed division, the denominator. */
function asDivide(node: DividePow): ExprNode {
    const {exp} = node;
    if (exp.kind === "mul") {
        return pow(node.base, factorOut(exp));
    } else if (numValue(exp) === -1) {
        return node.base;
    }
    const negated = {
        ...negateNumber(exp),
        hints: {...exp.hints, divide: false},
    };
    return pow(node.base, negated);
}

/** Removes the first division-hinted number's sign from a product. */
function factorOut(node: MulNode): ExprNode {
    let factored = false;
    const terms: ExprNode[] = [];
    for (const term of node.terms) {
        if (!factored && isNum(term) && term.hints.divide) {
            factored = true;
            if (term.n !== -1) {
                terms.push(negateNumber(term));
            }
        } else {
            terms.push(term);
        }
    }
    return terms.length === 1 ? terms[0] : mul(terms);
}

/** Whether the node needs a `\cdot` when it follows a number. */
export function needsExplicitMul(node: Node): boolean {
    switch (node.kind) {
        case "mul":
            // Throws for an empty product, as the old KAS did.
            return needsExplicitMul(node.terms[0]);
        case "pow":
            return isRoot(node) ? false : needsExplicitMul(node.base);
        case "abs":
            return needsExplicitMul(node.arg);
        case "rational":
        case "int":
        case "float":
            return true;
        case "add":
        case "log":
        case "trig":
        case "eq":
        case "func":
        case "var":
        case "const":
        case "unit":
            return false;
        default:
            return assertNever(node);
    }
}

function isFraction(node: ExprNode): node is RationalNode {
    return node.kind === "rational";
}

function powTex(node: PowNode): string {
    const {base, exp} = node;
    if (isDivide(node)) {
        // e.g. x ^ -1 w/hint -> 1/x
        return "\\frac{1}{" + tex(asDivide(node)) + "}";
    } else if (isRoot(node) && isRationalLike(exp)) {
        if (exp.n !== 1) {
            throw new Error(
                "Node marked with hint 'root' does not have exponent " +
                    "of form 1/x.",
            );
        }
        const d = exp.kind === "rational" ? exp.d : 1;
        if (d === 2) {
            // e.g. x ^ 1/2 w/hint -> sqrt{x}
            return "\\sqrt{" + tex(base) + "}";
        }
        // e.g. x ^ 1/y w/hint -> sqrt[y]{x}
        return "\\sqrt[" + d + "]{" + tex(base) + "}";
    } else if (
        base.kind === "trig" &&
        !isInverseTrig(base.type) &&
        isNum(exp) &&
        isSimpleNumber(exp) &&
        numValue(exp) >= 0
    ) {
        // e.g sin(x) ^ 2 -> sin^2(x)
        const [func, arg] = texSplit(base);
        return func + "^{" + tex(exp) + "}" + arg;
    }
    // e.g. x ^ y -> x^y
    let baseTex = tex(base);
    if (
        isSeq(base) ||
        base.kind === "pow" ||
        (isNum(base) && !isSimpleNumber(base))
    ) {
        // e.g. a+b ^ c -> (a+b)^c
        baseTex = "(" + baseTex + ")";
    } else if (base.kind === "trig" || base.kind === "log") {
        // e.g. ln(x) ^ 2 -> [ln(x)]^2
        baseTex = "[" + baseTex + "]";
    }
    return baseTex + "^{" + tex(exp) + "}";
}

/**
 * Since order doesn't matter in a product, render it by convention: first
 * any negatives, then any numbers, then everything else, with typed
 * division as a fraction.
 */
function mulTex(node: MulNode): string {
    const cdot = " \\cdot ";

    const inverses: DividePow[] = [];
    let numbers: NumNode[] = [];
    const others: ExprNode[] = [];
    for (const term of node.terms) {
        if (isDivide(term)) {
            inverses.push(term);
        } else if (isNum(term)) {
            numbers.push(term);
        } else {
            others.push(term);
        }
    }

    // check all the numbers to see if there is a rational we can extract,
    // since we would like 1/2x/y to come out as \frac{1}{2}\frac{x}{y},
    // and not \frac{1x}{2y}.
    for (let i = 0; i < numbers.length; i++) {
        const num = numbers[i];
        if (isFraction(num) && others.length > 0 && inverses.length > 0) {
            const withThisRemoved: ExprNode[] = numbers.slice();
            withThisRemoved.splice(i, 1);
            const newTerms = withThisRemoved.concat(inverses).concat(others);
            return tex(num) + mulTex(mul(newTerms));
        }
    }

    // `inverses` grows inside this loop, which changes the decision for
    // the numbers after it.
    const kept: NumNode[] = [];
    for (const term of numbers) {
        const shouldPushDown = !term.hints.fraction || inverses.length > 0;
        if (isFraction(term) && shouldPushDown) {
            // e.g. 3x/4 -> 3/4*x (internally) -> 3x/4 (rendered)
            inverses.push({...pow(int(term.d), NumDiv), exp: NumDiv});
            if (hasAnyHint(term.hints)) {
                kept.push({...int(term.n), hints: term.hints});
            }
        } else {
            kept.push(term);
        }
    }
    numbers = kept;

    let negatives = "";
    let numerator: string;

    if (numbers.length === 0 && others.length === 1) {
        // e.g. (x+y)/z -> \frac{x+y}{z}
        numerator = tex(others[0]);
    } else {
        let result = "";

        for (const term of numbers) {
            if (term.hints.subtract && term.hints.entered) {
                negatives += "-";
                result += (result ? cdot : "") + tex(absNumber(term));
            } else if (
                term.kind === "int" &&
                term.n === -1 &&
                (term.hints.negate || term.hints.subtract)
            ) {
                // e.g. -1*-1 -> --1
                // e.g. -1*x -> -x
                negatives += "-";
            } else {
                // e.g. 2*3 -> 2(dot)3
                result += (result ? cdot : "") + tex(term);
            }
        }

        for (const term of others) {
            if (needsExplicitMul(term)) {
                // e.g. 2*2^3 -> 2(dot)2^3
                result += (result ? cdot : "") + tex(term);
            } else if (term.kind === "add") {
                // e.g. (a+b)*c -> (a+b)c
                result += "(" + tex(term) + ")";
            } else {
                // e.g. a*b*c -> abc
                result += tex(term);
            }
        }

        numerator = result ? result : "1";
    }

    if (inverses.length === 0) {
        return negatives + numerator;
    }
    const denominator = tex(flatten(mul(inverses.map(asDivide))));
    return negatives + "\\frac{" + numerator + "}{" + denominator + "}";
}
