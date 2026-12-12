import type {
    PerseusNumericInputAnswerForm,
    PerseusNumericInputWidgetOptions,
} from "../../data-schema";

/**
 * The strings the numeric input's examples are made of. Web Perseus's
 * `PerseusStrings` has them, and Perseus Native passes its own.
 */
export type NumericInputExampleStrings = {
    integerExample: string;
    properExample: string;
    simplifiedProperExample: string;
    improperExample: string;
    simplifiedImproperExample: string;
    mixedExample: string;
    decimalExample: string;
    percentExample: string;
    piExample: string;
    yourAnswer: string;
    yourAnswerCanBe: string;
};

/**
 * The example for each answer form, depending on whether the content
 * creator requires the answer to be simplified. The key order is the order
 * examples are listed in.
 */
const exampleForForm: {
    [name in PerseusNumericInputAnswerForm["name"]]: (
        form: PerseusNumericInputAnswerForm,
        strings: NumericInputExampleStrings,
    ) => string;
} = {
    integer: (form, strings) => strings.integerExample,
    proper: (form, strings) =>
        form.simplify === "optional"
            ? strings.properExample
            : strings.simplifiedProperExample,
    improper: (form, strings) =>
        form.simplify === "optional"
            ? strings.improperExample
            : strings.simplifiedImproperExample,
    mixed: (form, strings) => strings.mixedExample,
    decimal: (form, strings) => strings.decimalExample,
    percent: (form, strings) => strings.percentExample,
    pi: (form, strings) => strings.piExample,
};

/** The forms in a list, without repeats, keeping the first of each. */
function getUniqueAnswerForms(
    list: readonly PerseusNumericInputAnswerForm[],
): PerseusNumericInputAnswerForm[] {
    const foundForms = new Set<string>();
    return list.filter((form) => {
        if (foundForms.has(form.name)) {
            return false;
        }
        foundForms.add(form.name);
        return true;
    });
}

/**
 * Generates the examples of how to write an answer for the current
 * question, shown to the learner beside the input. The first line is
 * "Your answer should be" or "Your answer can be".
 */
export function generateNumericInputExamples(
    answerForms: readonly PerseusNumericInputAnswerForm[],
    strings: NumericInputExampleStrings,
): ReadonlyArray<string> {
    // With no answer forms, there's nothing to show.
    if (answerForms.length === 0) {
        return [];
    }
    const uniqueForms = getUniqueAnswerForms(answerForms);
    const examples = uniqueForms.map((form) =>
        exampleForForm[form.name](form, strings),
    );
    const yourAnswerText =
        uniqueForms.length > 1 ? strings.yourAnswerCanBe : strings.yourAnswer;
    return [yourAnswerText, ...examples];
}

/**
 * Whether to show examples of the answer forms. They aren't shown when no
 * forms are given, or when every form is accepted.
 */
export function shouldShowNumericInputExamples(
    answerForms: readonly PerseusNumericInputAnswerForm[],
): boolean {
    if (answerForms.length === 0) {
        return false;
    }
    const formCount = getUniqueAnswerForms(answerForms).length;
    return formCount < Object.keys(exampleForForm).length;
}

/**
 * Takes lists of answer forms and returns the forms in all of them, once
 * each, in the order the examples are listed in.
 */
export function unionNumericInputAnswerForms(
    answerFormsList: ReadonlyArray<
        ReadonlyArray<PerseusNumericInputAnswerForm>
    >,
): ReadonlyArray<PerseusNumericInputAnswerForm> {
    const uniqueForms = getUniqueAnswerForms(answerFormsList.flat());
    const order = Object.keys(exampleForForm);
    return uniqueForms.sort(
        (a, b) => order.indexOf(a.name) - order.indexOf(b.name),
    );
}

/**
 * The answer forms of the correct answers, for the examples.
 */
export function normalizeNumericInputCorrectAnswerForms(
    answers: PerseusNumericInputWidgetOptions["answers"] | undefined,
): ReadonlyArray<PerseusNumericInputAnswerForm> {
    // Restored serialized state has no answers.
    // TODO(LEMS-3185): remove serialized state logic
    if (answers == null) {
        return [];
    }
    return unionNumericInputAnswerForms(
        answers
            .filter((answer) => answer.status === "correct")
            .map((answer) =>
                (answer.answerForms ?? []).map((name) => ({
                    simplify: answer.simplify,
                    name,
                })),
            ),
    );
}
