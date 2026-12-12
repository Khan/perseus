import {KhanMath} from "@khanacademy/kmath";
import {
    findCommonFractions,
    findPrecision,
    generateNumericInputExamples,
    normalizeNumericInputCorrectAnswerForms,
    shouldShowNumericInputExamples,
    unionNumericInputAnswerForms,
    getNumericInputCorrectUserInput,
    getNumericInputStartUserInput,
} from "@khanacademy/perseus-core";

import type {PerseusStrings} from "../../strings";
import type {
    MathFormat,
    PerseusNumericInputAnswerForm,
    PerseusNumericInputWidgetOptions,
    PerseusNumericInputUserInput,
} from "@khanacademy/perseus-core";

// The examples live in perseus-core, so that Perseus Native shows the same
// ones.
export function generateExamples(
    answerForms: readonly PerseusNumericInputAnswerForm[],
    strings: PerseusStrings,
): ReadonlyArray<string> {
    return generateNumericInputExamples(answerForms, strings);
}

export const shouldShowExamples = shouldShowNumericInputExamples;
export const unionAnswerForms = unionNumericInputAnswerForms;

export function normalizeCorrectAnswerForms(
    answers: PerseusNumericInputWidgetOptions["answers"],
): ReadonlyArray<PerseusNumericInputAnswerForm> {
    return normalizeNumericInputCorrectAnswerForms(answers);
}

/**
 * @deprecated and likely a very broken API
 * [LEMS-3185] do not trust serializedState
 */
export function getUserInputFromSerializedState(
    serializedState: any,
): PerseusNumericInputUserInput {
    return {
        currentValue: serializedState.currentValue,
    };
}

export function getOneCorrectAnswerFromRubric(
    rubric: PerseusNumericInputWidgetOptions,
): string | null | undefined {
    const correctAnswers = rubric.answers.filter(
        (answer) => answer.status === "correct",
    );
    const answerStrings = correctAnswers.map((answer) => {
        // Either get the first answer form or default to decimal
        const format: MathFormat =
            answer.answerForms && answer.answerForms[0]
                ? answer.answerForms[0]
                : "decimal";

        let answerString = KhanMath.toNumericString(answer.value!, format);
        if (answer.maxError) {
            answerString +=
                " ± " + KhanMath.toNumericString(answer.maxError, format);
        }
        return answerString;
    });
    if (answerStrings.length === 0) {
        return;
    }
    return answerStrings[0];
}

// The start and correct user input live in perseus-core, so that every
// renderer shares them.
export {
    findCommonFractions,
    findPrecision,
    getNumericInputStartUserInput as getStartUserInput,
    getNumericInputCorrectUserInput as getCorrectUserInput,
};
