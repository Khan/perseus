import {nodeOf, wrap, wrapPower, wrapProduct} from "./api/expr";
import {compare as compareNodes} from "./compare/compare";
import {parse as parseNode} from "./parse/parse";
import {unitParse as unitParseNodes} from "./units/unit-parse";

import type {Expression, Mul, Pow} from "./api/expr";
import type {ParseOptions} from "./parse/parse";
import type {CompareOptions, CompareResult} from "./types";

export {libVersion} from "../version";
export {Eq, Float, Int, Mul, Pow, Rational, Unit, Var} from "./api/expr";
export type {Expression} from "./api/expr";
export type {CompareOptions, CompareResult} from "./types";

/**
 * A failed parse. `expr` exists only in the type, as `never`: code that
 * reads it without checking `parsed` (as the old untyped result allowed)
 * still compiles, but gets nothing usable. At runtime the object is
 * `{parsed: false, error}`, as before.
 */
class ParseFailure {
    readonly parsed = false as const;
    readonly error: string;
    declare readonly expr: never;

    constructor(error: string) {
        this.error = error;
    }
}

type ParseResult =
    | {parsed: true; expr: Expression; error?: undefined}
    | ParseFailure;

/** Parses an expression or equation. "i" is never a function name. */
export function parse(input: string, options?: ParseOptions): ParseResult {
    const result = parseNode(input, options);
    return result.parsed
        ? {parsed: true, expr: wrap(result.expr)}
        : new ParseFailure(result.error);
}

/**
 * A failed unit parse; see `ParseFailure` for why it has `expr`, `unit` and
 * `coefficient`.
 */
class UnitParseFailure {
    readonly parsed = false as const;
    readonly error: string;
    declare readonly expr: never;
    declare readonly unit: never;
    declare readonly coefficient: never;

    constructor(error: string) {
        this.error = error;
    }
}

/**
 * A unit without a magnitude. Like `UnitParseFailure`, it has a `never`
 * `coefficient` in the type only, so unchecked reads still compile.
 */
class StandaloneUnit {
    readonly parsed = true as const;
    readonly unit: Mul | Pow;
    readonly type = "unitStandalone" as const;
    declare readonly expr?: undefined;
    declare readonly coefficient: never;

    constructor(unit: Mul | Pow) {
        this.unit = unit;
    }
}

type UnitParseResult =
    | {
          parsed: true;
          type: "unitMagnitude";
          unit: Mul | Pow;
          expr: Mul;
          coefficient: string;
      }
    | StandaloneUnit
    | UnitParseFailure;

/** Parses a value tagged with units, such as "5.3x10^5 kg m / s^2". */
export function unitParse(input: string): UnitParseResult {
    const result = unitParseNodes(input);
    if (!result.parsed) {
        return new UnitParseFailure(result.error);
    }
    const unit =
        result.unit.kind === "mul"
            ? wrapProduct(result.unit)
            : wrapPower(result.unit);
    if (result.type === "unitStandalone") {
        return new StandaloneUnit(unit);
    }
    return {
        parsed: true,
        unit,
        expr: wrapProduct(result.expr),
        coefficient: result.coefficient,
        type: result.type,
    };
}

/**
 * Compares two parsed expressions: semantically, then optionally for form
 * and for whether the first is simplified.
 */
export function compare(
    expr1: Expression,
    expr2: Expression,
    options: CompareOptions = {},
): CompareResult {
    return compareNodes(nodeOf(expr1), nodeOf(expr2), options);
}
