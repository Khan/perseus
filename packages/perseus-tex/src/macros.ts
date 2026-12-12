/**
 * KA's TeX macros, from @khanacademy/mathjax-renderer 3.2.0's
 * `tex-input-config.ts` (MIT), where they're part of MathJax's
 * configuration. math-blocks has no macro table that content can extend,
 * so `expandMacros` expands these before the TeX is parsed.
 */

export type MacroDefinition = {
    /** The replacement, with #1, #2… standing for the arguments. */
    template: string;
    /** How many arguments the macro takes. */
    args: number;
};

/**
 * KA's math colors: the hex colors MathJax falls back on where Wonder Blocks'
 * CSS variables aren't defined. A renderer can pass its own, for example for
 * dark mode.
 */
export const KA_MATH_COLORS = {
    blue: "#3D7586",
    green: "#447A53",
    gray: "#5D5F66",
    grayH: "#3B3D45",
    grayI: "#21242C",
    purple: "#594094",
    purpleD: "#8351E8",
    pink: "#B25071",
    gold: "#946700",
    red: "#D92916",
} as const;

export type MathColorName = keyof typeof KA_MATH_COLORS;
export type MathColors = Record<MathColorName, string>;

/** Which of KA's math colors each color macro draws in. */
const colorMacros: Record<string, MathColorName> = {
    blue: "blue",
    orange: "gold",
    gold: "gold",
    pink: "pink",
    red: "red",
    green: "green",
    gray: "gray",
    purple: "purple",
    blueA: "blue",
    blueB: "blue",
    blueC: "blue",
    blueD: "blue",
    blueE: "blue",
    tealA: "green",
    tealB: "green",
    tealC: "green",
    tealD: "green",
    tealE: "green",
    greenA: "green",
    greenB: "green",
    greenC: "green",
    greenD: "green",
    greenE: "green",
    goldA: "gold",
    goldB: "gold",
    goldC: "gold",
    goldD: "gold",
    goldE: "gold",
    redA: "red",
    redB: "red",
    redC: "red",
    redD: "red",
    redE: "red",
    maroonA: "pink",
    maroonB: "pink",
    maroonC: "pink",
    maroonD: "pink",
    maroonE: "pink",
    purpleA: "purpleD",
    purpleB: "purpleD",
    purpleC: "purpleD",
    purpleD: "purpleD",
    purpleE: "purple",
    grayA: "gray",
    grayB: "gray",
    grayC: "gray",
    grayD: "gray",
    grayE: "gray",
    grayF: "gray",
    grayG: "gray",
    grayH: "grayH",
    grayI: "grayI",
    // kaBlue, kaGreen, and the mint variants are deprecated colors, very
    // rarely used
    kaBlue: "blue",
    kaGreen: "green",
    mintA: "green",
    mintB: "green",
    mintC: "green",
};

function simple(template: string): MacroDefinition {
    return {template, args: 0};
}

/**
 * The macros that don't depend on colors. Where MathJax's version uses a
 * command that only MathJax has (such as `\unicode` and `\enclose`), the
 * macro is kept as it is, so the coverage report shows what's missing.
 */
const baseMacros: Record<string, MacroDefinition> = {
    AA: simple("Å"),
    isin: simple("\\in"),
    infin: simple("\\infty"),
    inte: simple("\\int"),
    footnotesize: simple("\\small"),
    arccos: simple("\\operatorname{arccos}"),
    arcctg: simple("\\operatorname{arcctg}"),
    arctg: simple("\\operatorname{arctg}"),
    cosec: simple("\\operatorname{cosec}"),
    cossec: simple("\\operatorname{cossec}"),
    cotg: simple("\\operatorname{cotg}"),
    ctg: simple("\\operatorname{ctg}"),
    sen: simple("\\operatorname{sen}"),
    tg: simple("\\operatorname{tg}"),
    lcm: simple("\\operatorname{lcm}"),
    bm: simple("\\boldsymbol"),
    bold: simple("\\mathbf"),
    Complex: simple("\\mathbb{C}"),
    N: simple("\\mathbb{N}"),
    R: simple("\\mathbb{R}"),
    RR: simple("\\mathbb{R}"),
    Z: simple("\\mathbb{Z}"),
    gcf: simple("\\operatorname{gcf}"),
    mathellipsis: simple("\\dots"),
    oiint: simple("\\mathop{\\unicode{x222F}}"),
    overgroup: simple("\\overparen"),
    pounds: simple("£"),
    thickspace: simple(";"),
    rarr: simple("\\rightarrow"),
    rArr: simple("\\Rightarrow"),
    ratio: simple("\\centercolon"),
    // Capital Greek letters that look like Latin ones, which TeX has no
    // commands for.
    Alpha: simple("Α"),
    Beta: simple("Β"),
    Epsilon: simple("Ε"),
    Zeta: simple("Ζ"),
    Eta: simple("Η"),
    Iota: simple("Ι"),
    Kappa: simple("Κ"),
    Mu: simple("Μ"),
    Nu: simple("Ν"),
    Omicron: simple("Ο"),
    Rho: simple("Ρ"),
    Tau: simple("Τ"),
    Chi: simple("Χ"),
    // MathJax draws this with `\enclose{horizontalstrike}`.
    sout: {template: "\\sout{#1}", args: 1},
    sube: simple("\\subseteq"),
    def: simple(""),
    arraystretch: {template: "", args: 1},
    // Map \1, \2, etc. to 1, 2...
    // This works around a common typo that gets introduced during
    // translation. When `\$1` gets localized to another currency,
    // translators sometimes remove the dollar sign but not the backslash.
    "0": simple("0"),
    "1": simple("1"),
    "2": simple("2"),
    "3": simple("3"),
    "4": simple("4"),
    "5": simple("5"),
    "6": simple("6"),
    "7": simple("7"),
    "8": simple("8"),
    "9": simple("9"),
    // For rational exponents, `\^` pushes the exponent up higher than `^`.
    // MathJax raises it with `\raise`; until math-blocks can, it's a plain
    // superscript.
    "^": {template: "^{#1}", args: 1},
};

/**
 * All of KA's macros, with the color macros drawing in the given colors.
 */
export function getMacros(
    colors: MathColors = KA_MATH_COLORS,
): Record<string, MacroDefinition> {
    const macros: Record<string, MacroDefinition> = {...baseMacros};
    for (const [name, color] of Object.entries(colorMacros)) {
        macros[name] = {template: `\\textcolor{${colors[color]}}{#1}`, args: 1};
    }
    return macros;
}
