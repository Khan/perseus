import {float, int, mul, pow, unit} from "../ast/nodes";

import {getDerivedUnit, isBaseUnit, siPrefixes} from "./tables";
import {parseUnitValue} from "./unit-parser";

import type {UnitSpec} from "./unit-parser";
import type {ExprNode, MulNode, PowNode} from "../ast/nodes";

export type UnitParseResult =
    | {
          parsed: true;
          type: "unitMagnitude";
          unit: MulNode | PowNode;
          expr: MulNode;
          coefficient: string;
      }
    | {parsed: true; type: "unitStandalone"; unit: MulNode | PowNode}
    | {parsed: false; error: string};

/**
 * Replaces a unit prefix with a multiplication where there is one, e.g.
 * "kg" -> 10^3 * g. The first prefix in table order wins, so "dam" reads
 * as d + "am" (and fails), not da + "m", as it did in the old KAS.
 */
export function unprefixify(symbol: string): ExprNode {
    if (isBaseUnit(symbol) || getDerivedUnit(symbol) !== undefined) {
        return unit(symbol);
    }

    const prefix = Object.keys(siPrefixes).find((p) => symbol.startsWith(p));
    if (prefix === undefined) {
        return unit(symbol);
    }

    // Only base units and derived units that allow prefixes take one.
    const base = symbol.slice(prefix.length);
    if (isBaseUnit(base) || getDerivedUnit(base)?.prefixes === true) {
        return mul([siPrefixes[prefix], unit(base)]);
    }
    throw new Error(base + " does not allow prefixes");
}

function unitPower(spec: UnitSpec, sign: 1 | -1): PowNode {
    return pow(unprefixify(spec.name), int(sign * spec.pow));
}

/** Parses a value tagged with units, such as "5.3x10^5 kg m / s^2". */
export function unitParse(input: string): UnitParseResult {
    try {
        const result = parseUnitValue(input);
        const powers = [
            ...result.unit.num.map((spec) => unitPower(spec, 1)),
            ...(result.unit.denom ?? []).map((spec) => unitPower(spec, -1)),
        ];
        // A single power stands alone, as flattening the product did.
        const unitExpr = powers.length === 1 ? powers[0] : mul(powers);

        if (result.type === "unitStandalone") {
            return {parsed: true, type: result.type, unit: unitExpr};
        }
        return {
            parsed: true,
            type: result.type,
            unit: unitExpr,
            expr: mul([float(+result.magnitude), ...powers]),
            coefficient: result.magnitude,
        };
    } catch (e) {
        return {
            parsed: false,
            error: e instanceof Error ? e.message : String(e),
        };
    }
}
