import {trigFunctions} from "../ast/functions";

/*
 * A port of the jison lexer in `parser-generator.ts`. Like jison's
 * `flex: true` mode, every rule is tried at each position and the longest
 * match wins, with ties going to the earlier rule.
 */

export type TokenType =
    | "INT"
    | "FLOAT"
    | "^"
    | "*"
    | "/"
    | "-"
    | "+"
    | "("
    | ")"
    | "["
    | "]"
    | "{"
    | "}"
    | "_"
    | "|"
    | "LEFT|"
    | "RIGHT|"
    | "!"
    | "SIGN"
    | "FRAC"
    | "sqrt"
    | "abs"
    | "ln"
    | "log"
    | "TRIG"
    | "TRIGINV"
    | "CONST"
    | "VAR"
    | "FUNC"
    | "EOF"
    | "INVALID";

export type Token = {
    type: TokenType;
    /** The token's value, which some rules rewrite (`\le` gives `<=`). */
    text: string;
    /** Where the token starts, counted from the start of its line. */
    column: number;
};

/** What a rule does with its match: skip it, or emit a token. */
type Action =
    | {kind: "skip"}
    | {kind: "token"; type: TokenType; text?: string}
    | {kind: "symbol"};

type Rule = {pattern: RegExp; action: Action};

function skip(): Action {
    return {kind: "skip"};
}

function token(type: TokenType, text?: string): Action {
    return text === undefined
        ? {kind: "token", type}
        : {kind: "token", type, text};
}

function escapeRegExp(text: string): string {
    return text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
}

/** Rules for the named functions, built from the function table. */
function trigRules(): [string, Action][] {
    const names = Object.keys(trigFunctions);
    const plain: [string, Action][] = [];
    const latex: [string, Action][] = [];
    for (const name of names) {
        const {plainToken, latexLexesAs} = trigFunctions[name];
        if (plainToken !== null) {
            plain.push([escapeRegExp(name), token(plainToken, name)]);
        }
        if (latexLexesAs !== null) {
            latex.push([
                "\\\\" + escapeRegExp(name),
                token("TRIG", latexLexesAs),
            ]);
        }
    }
    return [...plain, ...latex];
}

// The rules in the old grammar's order, which decides ties.
const ruleSources: [string, Action][] = [
    ["\\s+", skip()],
    ["\\\\space", skip()],
    ["\\\\ ", skip()],
    ["[0-9]+\\.?", token("INT")],
    ["([0-9]+)?\\.[0-9]+", token("FLOAT")],
    ["\\*\\*", token("^")],
    ["\\*", token("*")],
    ["\\\\cdot|·", token("*")],
    ["\\\\times|×", token("*")],
    ["\\\\ast", token("*")],
    ["\\/", token("/")],
    ["\\\\div|÷", token("/")],
    ["-", token("-")],
    ["−", token("-")],
    ["\\+", token("+")],
    ["\\^", token("^")],
    ["\\(", token("(")],
    ["\\)", token(")")],
    ["\\\\left\\(", token("(")],
    ["\\\\right\\)", token(")")],
    ["\\[", token("[")],
    ["\\]", token("]")],
    ["\\{", token("{")],
    ["\\}", token("}")],
    ["\\\\left\\{", token("{")],
    ["\\\\right\\}", token("}")],
    ["_", token("_")],
    ["\\|", token("|")],
    ["\\\\left\\|", token("LEFT|")],
    ["\\\\right\\|", token("RIGHT|")],
    ["\\!", token("!")],
    ["<=|>=|<>|<|>|=", token("SIGN")],
    ["\\\\le", token("SIGN", "<=")],
    ["\\\\ge", token("SIGN", ">=")],
    ["\\\\leq", token("SIGN", "<=")],
    ["\\\\geq", token("SIGN", ">=")],
    ["=\\/=", token("SIGN", "<>")],
    ["\\\\ne", token("SIGN", "<>")],
    ["\\\\neq", token("SIGN", "<>")],
    ["≠", token("SIGN", "<>")],
    ["≤", token("SIGN", "<=")],
    ["≥", token("SIGN", ">=")],
    ["\\\\frac", token("FRAC")],
    ["\\\\dfrac", token("FRAC")],
    ["sqrt|\\\\sqrt", token("sqrt")],
    ["abs|\\\\abs", token("abs")],
    ["ln|\\\\ln", token("ln")],
    ["log|\\\\log", token("log")],
    ...trigRules(),
    ["pi", token("CONST")],
    ["π", token("CONST", "pi")],
    ["\\\\pi", token("CONST", "pi")],
    ["theta", token("VAR")],
    ["θ", token("VAR", "theta")],
    ["\\\\theta", token("VAR", "theta")],
    ["phi", token("VAR")],
    ["φ", token("VAR", "phi")],
    ["\\\\phi", token("VAR", "phi")],
    ["[a-zA-Z]", {kind: "symbol"}],
    ["$", token("EOF")],
    [".", token("INVALID")],
];

const rules: Rule[] = ruleSources.map(([source, action]) => ({
    pattern: new RegExp("(?:" + source + ")", "y"),
    action,
}));

/** Single letters that lex as constants rather than variables. */
const constants = ["e"];

/**
 * Splits the input into tokens, ending with one EOF token. `functions` are
 * the single-letter names that lex as functions (`f` in `f(x)`).
 */
export function tokenize(input: string, functions: readonly string[]): Token[] {
    const tokens: Token[] = [];
    let position = 0;

    for (;;) {
        let best: {rule: Rule; text: string} | null = null;
        for (const rule of rules) {
            rule.pattern.lastIndex = position;
            const match = rule.pattern.exec(input);
            if (
                match &&
                (best === null || match[0].length > best.text.length)
            ) {
                best = {rule, text: match[0]};
            }
        }
        // The last rule matches any character but a line break, and the
        // first matches any whitespace, so some rule always matches.
        if (best === null) {
            throw new Error("Lexical error at " + position);
        }

        const column = position - lineStart(input, position);
        position += best.text.length;
        const {action} = best.rule;

        if (action.kind === "skip") {
            continue;
        }
        if (action.kind === "symbol") {
            tokens.push({
                type: symbolType(best.text, functions),
                text: best.text,
                column,
            });
            continue;
        }
        tokens.push({
            type: action.type,
            text: action.text ?? best.text,
            column,
        });
        if (action.type === "EOF") {
            return tokens;
        }
    }
}

function symbolType(symbol: string, functions: readonly string[]): TokenType {
    if (constants.includes(symbol)) {
        return "CONST";
    } else if (functions.includes(symbol)) {
        return "FUNC";
    }
    return "VAR";
}

/** Where the line containing `position` starts (jison counts \r and \n). */
function lineStart(input: string, position: number): number {
    const before = input.slice(0, position);
    return Math.max(before.lastIndexOf("\n"), before.lastIndexOf("\r")) + 1;
}
