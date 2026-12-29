import {completeParse} from "./complete-parse";
import {tokenize} from "./lexer";
import {parseTokens} from "./parser";
import {preprocess} from "./preprocess";

import type {PreprocessOptions} from "./preprocess";
import type {Node} from "../ast/nodes";

export type ParseOptions = PreprocessOptions & {
    /**
     * Single-letter names that parse as functions (`f` in `f(x)`). "i" is
     * reserved for complex numbers and never a function. A readonly array,
     * because existing callers pass one.
     */
    functions?: readonly string[];
};

export type ParseResult =
    | {parsed: true; expr: Node}
    | {parsed: false; error: string};

export function parse(input: string, options: ParseOptions = {}): ParseResult {
    try {
        const functions = (options.functions ?? []).filter((f) => f !== "i");
        const tokens = tokenize(preprocess(input, options), functions);
        return {parsed: true, expr: completeParse(parseTokens(tokens))};
    } catch (e) {
        return {
            parsed: false,
            error: e instanceof Error ? e.message : String(e),
        };
    }
}
