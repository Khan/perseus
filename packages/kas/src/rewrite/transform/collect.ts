import {NumNeg, NumOne, NumZero} from "../ast/constants";
import {
    createOrAppend,
    flatten,
    handleDivide,
    handleNegative,
    replaceTerm,
} from "../ast/constructors";
import {isInverseTrig} from "../ast/functions";
import {abs, add, int, log, mul, pow, rational, trig} from "../ast/nodes";
import {mapChildren} from "../ast/rebuild";
import {
    assertNever,
    denominator,
    isNum,
    numValue,
    partition,
} from "../ast/traversal";
import {getDecimalPlaces} from "../numbers/float";
import {
    absNumber,
    asRational,
    productNumbers,
    reduceRational,
    sumNumbers,
} from "../numbers/rational";
import {print, printKey} from "../print/print";
import {collectUnit} from "../units/tables";

import {groupBy} from "./group-by";
import {normalize, equals} from "./normalize";
import {raiseNumber} from "./raise";
import {isNegative, isPositive} from "./sign";

import type {TransformOptions} from "./options";
import type {
    AbsNode,
    AddNode,
    ExprNode,
    LogNode,
    MulNode,
    Node,
    NumNode,
    PowNode,
    TrigNode,
} from "../ast/nodes";

type Pair<T extends ExprNode = ExprNode> = [T, ExprNode];

function key(node: ExprNode): string {
    return printKey(normalize(node));
}

/** Collects all like terms. */
export function collect(node: ExprNode, options?: TransformOptions): ExprNode;
export function collect(node: Node, options?: TransformOptions): Node;
export function collect(node: Node, options?: TransformOptions): Node {
    switch (node.kind) {
        case "add":
            return collectAdd(node, options);
        case "mul":
            return collectMul(node, options);
        case "pow":
            return collectPow(node, options);
        case "log":
            return collectLog(node, options);
        case "trig":
            return collectTrig(node, options);
        case "abs":
            return collectAbs(node, options);
        case "unit":
            return collectUnit(node);
        case "rational":
        case "int":
            return reduceRational(node);
        case "eq":
        case "func":
        case "var":
        case "const":
        case "float":
            return mapChildren(node, (child) => collect(child, options));
        default:
            return assertNever(node);
    }
}

function collectAdd(node: AddNode, options?: TransformOptions): ExprNode {
    const pairs = node.terms.map((term): [ExprNode, NumNode] => {
        const collected = collect(term, options);
        if (collected.kind === "mul") {
            const [numbers, others] = partition(collected.terms, isNum);
            return [flatten(mul(others)), productNumbers(numbers, options)];
        } else if (isNum(collected)) {
            return [NumOne, collected];
        }
        return [collected, NumOne];
    });

    const collected = groupBy(pairs, ([expr]) => key(expr)).map((group) => {
        const expr = group[0][0];
        const coefficient = sumNumbers(
            group.map(([, num]) => num),
            options,
        );
        return collect(mul([coefficient, expr]), options);
    });

    return flatten(add(collected));
}

function collectMul(node: MulNode, options?: TransformOptions): ExprNode {
    const terms = node.terms.map((term) => collect(term, options));
    const [numbers, others] = partition(terms, isNum);
    const number = productNumbers(numbers, options);

    // e.g. 0*x -> 0
    if (numValue(number) === 0) {
        return NumZero;
    }

    const other = flatten(mul(others));

    // e.g. 2*2 -> 4
    // e.g. 2*2*x -> 4*x
    if (other.kind !== "mul") {
        return flatten(mul([number, other]));
    }

    const pairs = other.terms.map(
        (term): Pair =>
            term.kind === "pow" ? [term.base, term.exp] : [term, NumOne],
    );

    const summed: Pair[] = [];
    for (const group of groupBy(pairs, ([base]) => key(base))) {
        const exp = collect(add(group.map(([, e]) => e)), options);
        if (!(isNum(exp) && numValue(exp) === 0)) {
            summed.push([group[0][0], exp]);
        }
    }

    let trigs: Pair<TrigNode>[] = [];
    let logs: Pair<LogNode>[] = [];
    const exprs: Pair[] = [];
    for (const [base, exp] of summed) {
        if (
            base.kind === "trig" &&
            (base.type === "sin" || base.type === "cos")
        ) {
            trigs.push([base, exp]);
        } else if (base.kind === "log") {
            logs.push([base, exp]);
        } else {
            exprs.push([base, exp]);
        }
    }

    if (trigs.length > 1) {
        trigs = combineTrigs(trigs, options);
    }
    if (logs.length > 1) {
        logs = combineLogs(logs, options);
    }

    const collected = [...trigs, ...logs, ...exprs].map(([base, exp]) =>
        collect(pow(base, exp), options),
    );

    return flatten(mul([number, ...collected]));
}

/**
 * Combines sines and cosines of the same argument into other trig functions.
 * Each argument always gets a sine and a cosine, with exponent 0 when it had
 * none; `collect` then drops them.
 */
function combineTrigs(
    trigs: Pair<TrigNode>[],
    options?: TransformOptions,
): Pair<TrigNode>[] {
    const combined: Pair<TrigNode>[] = [];
    for (const group of groupBy(trigs, ([t]) => key(t.arg))) {
        const arg = group[0][0].arg;
        let sin: ExprNode = NumZero;
        let cos: ExprNode = NumZero;
        for (const [t, exp] of group) {
            if (t.type === "sin") {
                sin = exp;
            } else {
                cos = exp;
            }
        }

        if (equals(collect(handleNegative(sin), options), cos)) {
            // e.g. sin^x(y)/cos^x(y) -> tan^x(y)
            combined.push(
                isNegative(cos)
                    ? [trig("tan", arg), sin]
                    : [trig("cot", arg), cos],
            );
        } else {
            combined.push([trig("sin", arg), sin], [trig("cos", arg), cos]);
        }
    }
    return combined;
}

/**
 * Combines a pair of logs with the same base into one log. Only pairs are
 * combined; otherwise the order of terms would pick between equally valid
 * results, e.g. ln(x)/ln(z)*ln(y) -> log_z(x)*ln(y) but
 * ln(x)*ln(y)/ln(z) -> ln(x)*log_z(y).
 */
function combineLogs(
    logs: Pair<LogNode>[],
    options?: TransformOptions,
): Pair<LogNode>[] {
    const combined: Pair<LogNode>[] = [];
    for (const group of groupBy(logs, ([l]) => key(l.base))) {
        if (
            group.length === 2 &&
            equals(collect(handleNegative(group[0][1]), options), group[1][1])
        ) {
            const [[first, firstExp], [second, secondExp]] = group;
            // e.g. ln(x)^y/ln(b)^y -> log_b(x)^y
            combined.push(
                isNegative(firstExp)
                    ? [log(first.power, second.power), secondExp]
                    : [log(second.power, first.power), firstExp],
            );
        } else {
            combined.push(...group);
        }
    }
    return combined;
}

function collectPow(node: PowNode, options?: TransformOptions): ExprNode {
    if (node.base.kind === "pow") {
        // collect this first to avoid having to deal with float precision
        // e.g. sqrt(2)^2 -> 2, not 2.0000000000000004
        // e.g. (x^y)^z -> x^(yz)
        const exp = createOrAppend("mul", node.base.exp, node.exp);
        return collect(pow(node.base.base, exp), options);
    }

    const base = collect(node.base, options);
    const exp = collect(node.exp, options);

    if (isNum(exp) && numValue(exp) === 0) {
        // e.g. x^0 -> 1
        return NumOne;
    } else if (isNum(exp) && numValue(exp) === 1) {
        // e.g. x^1 -> x
        return base;
    } else if (exp.kind === "log" && equals(exp.base, base)) {
        // e.g. b^(log_b(x)) -> x
        return exp.power;
    } else if (exp.kind === "mul") {
        const similarLog = exp.terms.find(
            (term): term is LogNode =>
                term.kind === "log" && equals(term.base, base),
        );
        if (similarLog) {
            // e.g. b^(2*y*log_b(x)) -> x^(2*y)
            const rest = flatten(replaceTerm(exp, similarLog));
            return collect(pow(similarLog.power, rest), options);
        }
    } else if (isNum(base) && isNum(exp)) {
        return collectNumberPow(base, exp, options);
    }
    return pow(base, exp);
}

function collectNumberPow(
    base: NumNode,
    exp: NumNode,
    options?: TransformOptions,
): ExprNode {
    if (options?.preciseFloats) {
        // Avoid creating an imprecise float: if taking the root the
        // exponent's denominator names gives more decimal places than the
        // base has, keep the root unevaluated.
        // e.g. 23^1.5 -> 12167^0.5, not ~110.304
        const ratio = asRational(exp);
        const d = denominator(ratio);
        // Collecting `base^(1/d)` with d = 1 collects the exponent to 1.
        const root = d === 1 ? base : raiseNumber(base, rational(1, d));
        if (getDecimalPlaces(root.n) > getDecimalPlaces(base.n)) {
            const newBase = collect(pow(base, int(ratio.n)));
            return pow(newBase, rational(1, d));
        }
    }

    // e.g. 4^1.5 -> 8
    return raiseNumber(base, exp, options);
}

function collectLog(node: LogNode, options?: TransformOptions): ExprNode {
    const base = collect(node.base, options);
    const power = collect(node.power, options);

    if (isNum(power) && numValue(power) === 1) {
        // e.g. ln(1) -> 0
        return NumZero;
    } else if (equals(base, power)) {
        // e.g. log_b(b) -> 1
        return NumOne;
    } else if (power.kind === "pow" && equals(power.base, base)) {
        // e.g. log_b(b^x) -> x
        return power.exp;
    }
    return log(base, power);
}

const evenTrigFunctions = ["cos", "sec"];

function collectTrig(node: TrigNode, options?: TransformOptions): ExprNode {
    const arg = collect(node.arg, options);
    if (isInverseTrig(node.type) || !isNegative(arg)) {
        return trig(node.type, arg);
    }

    const positive = isNum(arg)
        ? absNumber(arg)
        : collect(handleDivide(arg, NumNeg), options);

    if (evenTrigFunctions.includes(node.type)) {
        // e.g. cos(-x) -> cos(x)
        return trig(node.type, positive);
    }
    // e.g. sin(-x) -> -sin(x)
    return mul([NumNeg, trig(node.type, positive)]);
}

/**
 * Pulls what it can out of an absolute value. The old KAS threw a TypeError
 * for a product without both a certainly positive factor and a factor that
 * is neither positive nor a number, such as |-2x|; that's kept for parity.
 */
function collectAbs(node: AbsNode, options?: TransformOptions): ExprNode {
    const arg = collect(node.arg, options);

    if (isPositive(arg)) {
        // e.g. |2^x| -> 2^x
        return arg;
    } else if (isNum(arg)) {
        // e.g. |-2| -> 2
        return absNumber(arg);
    } else if (arg.kind !== "mul") {
        return abs(arg);
    }

    // e.g. |-2*pi*x| -> 2*pi*|x|
    const positives: ExprNode[] = [];
    const numbers: NumNode[] = [];
    const others: ExprNode[] = [];
    for (const term of arg.terms) {
        if (isPositive(term)) {
            positives.push(term);
        } else if (isNum(term)) {
            numbers.push(term);
        } else {
            others.push(term);
        }
    }

    if (positives.length === 0 || others.length === 0) {
        throw new TypeError(
            "Cannot collect the absolute value of " + print(arg),
        );
    }

    return flatten(
        mul([
            ...positives,
            ...numbers.map(absNumber),
            abs(flatten(mul(others))),
        ]),
    );
}
