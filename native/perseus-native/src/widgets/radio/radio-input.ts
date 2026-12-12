import {
    getRadioChoiceDisplayOrder,
    usesNumCorrect,
} from "@khanacademy/perseus-core";

import {strings} from "../../strings";

import type {
    PerseusRadioUserInput,
    PerseusRadioWidgetOptions,
    RadioChoiceWithOriginalIndex,
} from "@khanacademy/perseus-core";

/**
 * The radio's choices in the order they're shown: the same order as the
 * web for the same problem number and widget position.
 */
export function getDisplayChoices(
    options: PerseusRadioWidgetOptions,
    seed: number,
): RadioChoiceWithOriginalIndex[] {
    return getRadioChoiceDisplayOrder(
        options.choices,
        options.randomize,
        seed,
        [
            [strings.false, strings.true],
            [strings.no, strings.yes],
        ],
    );
}

/**
 * Selects or deselects a choice, as tapping it does. A single-select
 * radio keeps only the new choice. Tapping a selected choice deselects
 * it, in both kinds.
 */
export function toggleChoice(
    input: PerseusRadioUserInput | undefined,
    choiceId: string,
    multipleSelect: boolean,
): PerseusRadioUserInput {
    const selected = input?.selectedChoiceIds ?? [];
    if (selected.includes(choiceId)) {
        return {selectedChoiceIds: selected.filter((id) => id !== choiceId)};
    }
    return {
        selectedChoiceIds: multipleSelect
            ? [...selected, choiceId]
            : [choiceId],
    };
}

/** The line above the choices, like "Choose 1 answer:". */
export function getInstructions(options: PerseusRadioWidgetOptions): string {
    const multipleSelect = options.multipleSelect === true;
    if (!multipleSelect) {
        return strings.chooseOneAnswer;
    }
    const numCorrect = options.numCorrect ?? 0;
    const showsCount = Boolean(
        usesNumCorrect(
            multipleSelect,
            options.countChoices === true,
            numCorrect,
        ),
    );
    return showsCount
        ? strings.chooseNumAnswers(numCorrect)
        : strings.chooseAllAnswers;
}

/** "A" for the first choice shown, "B" for the second, and so on. */
export function getChoiceLetter(position: number): string {
    return strings.letters.split(" ")[position] ?? " ";
}
