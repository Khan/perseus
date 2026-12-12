import {normalizeExpressionTex} from "@khanacademy/perseus-core";
import {parse, print} from "@math-blocks/tex";

import type * as Editor from "@math-blocks/editor";

/**
 * The user input for the math in the editor: math-blocks' TeX, normalized
 * as web Perseus normalizes MathQuill's.
 */
export function inputFromMath(row: Editor.types.CharRow): string {
    return normalizeExpressionTex(print(row));
}

const EMPTY_ROW = parse("");

/** The editor's math for stored user input (TeX). */
export function mathFromInput(input: string): Editor.types.CharRow {
    if (input === "") {
        return EMPTY_ROW;
    }
    try {
        return parse(input);
    } catch {
        return EMPTY_ROW;
    }
}
