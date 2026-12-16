import {NumDiv, NumOne} from "../ast/constants";
import {int, mul, pow, unit} from "../ast/nodes";
import {parse} from "../parse/parse";

import type {ExprNode, MulNode, PowNode, UnitNode} from "../ast/nodes";

/*
 * Unit tables. Derived units are defined by strings that are parsed the
 * first time a unit is used, not at import time.
 */

/** The SI base units; kg is the SI base unit but g is used for consistency. */
export const baseUnits: string[] = ["m", "g", "s", "A", "K", "mol", "cd"];

function powerOfTen(n: number): PowNode {
    return pow(int(10), int(n));
}

export const siPrefixes: Record<string, ExprNode> = {
    a: powerOfTen(-18),
    f: powerOfTen(-15),
    p: powerOfTen(-12),
    n: powerOfTen(-9),
    u: powerOfTen(-6),
    m: powerOfTen(-3),
    c: powerOfTen(-2),
    d: powerOfTen(-1),
    da: int(10),
    h: powerOfTen(2),
    k: powerOfTen(3),
    M: powerOfTen(6),
    G: powerOfTen(9),
    T: powerOfTen(12),
    P: powerOfTen(15),
    E: powerOfTen(18),
    // http://en.wikipedia.org/wiki/Metric_prefix#.22Hella.22_prefix_proposal
    hella: powerOfTen(27),
};

type DerivedUnit = {
    /**
     * "<coefficient> | <units>": the coefficient is parsed by KAS, the units
     * are space-separated with an optional "/" before the denominator.
     */
    definition: string;
    /** Whether SI prefixes may be used with the unit. */
    prefixes: boolean;
};

function alias(definition: string, prefixes: boolean): DerivedUnit {
    return {definition, prefixes};
}

// This is a mapping of derived units (or different names for a unit) to their
// definitions. For example, an inch is defined as 0.0254 m.
//
// Definitions don't need to be in terms of base units. For example, tsp is
// defined in terms of tbsp (which is defined in terms of cup -> gal -> L ->
// m^3). However, units must get simpler. I.e. there's no loop checking.
//
// The definitions are kept exactly as the old KAS had them, mistakes
// included: "x 10^n" parses as a product with the variable x.
//
// Where possible, these units are taken from "The International System of
// Units (SI)" 8th edition (2006).
export const derivedUnits: Record<string, DerivedUnit> = {
    // mass
    // The atomic mass unit / dalton.
    Da: alias("1.6605388628 x 10^-24 | g", true),
    u: alias("| Da", false),

    // length
    meter: alias("| m", false),
    meters: alias("| m", false),
    in: alias("254 / 10000 | m", false),
    ft: alias("3048  / 10000 | m", false),
    yd: alias("9144  / 10000 | m", false),
    mi: alias("1609344 / 1000 | m", false),
    ly: alias("9.4607 x 10^15 | m", false),
    nmi: alias("1852 | m", false),
    Å: alias("10^-10 | m", false),
    pc: alias("3.0857 x 10^16 | m", false),

    // time
    min: alias("60 | s", false),
    hr: alias("3600 | s", false),
    sec: alias("| s", false),
    day: alias("86400 | s", false),
    wk: alias("604800 | s", false),
    fortnight: alias("14 | day", false),
    shake: alias("10^-8 | s", false),
    olympiad: alias("126200000 | s", false),

    // temperature
    "°C": alias("1 | K", false),
    "°F": alias("5/9 | K", false),
    "°R": alias("5/9 | K", false),

    // electric charge
    e: alias("1.6021765314 x 10^-19 | C", false),

    // speed
    c: alias("299792458 | m / s", false),
    kn: alias("514/1000 | m / s", false),
    kt: alias("| kn", false),
    knot: alias("| kn", false),

    // energy
    J: alias("| N m", true),
    BTU: alias("1060 | J", false),
    cal: alias("4184 / 1000 | J", true),
    eV: alias("1.602176514 x 10^-19 | J", true),
    erg: alias("10^−7 | J", true),

    // power
    W: alias("| J / s", true),
    "H-e": alias("80 | W", false),

    // force
    N: alias("1000 | g m / s s", true),
    // "lb": alias("4448 / 1000 | N", false),
    // 4.4482216152605
    lb: alias("4448221615 / 1000000000 | N", false),
    dyn: alias("10^-5 | N", false),

    // pressure
    Pa: alias("1 | N / m m m", true),
    bar: alias("10^5 | Pa", true),
    "㏔": alias("1/1000 | bar", false),
    "㍴": alias("| bar", false),
    atm: alias("101325 | Pa", false),
    Torr: alias("1/760 | atm", false),
    mmHg: alias("| Torr", false),

    // area
    ha: alias("10^4 | m m", false),
    b: alias("10^−28 | m m", true),
    barn: alias("| b", true),
    acre: alias("4046.87 | m m", false),
    skilodge: alias("10^-31 | m m", false),
    outhouse: alias("10^-34 | m m", false),
    shed: alias("10^-52 | m m", false),

    // volume
    L: alias("1/1000 | m m m", true),
    gal: alias("3785/1000 | L", true),
    cup: alias("1/16 | gal", false),
    qt: alias("1/4 | gal", false),
    quart: alias("| qt", false),
    p: alias("1/8 | gal", false),
    pt: alias("| p", false),
    pint: alias("| p", false),
    "fl oz": alias("1/8 | cup", false),
    "fl. oz.": alias("1/8 | cup", false),
    tbsp: alias("1/16 | cup", false),
    tsp: alias("1/3 | tbsp", false),

    // rotational
    // "rad":
    rev: alias("2 pi | rad", false),
    deg: alias("180 pi | rad", false),
    "°": alias("| deg", false),
    arcminute: alias("1/60 | deg", false),
    arcsec: alias("1/3600 | deg", false),

    // dimensionless
    // "B": alias("10 | dB", false), // XXX danger - logarithmic
    // "dB"
    // "nP"
    Hu: alias("1000 | dB", true),
    dozen: alias("12 |", false),
    // XXX
    mol: alias("6.0221412927 x 10^23 |", true),
    "%": alias("1/100 |", false),
    percent: alias("| %", false),
    ppm: alias("1/1000000 |", false),

    // electric / magnetic
    V: alias("1000 | g m m / s s C", true),
    C: alias("| A s", true),
    ampere: alias("| A", false),
    Ω: alias("| V / A", true),
    ohm: alias("| Ω", false),
    F: alias("| C / V", true),
    H: alias("| ohm s", true),
    T: alias("1000 | g / C s", true),
    Wb: alias("1000 | g m m / C s", true),

    // photometry
    lm: alias("pi x 10^4 | cd / m m", false),
    lx: alias("| lm / m m", false),
    nit: alias("| cd / m m", false),
    sb: alias("10^4 | cd / m m", false),
    stilb: alias("1 | sb", false),
    apostilb: alias("1 / pi x 10^(-4) | sb", false),
    blondel: alias("| apostilb", false),
    asb: alias("| apostilb", false),
    la: alias("| lm", false),
    Lb: alias("| lm", false),
    sk: alias("10^-7 | lm", false),
    skot: alias("| sk", false),
    bril: alias("10^-11 | lm", false),

    // other
    Hz: alias("| / s", true),
};

export function isBaseUnit(symbol: string): boolean {
    return baseUnits.includes(symbol);
}

export function getDerivedUnit(symbol: string): DerivedUnit | undefined {
    return Object.prototype.hasOwnProperty.call(derivedUnits, symbol)
        ? derivedUnits[symbol]
        : undefined;
}

const conversions = new Map<string, MulNode>();

function buildConversion(definition: string): MulNode {
    const [coefficientStr, unitsStr] = definition
        .split("|")
        .map((part) => part.trim());

    let coefficient: ExprNode = NumOne;
    if (coefficientStr !== "") {
        const result = parse(coefficientStr);
        if (!result.parsed || result.expr.kind === "eq") {
            // Every definition in the table parses to an expression.
            throw new Error("bad unit definition: " + definition);
        }
        coefficient = result.expr;
    }

    const [numerator, denominator] = unitsStr.split("/");
    const terms: ExprNode[] = [coefficient];
    for (const symbol of words(numerator)) {
        terms.push(unit(symbol));
    }
    for (const symbol of words(denominator)) {
        terms.push(pow(unit(symbol), NumDiv));
    }
    return mul(terms);
}

function words(str: string | undefined): string[] {
    return (str ?? "").split(" ").filter((word) => word !== "");
}

/** Replaces a derived unit with its definition. */
export function collectUnit(node: UnitNode): ExprNode {
    if (isBaseUnit(node.symbol)) {
        return node;
    }
    const derived = getDerivedUnit(node.symbol);
    if (derived === undefined) {
        throw new Error("could not understand unit: " + node.symbol);
    }
    const cached = conversions.get(node.symbol);
    if (cached !== undefined) {
        return cached;
    }
    const conversion = buildConversion(derived.definition);
    conversions.set(node.symbol, conversion);
    return conversion;
}
