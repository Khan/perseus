/** Options that change how the input is read before it's tokenized. */
export type PreprocessOptions = {
    /** Replaced with "." (for locales where "," is the decimal separator). */
    decimal_separator?: string;
    /** Replaced with "/" (for locales where ":" means divide). */
    divide_symbol?: string;
};

/**
 * Substitutes locale-specific symbols. This isn't perfect, since the output
 * will all still have "."s.
 */
export function preprocess(input: string, options: PreprocessOptions): string {
    let result = input;
    if (options.decimal_separator) {
        result = result.split(options.decimal_separator).join(".");
    }
    if (options.divide_symbol) {
        result = result.split(options.divide_symbol).join("/");
    }
    return result;
}
