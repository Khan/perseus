// Map of international operator names to their English equivalents
const englishOperators: Record<string, string> = {
    arctg: "arctan",
    cosec: "csc",
    cossec: "csc",
    cotg: "cot",
    ctg: "cot",
    sen: "sin",
    tg: "tan",
};

function anglicizeOperators(tex: string): string {
    // sen is used instead of sin in some languages, e.g. Portuguese.
    // To ensure that answers in various languages are graded correctly, we
    // convert operators to their Englishy forms.
    return tex.replace(
        /\\operatorname{([a-z]+)}/g,
        (_, op: string) => `\\${englishOperators[op] ?? op} `,
    );
}

/**
 * Normalizes the TeX an expression widget's math input gives, before it's
 * stored as the user input. Every renderer of the expression widget uses
 * this, so they store the same input for the same math.
 */
export function normalizeExpressionTex(tex: string): string {
    return anglicizeOperators(tex);
}
