/**
 * The single table of named functions (trig, inverse trig and hyperbolic).
 * The lexer, evaluator, printers, code generator and `expand` all read it.
 */

/** How `expand` rewrites a function, as numerator / denominator. */
export type TrigExpansion =
    | {kind: "self"}
    | {
          kind: "ratio";
          numerator: "sin" | "cos" | "sinh" | "cosh" | 1;
          denominator: "sin" | "cos" | "sinh" | "cosh";
      };

export type TrigFunction = {
    /** Which token the plain name lexes as (`sin` vs `arcsin`). */
    plainToken: "TRIG" | "TRIGINV" | null;
    /**
     * The name the LaTeX command (`\sin`) lexes as, or null when there is no
     * LaTeX command. It differs from the function's own name only for
     * `\coth`, which the old lexer turned into `tanh`; kept for parity.
     */
    latexLexesAs: string | null;
    eval: (arg: number) => number;
    /** A prefix closed by `"))"`, or a function of the argument's code. */
    codegen: string | ((arg: string) => string);
    tex: string;
    /** Inverse functions don't expand, so they expand to themselves. */
    expand: TrigExpansion;
};

function hyperbolic(sign: "+" | "-", arg: string): string {
    return "(Math.exp(" + arg + ") " + sign + " Math.exp(-(" + arg + ")))";
}

export const trigFunctions: Record<string, TrigFunction> = {
    sin: {
        plainToken: "TRIG",
        latexLexesAs: "sin",
        eval: Math.sin,
        codegen: "Math.sin((",
        tex: "\\sin",
        expand: {kind: "self"},
    },
    cos: {
        plainToken: "TRIG",
        latexLexesAs: "cos",
        eval: Math.cos,
        codegen: "Math.cos((",
        tex: "\\cos",
        expand: {kind: "self"},
    },
    tan: {
        plainToken: "TRIG",
        latexLexesAs: "tan",
        eval: Math.tan,
        codegen: "Math.tan((",
        tex: "\\tan",
        expand: {kind: "ratio", numerator: "sin", denominator: "cos"},
    },
    csc: {
        plainToken: "TRIG",
        latexLexesAs: "csc",
        eval: (arg) => 1 / Math.sin(arg),
        codegen: "(1/Math.sin(",
        tex: "\\csc",
        expand: {kind: "ratio", numerator: 1, denominator: "sin"},
    },
    sec: {
        plainToken: "TRIG",
        latexLexesAs: "sec",
        eval: (arg) => 1 / Math.cos(arg),
        codegen: "(1/Math.cos(",
        tex: "\\sec",
        expand: {kind: "ratio", numerator: 1, denominator: "cos"},
    },
    cot: {
        plainToken: "TRIG",
        latexLexesAs: "cot",
        eval: (arg) => 1 / Math.tan(arg),
        codegen: "(1/Math.tan(",
        tex: "\\cot",
        expand: {kind: "ratio", numerator: "cos", denominator: "sin"},
    },
    arcsin: {
        plainToken: "TRIGINV",
        latexLexesAs: "arcsin",
        eval: Math.asin,
        codegen: "Math.asin((",
        tex: "\\arcsin",
        expand: {kind: "self"},
    },
    arccos: {
        plainToken: "TRIGINV",
        latexLexesAs: "arccos",
        eval: Math.acos,
        codegen: "Math.acos((",
        tex: "\\arccos",
        expand: {kind: "self"},
    },
    arctan: {
        plainToken: "TRIGINV",
        latexLexesAs: "arctan",
        eval: Math.atan,
        codegen: "Math.atan((",
        tex: "\\arctan",
        expand: {kind: "self"},
    },
    arccsc: {
        plainToken: "TRIGINV",
        latexLexesAs: "arccsc",
        eval: (arg) => Math.asin(1 / arg),
        codegen: "Math.asin(1/(",
        tex: "\\operatorname{arccsc}",
        expand: {kind: "self"},
    },
    arcsec: {
        plainToken: "TRIGINV",
        latexLexesAs: "arcsec",
        eval: (arg) => Math.acos(1 / arg),
        codegen: "Math.acos(1/(",
        tex: "\\operatorname{arcsec}",
        expand: {kind: "self"},
    },
    arccot: {
        plainToken: "TRIGINV",
        latexLexesAs: "arccot",
        eval: (arg) => Math.atan(1 / arg),
        codegen: "Math.atan(1/(",
        tex: "\\operatorname{arccot}",
        expand: {kind: "self"},
    },
    sinh: {
        plainToken: "TRIG",
        latexLexesAs: "sinh",
        eval: (arg) => (Math.exp(arg) - Math.exp(-arg)) / 2,
        codegen: (arg) => "(" + hyperbolic("-", arg) + " / 2)",
        tex: "\\sinh",
        expand: {kind: "self"},
    },
    cosh: {
        plainToken: "TRIG",
        latexLexesAs: "cosh",
        eval: (arg) => (Math.exp(arg) + Math.exp(-arg)) / 2,
        codegen: (arg) => "(" + hyperbolic("+", arg) + " / 2)",
        tex: "\\cosh",
        expand: {kind: "self"},
    },
    tanh: {
        plainToken: "TRIG",
        latexLexesAs: "tanh",
        eval: (arg) =>
            (Math.exp(arg) - Math.exp(-arg)) / (Math.exp(arg) + Math.exp(-arg)),
        codegen: (arg) =>
            "(" + hyperbolic("-", arg) + " / " + hyperbolic("+", arg) + ")",
        tex: "\\tanh",
        expand: {kind: "ratio", numerator: "sinh", denominator: "cosh"},
    },
    csch: {
        plainToken: "TRIG",
        latexLexesAs: "csch",
        eval: (arg) => 2 / (Math.exp(arg) - Math.exp(-arg)),
        codegen: (arg) => "(2 / " + hyperbolic("-", arg) + ")",
        tex: "\\csch",
        expand: {kind: "ratio", numerator: 1, denominator: "sinh"},
    },
    sech: {
        plainToken: "TRIG",
        latexLexesAs: "sech",
        eval: (arg) => 2 / (Math.exp(arg) + Math.exp(-arg)),
        codegen: (arg) => "(2 / " + hyperbolic("+", arg) + ")",
        tex: "\\sech",
        expand: {kind: "ratio", numerator: 1, denominator: "cosh"},
    },
    coth: {
        plainToken: "TRIG",
        // A known bug, kept for parity until Phase 10: `\coth` lexes as tanh.
        latexLexesAs: "tanh",
        eval: (arg) =>
            (Math.exp(arg) + Math.exp(-arg)) / (Math.exp(arg) - Math.exp(-arg)),
        codegen: (arg) =>
            "(" + hyperbolic("+", arg) + " / " + hyperbolic("-", arg) + ")",
        tex: "\\coth",
        expand: {kind: "ratio", numerator: "cosh", denominator: "sinh"},
    },
};

/**
 * Looks up a function by name. Like the old KAS, an unknown name (such as
 * `arcsinh`) is an error only when something needs the definition.
 */
export function getTrigFunction(type: string): TrigFunction {
    if (!Object.prototype.hasOwnProperty.call(trigFunctions, type)) {
        throw new TypeError("Unknown function: " + type);
    }
    return trigFunctions[type];
}

export function isInverseTrig(type: string): boolean {
    return type.indexOf("arc") === 0;
}
