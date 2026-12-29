import {Old, canonical, fromOld, isOldNode} from "../__testutils__/old-kas";
import {outcome} from "../__testutils__/outcome";
import {testInputs} from "../__testutils__/test-inputs";
import {eq, mul, variable} from "../ast/nodes";
import {compare} from "../compare/compare";
import {seededRng} from "../compare/random";
import {solveLinearEquationForVariable} from "../equation/equation";
import {simplify} from "../transform/simplify";

import {unitParse} from "./unit-parse";

import type {OldNode} from "../__testutils__/old-kas";
import type {Outcome} from "../__testutils__/outcome";
import type {ExprNode, Node} from "../ast/nodes";

/** Inputs that exercise each error and token of the unit grammar. */
const unitInputs = [
    "5 m",
    "5.3 kg m / s^2",
    "5.3x10^5 kg",
    "5.3 x 10^-5 kg",
    "5.3*10^5 kg",
    "5.3×10^5 kg",
    "5.3·10^5 kg",
    "5.3 ∙ 10 ^ 5 kg",
    "5.3⋅10^5 kg",
    "5 kg*m",
    "5 kg * m^2 / s s",
    "m/s",
    "kg",
    "5 °C",
    "5 ° F",
    "5 ℃",
    "5 ℉",
    "5 Å",
    "5 µm",
    "5 fl oz",
    "5 fl. oz.",
    "5 km",
    "5 dam",
    "5 hellam",
    "5 kmi",
    "5 mmHg",
    "5 kJ",
    "5 toString",
    "5 constructor",
    "",
    "5",
    "5.3",
    "-5 m",
    "5 m^-2",
    "5 m^2.5",
    "5 m^2x10^3",
    "5 m/",
    "5 m//s",
    "5 m/s/kg",
    "5 (m)",
    "5x10^ m",
    "5x10^- m",
    "5 m!",
    "5 m\n!",
    "5\nm/\n/s",
    "5 m^",
    "5 m^ m",
    "5 * m",
    "5 m *",
    "5 m * / s",
    "5.3 10 m",
    "5 m 5",
    "5 abcdefghijklmnopqrstuvwxyz",
    "5 abcdefghijklmnopqrstuvwxyz *",
    "5 m^ abcdefghijklmnopqrstuvwxyz",
    "5 m m m m m m m m m m m m m m m ( s",
];

type Comparable =
    | {
          parsed: true;
          type: string;
          unit: Node;
          expr?: Node;
          coefficient?: string;
      }
    | {parsed: false; error: string};

function oldUnitParse(input: string): Comparable {
    const result = Old.unitParse(input);
    if (!result.parsed) {
        return {parsed: false, error: String(result.error)};
    }
    const unit: unknown = result.unit;
    const expr: unknown = result.expr;
    if (!isOldNode(unit)) {
        throw new Error("no unit");
    }
    return {
        parsed: true,
        type: String(result.type),
        unit: fromOld(unit),
        ...(isOldNode(expr) ? {expr: fromOld(expr)} : {}),
        ...(result.coefficient === undefined
            ? {}
            : {coefficient: String(result.coefficient)}),
    };
}

function newUnitParse(input: string): Comparable {
    const result = unitParse(input);
    if (!result.parsed) {
        return result;
    }
    if (result.type === "unitStandalone") {
        return {...result, unit: canonical(result.unit)};
    }
    return {
        ...result,
        unit: canonical(result.unit),
        expr: canonical(result.expr),
    };
}

describe("unitParse", () => {
    test.each([...unitInputs, ...testInputs])(
        "parses %j like the old KAS",
        (input) => {
            // Arrange
            const expected = oldUnitParse(input);

            // Act
            const result = newUnitParse(input);

            // Assert
            expect(result).toEqual(expected);
        },
    );
});

const unitPairs: [string, string][] = [
    ["10 g", "0.01 kg"],
    ["9.8 kg m / s^2", "9.8 N"],
    ["9.8 m / s^2", "9.8 N / kg"],
    ["50 m", "50 A"],
    ["5000 mA", "5 A"],
    ["5 mA", "5 A"],
    ["9.8 kg m / s^2", "9.8 J"],
    ["9.8 kg m / s^2", "9.8 J/m"],
    ["mA", "A"],
    ["g", "kg"],
    ["kg m / s^2", "N"],
    ["m / s^2", "N / kg"],
    ["kg m / s^2", "m kg / s^2"],
    ["2.5 gal", "cup"],
    ["1 tsp", "cm^3"],
    ["1 dozen qt", "gal"],
    ["1 day", "sec"],
    ["5 x 10^5 N", "lb"],
    ["5 erg", "5 J"],
    ["5 rev", "5 deg"],
    ["5 kcal", "4184 J"],
];

function oldParsed(input: string): {unit: OldNode; expr?: OldNode} {
    const result = Old.unitParse(input);
    const unit: unknown = result.unit;
    const expr: unknown = result.expr;
    if (!isOldNode(unit)) {
        throw new Error("couldn't parse " + input);
    }
    return isOldNode(expr) ? {unit, expr} : {unit};
}

function newParsed(input: string): {unit: ExprNode; expr?: ExprNode} {
    const result = unitParse(input);
    if (!result.parsed) {
        throw new Error("couldn't parse " + input);
    }
    return result.type === "unitMagnitude"
        ? {unit: result.unit, expr: result.expr}
        : {unit: result.unit};
}

function oldCompare(
    a: () => OldNode,
    b: () => OldNode,
    seed: number,
): Outcome<unknown> {
    const spy = rs.spyOn(Math, "random").mockImplementation(seededRng(seed));
    try {
        return outcome(() => {
            const result: unknown = Reflect.apply(Old.compare, undefined, [
                a(),
                b(),
            ]);
            return result;
        });
    } finally {
        spy.mockRestore();
    }
}

function newCompare(
    a: () => Node,
    b: () => Node,
    seed: number,
): Outcome<unknown> {
    return outcome(() => {
        const {equal, message} = compare(a(), b(), {}, seededRng(seed));
        return {equal, message};
    });
}

describe("comparing values with units", () => {
    test.each(unitPairs)("compares %j and %j like the old KAS", (x, y) => {
        // Arrange
        const oldX = oldParsed(x);
        const oldY = oldParsed(y);
        const newX = newParsed(x);
        const newY = newParsed(y);
        const oldEquation =
            oldX.expr &&
            new Old.Eq(
                oldX.expr,
                "=",
                new Old.Mul(new Old.Var("x"), oldY.unit),
            );
        const newEquation =
            newX.expr && eq(newX.expr, "=", mul([variable("x"), newY.unit]));

        // Act
        const actual = {
            units: newCompare(
                () => newX.unit,
                () => newY.unit,
                1,
            ),
            simplified:
                newX.expr && newY.expr
                    ? newCompare(
                          () => simplify(newX.expr ?? newX.unit),
                          () => simplify(newY.expr ?? newY.unit),
                          2,
                      )
                    : null,
            solved: newEquation
                ? outcome(() =>
                      canonical(
                          solveLinearEquationForVariable(
                              newEquation,
                              variable("x"),
                          ),
                      ),
                  )
                : null,
        };
        const expected = {
            units: oldCompare(
                () => oldX.unit,
                () => oldY.unit,
                1,
            ),
            simplified:
                oldX.expr && oldY.expr
                    ? oldCompare(
                          () => (oldX.expr ?? oldX.unit).simplify(),
                          () => (oldY.expr ?? oldY.unit).simplify(),
                          2,
                      )
                    : null,
            solved: oldEquation
                ? outcome(() =>
                      fromOld(
                          oldEquation.solveLinearEquationForVariable(
                              new Old.Var("x"),
                          ),
                      ),
                  )
                : null,
        };

        // Assert
        expect(actual).toEqual(expected);
    });
});
