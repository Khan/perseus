import {
    addHint,
    commonLogBase,
    createLog,
    createOrAppend,
    createTrig,
    enteredFloat,
    enteredInt,
    fold,
    handleDivide,
    handleNegative,
    naturalLogBase,
    nthroot,
    sqrt,
} from "../ast/constructors";
import {abs, add, constant, eq, func, pow, variable} from "../ast/nodes";

import {completeParse} from "./complete-parse";

import type {Token, TokenType} from "./lexer";
import type {ConstSymbol, EqType, ExprNode, Node} from "../ast/nodes";

/*
 * A recursive-descent parser for the old jison grammar:
 *
 *   equation       : additive SIGN additive EOF | additive EOF | EOF
 *   additive       : additive (+|-) multiplicative | multiplicative
 *   multiplicative : multiplicative triglog          (implicit)
 *                  | multiplicative (*|/) negative | negative
 *   negative       : - negative | triglog
 *   triglog        : trigfunc negative | logbase negative | power
 *   trigfunc       : TRIG | TRIG ^ negative | TRIGINV
 *   logbase        : ln | log | log _ subscriptable
 *   power          : primitive ^ negative | primitive
 *   primitive      : subscriptable | invocation
 *                  | FRAC { additive } { additive }
 *   subscriptable  : VAR _ subscriptable | VAR | CONST | INT | FLOAT
 *                  | { additive } | ( additive )
 *   invocation     : sqrt ( additive ) | sqrt { additive }
 *                  | sqrt [ additive ] { additive } | abs ( additive )
 *                  | | additive | | LEFT| additive RIGHT|
 *                  | FUNC ( additive )
 *
 * Every semantic action is the same smart constructor the grammar called.
 */

/**
 * Tokens that can start an implicit multiplication's right operand. `|` can
 * start a `triglog`, but the old LALR parser resolved that shift/reduce
 * conflict by reducing, so a `|` never continues an implicit product.
 */
const implicitStarts: TokenType[] = [
    "TRIG",
    "TRIGINV",
    "ln",
    "log",
    "VAR",
    "CONST",
    "INT",
    "FLOAT",
    "{",
    "(",
    "sqrt",
    "abs",
    "LEFT|",
    "FUNC",
    "FRAC",
];

/** The text of every SIGN token the lexer can produce. */
const signTypes: Record<string, EqType> = {
    "=": "=",
    "<": "<",
    ">": ">",
    "<>": "<>",
    "<=": "<=",
    ">=": ">=",
};

/** The lower-cased text of every CONST token the lexer can produce. */
const constSymbols: Record<string, ConstSymbol> = {pi: "pi", e: "e"};

/**
 * Parses a token list (ending in EOF). Throws an error whose message is the
 * column of the last token accepted, as a string, like the old jison
 * parser's errors.
 */
export function parseTokens(tokens: Token[]): Node {
    let position = 0;
    let lastColumn = 0;

    function peek(): Token {
        return tokens[position];
    }

    function next(): Token {
        const token = tokens[position];
        lastColumn = token.column;
        position++;
        return token;
    }

    function fail(): never {
        throw new Error(String(lastColumn));
    }

    function expect(type: TokenType): Token {
        if (peek().type !== type) {
            fail();
        }
        return next();
    }

    /** Parses `open additive close`. */
    function parseBraced(open: TokenType, close: TokenType): ExprNode {
        expect(open);
        const inner = parseAdditive();
        expect(close);
        return inner;
    }

    function parseEquation(): Node {
        if (peek().type === "EOF") {
            next();
            return add([]);
        }
        const left = parseAdditive();
        if (peek().type === "SIGN") {
            const sign = signTypes[next().text];
            const right = parseAdditive();
            expect("EOF");
            return eq(left, sign, right);
        }
        expect("EOF");
        return left;
    }

    function parseAdditive(): ExprNode {
        let left = parseMultiplicative();
        for (;;) {
            const type = peek().type;
            if (type === "+") {
                next();
                left = createOrAppend("add", left, parseMultiplicative());
            } else if (type === "-") {
                next();
                const right = handleNegative(parseMultiplicative(), "subtract");
                left = createOrAppend("add", left, right);
            } else {
                return left;
            }
        }
    }

    function parseMultiplicative(): ExprNode {
        let left = parseNegative();
        for (;;) {
            const type = peek().type;
            if (type === "*") {
                next();
                left = fold(createOrAppend("mul", left, parseNegative()));
            } else if (type === "/") {
                next();
                left = fold(handleDivide(left, parseNegative()));
            } else if (implicitStarts.includes(type)) {
                left = fold(createOrAppend("mul", left, parseTriglog()));
            } else {
                return left;
            }
        }
    }

    function parseNegative(): ExprNode {
        if (peek().type === "-") {
            next();
            return handleNegative(parseNegative());
        }
        return parseTriglog();
    }

    function parseTriglog(): ExprNode {
        const token = peek();
        switch (token.type) {
            case "TRIG": {
                next();
                let exp: ExprNode | undefined;
                if (peek().type === "^") {
                    next();
                    exp = parseNegative();
                }
                return createTrig([token.text, exp], parseNegative());
            }
            case "TRIGINV":
                next();
                return createTrig([token.text, undefined], parseNegative());
            case "ln":
                next();
                return createLog(naturalLogBase(), parseNegative());
            case "log": {
                next();
                let base: ExprNode = commonLogBase();
                if (peek().type === "_") {
                    next();
                    base = parseSubscriptable();
                }
                return createLog(base, parseNegative());
            }
            default:
                return parsePower();
        }
    }

    function parsePower(): ExprNode {
        const primitive = parsePrimitive();
        if (peek().type === "^") {
            next();
            return pow(primitive, parseNegative());
        }
        return primitive;
    }

    function parsePrimitive(): ExprNode {
        switch (peek().type) {
            case "FRAC": {
                next();
                const numerator = parseBraced("{", "}");
                const denominator = parseBraced("{", "}");
                return handleDivide(numerator, denominator);
            }
            case "sqrt": {
                next();
                const type = peek().type;
                if (type === "(") {
                    return sqrt(parseBraced("(", ")"));
                } else if (type === "[") {
                    const degree = parseBraced("[", "]");
                    return nthroot(parseBraced("{", "}"), degree);
                }
                return sqrt(parseBraced("{", "}"));
            }
            case "abs":
                next();
                return abs(parseBraced("(", ")"));
            case "|":
                return abs(parseBraced("|", "|"));
            case "LEFT|":
                return abs(parseBraced("LEFT|", "RIGHT|"));
            case "FUNC": {
                const name = next().text;
                return func(name, parseBraced("(", ")"));
            }
            default:
                return parseSubscriptable();
        }
    }

    function parseSubscriptable(): ExprNode {
        const token = peek();
        switch (token.type) {
            case "VAR": {
                next();
                if (peek().type === "_") {
                    next();
                    return variable(token.text, parseSubscriptable());
                }
                return variable(token.text);
            }
            case "CONST": {
                next();
                return constant(constSymbols[token.text.toLowerCase()]);
            }
            case "INT":
                next();
                return enteredInt(Number(token.text));
            case "FLOAT":
                next();
                return enteredFloat(Number(token.text));
            case "{":
                return completeParse(parseBraced("{", "}"));
            case "(":
                return addHint(completeParse(parseBraced("(", ")")), "parens");
            default:
                return fail();
        }
    }

    return parseEquation();
}
