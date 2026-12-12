import {expandMacros} from "./expand-macros";
import {getMacros, KA_MATH_COLORS} from "./macros";
import {fixNonstandardSyntax} from "./preprocessing";

import type {MathColors} from "./macros";

export {expandMacros} from "./expand-macros";
export {getMacros, KA_MATH_COLORS} from "./macros";
export type {MacroDefinition, MathColorName, MathColors} from "./macros";
export {fixNonstandardSyntax} from "./preprocessing";

type Options = {
    /** The colors KA's color macros draw in, e.g. for dark mode. */
    colors?: MathColors;
};

const defaultMacros = getMacros(KA_MATH_COLORS);
const cache = new Map<string, string>();
// The same TeX repeats across hints and choices, so the results are cached,
// but not without limit.
const MAX_CACHE_SIZE = 2000;

/**
 * Turns TeX from KA content into standard TeX: fixes its nonstandard syntax
 * the way mathjax-renderer does, then expands KA's macros. The result is
 * cached for the default colors.
 */
export function preprocessTex(tex: string, options: Options = {}): string {
    if (options.colors) {
        return expandMacros(
            fixNonstandardSyntax(tex),
            getMacros(options.colors),
        );
    }
    const cached = cache.get(tex);
    if (cached != null) {
        return cached;
    }
    const result = expandMacros(fixNonstandardSyntax(tex), defaultMacros);
    if (cache.size >= MAX_CACHE_SIZE) {
        cache.clear();
    }
    cache.set(tex, result);
    return result;
}
