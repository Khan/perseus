import {createRunState, runCase} from "./run";

import type {Mismatch} from "./run";

const compare = rs.hoisted(() => rs.fn());

rs.mock("../src/rewrite/compare/compare", () => ({compare}));

function runAgainstItself(value: string): Mismatch[] {
    const mismatches: Mismatch[] = [];
    const state = createRunState((mismatch) => mismatches.push(mismatch));
    runCase(state, {
        kind: "expression",
        location: "file#0 [expression 1]",
        forms: [{value, form: false, simplify: false}],
        functions: [],
    });
    return mismatches.filter((mismatch) => mismatch.inputs[0] === value);
}

describe("compare mismatches", () => {
    beforeEach(() => {
        compare.mockReset();
    });

    test("are hard when every seed gives a different result", () => {
        // Arrange
        compare.mockReturnValue({equal: false, message: null});

        // Act
        const mismatches = runAgainstItself("x");

        // Assert
        expect(mismatches).toEqual([
            {
                operation: "compare",
                inputs: ["x", "x"],
                options: '[{"functions":[]},{"form":false,"simplify":false}]',
                oldResult: "true null",
                newResult: "false null",
                category: "hard",
                location: "file#0 [expression 1]",
            },
        ]);
    });

    test("are nondeterministic when only some seeds differ", () => {
        // Arrange
        compare
            .mockReturnValueOnce({equal: true, message: null})
            .mockReturnValue({equal: false, message: null});

        // Act
        const mismatches = runAgainstItself("x");

        // Assert
        expect(mismatches.map((mismatch) => mismatch.category)).toEqual([
            "nondeterministic",
        ]);
    });

    test("are reported when only one implementation throws", () => {
        // Arrange
        compare.mockImplementation(() => {
            throw new Error("only new throws");
        });

        // Act
        const mismatches = runAgainstItself("x");

        // Assert
        expect(mismatches.map((mismatch) => mismatch.newResult)).toEqual([
            "threw",
        ]);
    });
});
