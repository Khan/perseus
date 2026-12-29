import {Old, oldParseResult} from "../__testutils__/old-kas";
import {outcome} from "../__testutils__/outcome";
import {expectParity} from "../__testutils__/registered";
import {testInputs} from "../__testutils__/test-inputs";
import * as KAS from "../index";

import type {Expression} from "./expr";
import type {AbOperation} from "../behavior-changes";

function parsed(input: string, functions?: string[]): Expression {
    const result = KAS.parse(input, {functions});
    if (!result.parsed) {
        throw new Error("couldn't parse " + input);
    }
    return result.expr;
}

describe("parse", () => {
    test("returns the old shape for a failure", () => {
        // Arrange, Act
        const result = KAS.parse("x+");

        // Assert
        expect(result).toEqual(Old.parse("x+"));
        expect(Object.keys(result)).toEqual(["parsed", "error"]);
    });

    test("returns instances of the public classes", () => {
        // Arrange, Act
        const product = parsed("2x");
        const int = parsed("2");

        // Assert
        expect(product).toBeInstanceOf(KAS.Mul);
        expect(int).toBeInstanceOf(KAS.Int);
        expect(int).toBeInstanceOf(KAS.Rational);
    });

    test("names nodes in repr without relying on class names", () => {
        // Arrange
        const product = parsed("2x");

        // Act
        const result = product.repr();

        // Assert
        expect(product.constructor.name).not.toBe("Mul");
        expect(result).toBe("Mul(2,Var(x))");
    });
});

describe("unitParse", () => {
    test.each(["5 kg m / s^2", "kg", "5 qq/", "5 dam"])(
        "returns the old shape for %j",
        (input) => {
            // Arrange
            const old = Old.unitParse(input);

            // Act
            const result = KAS.unitParse(input);

            // Assert
            expect(Object.keys(result)).toEqual(Object.keys(old));
            expect(result.parsed && result.unit.print()).toEqual(
                old.parsed && old.unit?.print(),
            );
        },
    );
});

describe("constructors", () => {
    test("take a product's terms as an array or as arguments", () => {
        // Arrange
        const x = new KAS.Var("x");
        const two = new KAS.Int(2);

        // Act
        const fromArray = new KAS.Mul([two, x]);
        const fromArgs = new KAS.Mul(two, x);

        // Assert
        expect(fromArray.print()).toBe("2*x");
        expect(fromArgs.print()).toBe("2*x");
    });

    test("build every public node kind", () => {
        // Arrange, Act
        const nodes = [
            new KAS.Pow(new KAS.Var("x"), new KAS.Float(0.5)),
            new KAS.Eq(new KAS.Var("y"), "<", new KAS.Rational(3, -4)),
            new KAS.Unit("kg"),
        ];

        // Assert
        expect(nodes.map((n) => n.print())).toEqual([
            "x^(0.5)",
            "y<-3/4",
            "kg",
        ]);
    });

    test("keep a fraction's sign in the numerator", () => {
        // Arrange, Act
        const fraction = new KAS.Rational(3, -4);

        // Assert
        expect([fraction.n, fraction.d]).toEqual([-3, 4]);
    });

    test("throw for an equation inside an expression", () => {
        // Arrange
        const equation = new KAS.Eq(new KAS.Var("y"), "=", new KAS.Int(1));

        // Act, Assert
        expect(() => new KAS.Mul(equation, new KAS.Int(2))).toThrow(TypeError);
    });
});

/** A node argument as its repr; anything else as itself. */
function describeArg(arg: unknown): unknown {
    if (typeof arg !== "object" || arg === null) {
        return arg;
    }
    const repr: unknown = Reflect.get(arg, "repr");
    if (typeof repr !== "function") {
        throw new Error("not a node");
    }
    const result: unknown = Reflect.apply(repr, arg, []);
    return result;
}

describe("args", () => {
    test.each([
        "x+y",
        "x^2",
        "log_2(x)",
        "sin(x)",
        "abs(x)",
        "y=x",
        "f(x)",
        "x_1",
        "pi",
        "1/2",
        "2.5",
    ])("lists the arguments of %j like the old KAS", (input) => {
        // Arrange
        const expr = parsed(input, ["f"]);
        const old = Old.parse(input, {functions: ["f"]}).expr;

        // Act
        const result = expr.args().map(describeArg);

        // Assert
        expect(result).toEqual(old.args().map(describeArg));
    });

    test("lists the arguments of a fraction and a unit", () => {
        // Arrange, Act, Assert
        expect(new KAS.Rational(1, 2).args()).toEqual([1, 2]);
        expect(new KAS.Unit("m").args()).toEqual(["m"]);
    });
});

describe("methods", () => {
    test("throw the old error for evaluating an equation", () => {
        // Arrange
        const equation = parsed("y=x");

        // Act, Assert
        expect(() => equation.eval()).toThrow(
            "Abstract method - must override for expr: y=x",
        );
        expect(() => equation.compile()).toThrow(
            "Abstract method - must override for expr: y=x",
        );
    });

    test("throw for equation methods on an expression", () => {
        // Arrange
        const expr = parsed("x");

        // Act, Assert
        expect(() => expr.asExpr()).toThrow(TypeError);
        expect(() =>
            expr.solveLinearEquationForVariable(new KAS.Var("x")),
        ).toThrow(TypeError);
    });

    test("throw for solving for something other than a variable", () => {
        // Arrange
        const equation = parsed("y=2x");

        // Act, Assert
        expect(() =>
            Reflect.apply(equation.solveLinearEquationForVariable, equation, [
                parsed("2"),
            ]),
        ).toThrow(TypeError);
    });

    test("find the GCD with equations like the old KAS", () => {
        // Arrange
        const equation = parsed("y=x");
        const expr = parsed("x");

        // Act
        const result = [
            equation.findGCD(equation).print(),
            equation.findGCD(expr).print(),
            expr.findGCD(equation).print(),
        ];

        // Assert
        const old = Old.parse("y=x").expr;
        const oldExpr = Old.parse("x").expr;
        expect(result).toEqual([
            old.findGCD(old).print(),
            old.findGCD(oldExpr).print(),
            oldExpr.findGCD(old).print(),
        ]);
    });
});

describe("compare", () => {
    test("throws for something that isn't a KAS expression", () => {
        // Arrange, Act, Assert
        expect(() => Reflect.apply(KAS.compare, undefined, [{}, {}])).toThrow(
            "Not a KAS expression",
        );
    });
});

const facadeOperations: AbOperation[] = [
    "print",
    "tex",
    "getVars",
    "getConsts",
    "isSimplified",
    "eval",
];

/** The harness operation for a checked method; `simplify` shows as repr. */
function operationOf(method: string): AbOperation {
    const operation = facadeOperations.find((name) => name === method);
    return operation ?? "repr";
}

describe("the facade matches the old KAS", () => {
    test.each(testInputs)("%j", (input) => {
        // Arrange
        const options = {functions: ["f", "g", "h"]};
        const old = oldParseResult(input, options);
        const result = KAS.parse(input, options);
        if (!old.parsed || !result.parsed) {
            expect(result.parsed).toBe(old.parsed);
            return;
        }
        const oldExpr = old.expr;
        const expr = result.expr;

        // Act
        const actual = {
            print: expr.print(),
            tex: outcome(() => expr.tex()),
            getVars: expr.getVars(),
            getConsts: expr.getConsts(),
            isSimplified: outcome(() => expr.isSimplified()),
            simplify: outcome(() => expr.simplify().repr()),
            eval: outcome(() => expr.eval({x: 2, y: -3, f: "x^2"}, options)),
        };
        const expected = {
            print: oldExpr.print(),
            tex: outcome(() => oldExpr.tex()),
            getVars: oldExpr.getVars(),
            getConsts: oldExpr.getConsts(),
            isSimplified: outcome(() => oldExpr.isSimplified()),
            simplify: outcome(() => oldExpr.simplify().repr()),
            eval: outcome(() => {
                const value: unknown = Reflect.apply(oldExpr.eval, oldExpr, [
                    {x: 2, y: -3, f: "x^2"},
                    options,
                ]);
                return typeof value === "number" || value === undefined
                    ? value
                    : NaN;
            }),
        };

        // Assert
        for (const operation of Object.keys(actual)) {
            expectParity(
                operationOf(operation),
                [input],
                options,
                Reflect.get(actual, operation),
                Reflect.get(expected, operation),
            );
        }
    });
});
