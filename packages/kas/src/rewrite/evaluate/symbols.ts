import {assertNever, children, isNum} from "../ast/traversal";
import {prettyPrint} from "../print/print";

import type {Node} from "../ast/nodes";

function sortedUnique(names: string[]): string[] {
    return [...new Set(names)].sort();
}

/**
 * The variables in the expression, sorted, including function names unless
 * `excludeFunc` is set. Function names nested inside a function's argument
 * are always included, as they were in the old KAS.
 */
export function getVars(node: Node, excludeFunc?: boolean): string[] {
    switch (node.kind) {
        case "func": {
            const argVars = getVars(node.arg);
            return excludeFunc
                ? argVars
                : sortedUnique([...argVars, node.symbol]);
        }
        case "var":
            return [prettyPrint(node)];
        default:
            return sortedUnique(
                children(node).flatMap((child) => getVars(child, excludeFunc)),
            );
    }
}

/** The constants in the expression, sorted. */
export function getConsts(node: Node): string[] {
    if (node.kind === "const") {
        return [node.symbol];
    }
    return sortedUnique(children(node).flatMap(getConsts));
}

export type UnitPower = {unit: string; pow: number};

/** The units in the expression with their powers, unsorted except in products. */
export function getUnits(node: Node): UnitPower[] {
    switch (node.kind) {
        case "unit":
            return [{unit: node.symbol, pow: 1}];
        case "mul":
            return node.terms
                .flatMap(getUnits)
                .sort((a, b) => a.unit.localeCompare(b.unit));
        case "pow": {
            // Exponents in units should always be integers; anything else
            // multiplies out to NaN, as it did in the old KAS.
            const n = isNum(node.exp) ? node.exp.n : NaN;
            return getUnits(node.base).map(({unit, pow}) => ({
                unit,
                pow: pow * n,
            }));
        }
        case "add":
        case "log":
        case "trig":
        case "abs":
        case "func":
        case "eq":
        case "var":
        case "const":
        case "rational":
        case "int":
        case "float":
            return children(node).flatMap(getUnits);
        default:
            return assertNever(node);
    }
}
