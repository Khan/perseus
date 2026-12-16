/*
 * Tokenizer for unit-tagged values such as "5.3x10^5 kg m / s^2", ported
 * from unitvalue.jison. Unlike the expression lexer, the first rule that
 * matches wins, not the longest match. Errors read like Jison's.
 */

export type UnitTokenType =
    | "DIV"
    | "("
    | ")"
    | "POW"
    | "^"
    | "MUL"
    | "FLOAT"
    | "NAT"
    | "NEG"
    | "ATOM"
    | "EOF";

export type UnitToken = {type: UnitTokenType; text: string};

const rules: [RegExp, UnitTokenType | null][] = [
    [/^(?:\/)/, "DIV"],
    [/^(?:\()/, "("],
    [/^(?:\))/, ")"],
    // The "x 10^" of scientific notation is one token, so that "x", "10"
    // and "^" can't be read as anything else. The multiplication sign may
    // be *, x, U+00D7, U+2219, U+22C5 or U+00B7.
    [/^(?:(\*|x|×|∙|⋅|·)\s*10\s*\^)/, "POW"],
    [/^(?:\^)/, "^"],
    [/^(?:\*)/, "MUL"],
    [/^(?:[0-9]+\.[0-9]+)/, "FLOAT"],
    [/^(?:[0-9]+)/, "NAT"],
    [/^(?:-)/, "NEG"],
    // A unit without exponent: degrees Celsius or Fahrenheit, fluid
    // ounces, or a name with an optional micro sign (U+00B5); U+2103,
    // U+2109 and U+212B are the degree Celsius, degree Fahrenheit and
    // angstrom signs.
    [/^(?:°( ?)[cCfF])/, "ATOM"],
    [/^(?:fl\.? oz\.?)/, "ATOM"],
    [/^(?:[µ]?([A-Za-z-]+|[℃℉Å]))/, "ATOM"],
    [/^(?:\s+)/, null],
    [/^(?:$)/, "EOF"],
];

export type UnitLexer = {
    /** Reads the next token; throws a lexical error for unknown text. */
    next: () => UnitToken;
    /** The line of the last token read, counted from 0. */
    line: () => number;
    /** The input around the current token, with a caret, for errors. */
    showPosition: () => string;
};

function countLineBreaks(text: string): number {
    return (text.match(/(?:\r\n?|\n).*/g) ?? []).length;
}

export function createUnitLexer(input: string): UnitLexer {
    let rest = input;
    // Everything consumed so far, and the text of the current token.
    let matched = "";
    let match = "";
    let line = 0;

    function pastInput(): string {
        const past = matched.substring(0, matched.length - match.length);
        return (
            (past.length > 20 ? "..." : "") + past.slice(-20).replace(/\n/g, "")
        );
    }

    function upcomingInput(): string {
        let upcoming = match;
        if (upcoming.length < 20) {
            upcoming += rest.substring(0, 20 - upcoming.length);
        }
        return (
            upcoming.substring(0, 20) + (upcoming.length > 20 ? "..." : "")
        ).replace(/\n/g, "");
    }

    function showPosition(): string {
        const pre = pastInput();
        return pre + upcomingInput() + "\n" + "-".repeat(pre.length) + "^";
    }

    function next(): UnitToken {
        for (;;) {
            match = "";
            const [text, type] = matchRule();
            line += countLineBreaks(text);
            match = text;
            matched += text;
            rest = rest.slice(text.length);
            if (type !== null) {
                return {type, text};
            }
        }
    }

    function matchRule(): [string, UnitTokenType | null] {
        for (const [pattern, type] of rules) {
            const found = pattern.exec(rest);
            if (found) {
                return [found[0], type];
            }
        }
        throw new Error(
            "Lexical error on line " +
                (line + 1) +
                ". Unrecognized text.\n" +
                showPosition(),
        );
    }

    return {next, line: () => line, showPosition};
}
