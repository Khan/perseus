import {
    generateNumericInputExamples,
    normalizeNumericInputCorrectAnswerForms,
    shouldShowNumericInputExamples,
} from "./numeric-input-examples";

import type {NumericInputExampleStrings} from "./numeric-input-examples";
import type {PerseusNumericInputWidgetOptions} from "../../data-schema";

const strings: NumericInputExampleStrings = {
    integerExample: "integer",
    properExample: "proper",
    simplifiedProperExample: "simplified proper",
    improperExample: "improper",
    simplifiedImproperExample: "simplified improper",
    mixedExample: "mixed",
    decimalExample: "decimal",
    percentExample: "percent",
    piExample: "pi",
    yourAnswer: "should be",
    yourAnswerCanBe: "can be",
};

describe("generateNumericInputExamples", () => {
    it("returns no examples when no forms are given", () => {
        // Arrange, Act
        const result = generateNumericInputExamples([], strings);

        // Assert
        expect(result).toEqual([]);
    });

    it("lists each form once, after 'can be' for several forms", () => {
        // Arrange
        const forms = [
            {name: "improper", simplify: "required"},
            {name: "mixed", simplify: "required"},
            {name: "improper", simplify: "optional"},
        ] as const;

        // Act
        const result = generateNumericInputExamples(forms, strings);

        // Assert
        expect(result).toEqual(["can be", "simplified improper", "mixed"]);
    });
});

describe("shouldShowNumericInputExamples", () => {
    it("returns false when every form is accepted", () => {
        // Arrange
        const forms = (
            [
                "integer",
                "proper",
                "improper",
                "mixed",
                "decimal",
                "percent",
                "pi",
            ] as const
        ).map((name) => ({name, simplify: "optional" as const}));

        // Act
        const result = shouldShowNumericInputExamples(forms);

        // Assert
        expect(result).toBe(false);
    });

    it("returns true when some forms are left out", () => {
        // Arrange, Act
        const result = shouldShowNumericInputExamples([
            {name: "decimal", simplify: "optional"},
        ]);

        // Assert
        expect(result).toBe(true);
    });
});

describe("normalizeNumericInputCorrectAnswerForms", () => {
    it("takes the forms of correct answers only, in example order", () => {
        // Arrange
        const answers: PerseusNumericInputWidgetOptions["answers"] = [
            {
                status: "wrong",
                message: "",
                value: 1,
                simplify: "required",
                strict: false,
                maxError: null,
                answerForms: ["integer"],
            },
            {
                status: "correct",
                message: "",
                value: 2,
                simplify: "optional",
                strict: false,
                maxError: null,
                answerForms: ["decimal", "proper"],
            },
        ];

        // Act
        const result = normalizeNumericInputCorrectAnswerForms(answers);

        // Assert
        expect(result).toEqual([
            {name: "proper", simplify: "optional"},
            {name: "decimal", simplify: "optional"},
        ]);
    });
});
