/**
 * Registry of every intentional difference in observable behavior between
 * the old KAS and the rewrite. The A/B harness labels each mismatch it finds
 * with the entry whose `matches` predicate explains it; mismatches that no
 * entry explains are reported as unregistered.
 */
import {asExpr} from "./equation/equation";
import {evaluate} from "./evaluate/evaluate";
import {getVars} from "./evaluate/symbols";
import {parse} from "./parse/parse";

/** One operation the A/B harness compares between the old and new KAS. */
export type AbOperation =
    | "parse"
    | "print"
    | "tex"
    | "repr"
    | "getVars"
    | "getVarsExcludeFunc"
    | "getConsts"
    | "isSimplified"
    | "eval"
    | "compile"
    | "compare";

/** A single difference the A/B harness found for one input. */
export type AbMismatch = {
    operation: AbOperation;
    /** One string, or for `compare` the learner input and the answer. */
    inputs: string[];
    /** The parse options (and for `compare` its options), as JSON. */
    options: string;
    oldResult: string;
    newResult: string;
};

export type BehaviorChangeExample = {
    input: string;
    oldResult: string;
    newResult: string;
};

export type BehaviorChange = {
    /** Short stable slug, such as `coth-lexes-as-tanh`. */
    id: string;
    /** One sentence on what changed. */
    summary: string;
    /** Why the new behavior is correct. */
    reason: string;
    /**
     * Whether scoring, the linter or graph rendering can change for learners
     * or content creators, and how.
     */
    learnerImpact: string;
    examples: BehaviorChangeExample[];
    /** Recognises a mismatch this entry explains. Keep it narrow. */
    matches: (mismatch: AbMismatch) => boolean;
    /**
     * Regression test names, plus any copied test whose expectation changed,
     * with its old expectation.
     */
    tests: string[];
};

/** The parse options in a mismatch's `options`, for re-parsing its inputs. */
function functionsOf(options: string): string[] {
    const parsed: unknown = JSON.parse(options);
    const parseOptions: unknown = Array.isArray(parsed) ? parsed[0] : parsed;
    if (typeof parseOptions !== "object" || parseOptions === null) {
        return [];
    }
    const functions: unknown = Reflect.get(parseOptions, "functions");
    return Array.isArray(functions)
        ? functions.filter((f) => typeof f === "string")
        : [];
}

const nanSamples = [-3.71, -1.23, -0.47, 0.31, 0.87, 1.63, 2.41, 5.33, 11.13];

/** Whether an input evaluates to NaN wherever its variables are sampled. */
function isNaNEverywhere(input: string, functions: string[]): boolean {
    const result = parse(input, {functions});
    if (!result.parsed) {
        return false;
    }
    const node = result.expr.kind === "eq" ? asExpr(result.expr) : result.expr;
    const names = getVars(node, true);
    return nanSamples.every((sample) => {
        const vars = Object.fromEntries(
            names.map((name, i) => [name, sample + i * 0.37]),
        );
        try {
            return Number.isNaN(evaluate(node, vars));
        } catch {
            return false;
        }
    });
}

/**
 * Removes parentheses around a power's base when they don't follow a
 * function name, so `(sin(x))^(2)` and `sin(x)^(2)` compare the same.
 */
function withoutBaseParentheses(text: string): string {
    let result = text;
    let close = result.indexOf(")^");
    while (close !== -1) {
        let depth = 0;
        let open = close;
        for (; open >= 0; open--) {
            if (result[open] === ")") {
                depth++;
            } else if (result[open] === "(") {
                depth--;
                if (depth === 0) {
                    break;
                }
            }
        }
        const isGrouping = open === 0 || !/[a-z_]/i.test(result[open - 1]);
        if (open >= 0 && isGrouping) {
            result =
                result.slice(0, open) +
                result.slice(open + 1, close) +
                result.slice(close + 1);
            close = result.indexOf(")^", Math.max(open - 1, 0));
        } else {
            close = result.indexOf(")^", close + 1);
        }
    }
    return result;
}

export const behaviorChanges: BehaviorChange[] = [
    {
        id: "coth-lexes-as-tanh",
        summary: "`\\coth` now parses as the hyperbolic cotangent, not tanh.",
        reason:
            "The LaTeX lexer mapped `\\coth` to tanh by mistake; plain " +
            "`coth` already parsed correctly.",
        learnerImpact:
            "An answer or input written with `\\coth` now means coth, so " +
            "scoring of such answers changes (they were compared as tanh). " +
            "Graphs of `\\coth` functions change shape.",
        examples: [
            {
                input: "\\coth x",
                oldResult: "tanh(x)",
                newResult: "coth(x)",
            },
        ],
        matches: (mismatch) =>
            mismatch.inputs.some((input) => input.includes("\\coth")),
        tests: ["behavior changes > coth-lexes-as-tanh: \\coth parses as coth"],
    },
    {
        id: "nan-samples-compare-equal",
        summary:
            "Expressions that evaluate to NaN at every sampled point are " +
            "equal only if they are the same expression.",
        reason:
            "Comparison treated NaN as equal to NaN, so any two expressions " +
            "undefined over the reals, such as `(-2)^(x+0.1)` and " +
            "`(-2)^(x+1.1)`, compared equal.",
        learnerImpact:
            "Scoring: an answer that is undefined everywhere no longer " +
            "matches a different answer that is also undefined everywhere. " +
            "That includes numbers that overflow to NaN, such as " +
            "`(3^3000+1)/3^3000`: wrong answers like its negation no longer " +
            "score as correct, and rewrites that collect to the same " +
            "expression still do. Expressions that are defined at some " +
            "sampled point compare as before.",
        examples: [
            {
                input: "(-2)^(x+0.1) vs (-2)^(x+1.1)",
                oldResult: "equal",
                newResult: "not equal",
            },
        ],
        matches: (mismatch) =>
            mismatch.operation === "compare" &&
            mismatch.newResult === "false null" &&
            mismatch.inputs.every((input) =>
                isNaNEverywhere(input, functionsOf(mismatch.options)),
            ),
        tests: [
            "behavior changes > nan-samples-compare-equal: (-2)^(x+0.1) " +
                "doesn't equal (-2)^(x+1.1)",
            "behavior changes > nan-samples-compare-equal: an expression " +
                "that is NaN everywhere equals itself",
            "behavior changes > nan-samples-compare-equal: numbers that " +
                "overflow to NaN compare by structure",
            "__tests__/comparing.test.ts > comparing > evaluate only: " +
                'was expect("(-2)^(n+0.1)").toEqualExpr("(-2)^(n+1.1)")',
        ],
    },
    {
        id: "print-power-base-parentheses",
        summary:
            "`print` wraps a power's base in parentheses when it is a " +
            "function such as sin or ln, a fraction, or a negative number.",
        reason:
            "The old output didn't parse back to the same expression: " +
            "`sin(x)^(2)` parses as `sin(x^(2))`, `-2^(x)` as `-(2^(x))` " +
            "and `2/3^(x)` as `2/(3^(x))`. Sorting, grouping and equality " +
            "inside KAS keep the old printing, so transforms and " +
            "comparisons are unchanged.",
        learnerImpact:
            "None for scoring, the linter or graphs, which don't read " +
            "`print`. Code that shows or stores `print` output sees the " +
            "parentheses.",
        examples: [
            {
                input: "sin^2 x",
                oldResult: "sin(x)^(2)",
                newResult: "(sin(x))^(2)",
            },
            {input: "(-2)^x", oldResult: "-2^(x)", newResult: "(-2)^(x)"},
            {input: "(2/3)^x", oldResult: "2/3^(x)", newResult: "(2/3)^(x)"},
        ],
        matches: (mismatch) =>
            mismatch.operation === "print" &&
            withoutBaseParentheses(mismatch.newResult) ===
                withoutBaseParentheses(mismatch.oldResult),
        tests: [
            "behavior changes > print-power-base-parentheses: printed " +
                "powers parse back to the same expression",
            "__tests__/index.test.ts > KAS > should parse: was " +
                '"3*x*42/42*sin(y)^(2)"',
            "__tests__/parsing.test.ts > parsing > logarithms: was " +
                '"ln x/ln y" -> "ln(x)*ln(y)^(-1)"',
            "__tests__/parsing.test.ts > parsing > trig functions: was " +
                '"(sinx)^2", "sin^2x", "sin^2(x)", "sin^2 x", "(sin^2x)" -> ' +
                '"sin(x)^(2)"; "sin x/sin y" -> "sin(x)*sin(y)^(-1)"; ' +
                '"1/(sinx)^2", "1/sin^2x", "1/sin^2(x)", "1/(sin^2x)" -> ' +
                '"sin(x)^(-2)"',
            "__tests__/parsing.test.ts > parsing > hyperbolic functions: " +
                'was "1/(sinhx)^2" -> "sinh(x)^(-2)"',
            "__tests__/parsing.test.ts > parsing > formulas: was " +
                '"sin^2 x + cos^2 x = 1" -> "sin(x)^(2)+cos(x)^(2)=1"',
        ],
    },
];
