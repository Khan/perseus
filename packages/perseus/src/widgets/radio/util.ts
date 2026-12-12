import {
    enforceRadioChoiceOrdering,
    getRadioChoiceDisplayOrder,
    moveRadioNoneOfTheAboveToEnd,
    type PerseusRadioUserInput,
    type PerseusRadioWidgetOptions,
    type ReversedChoicePairs,
} from "@khanacademy/perseus-core";

import type {ChoiceType, RadioChoiceWithMetadata} from "./radio-widget";
import type {PerseusStrings} from "../../strings";
import type {ChoiceState} from "../../types";

/**
 * Given a choice's position in the radio widget, return the corresponding
 * "choice letter". (For example, in English, `getChoiceLetter(0)` is "A",
 * `getChoiceLetter(1)` is "B", etc.)
 */
export function getChoiceLetter(pos: number, strings: PerseusStrings): string {
    const lettersString = strings.letters;

    const letters = lettersString.split(" ");

    if (pos < letters.length) {
        // If the position we need is listed in the localized string, use that.
        return letters[pos];
    }
    // If we're out of letters, give up and return a space.
    return " ";
}

// Type guards for radio serialized state.
// These are necessary because serializedState is typed as `unknown`.
// We first check the outer structure has arrays, then validate each array element
// as we iterate since checking all elements upfront would be less efficient.

function hasChoiceData(state: unknown): state is {
    choiceStates: Partial<ChoiceState>[];
    choices: Partial<ChoiceType>[];
} {
    return (
        state != null &&
        typeof state === "object" &&
        "choiceStates" in state &&
        "choices" in state &&
        Array.isArray(state.choiceStates) &&
        Array.isArray(state.choices)
    );
}

export function getUserInputFromSerializedState(
    serializedState: unknown,
): PerseusRadioUserInput {
    const selectedChoiceIds: string[] = [];

    if (hasChoiceData(serializedState)) {
        const {choiceStates, choices} = serializedState;

        for (let i = 0; i < choiceStates.length; i++) {
            const choiceState = choiceStates[i];
            const choice = choices[i];

            // Only include choices that are selected and have a valid id
            if (choiceState?.selected && choice?.id) {
                selectedChoiceIds.push(choice.id);
            }
        }
    }

    return {selectedChoiceIds};
}

export function moveNoneOfTheAboveToEnd(
    choices: ReadonlyArray<RadioChoiceWithMetadata>,
): RadioChoiceWithMetadata[] {
    return moveRadioNoneOfTheAboveToEnd(choices);
}

function reversedChoicePairs(strings: PerseusStrings): ReversedChoicePairs {
    // Choices that we automatically re-order if encountered, in the reversed
    // (incorrect) order that we swap. They're localized.
    return [
        [strings.false, strings.true],
        [strings.no, strings.yes],
    ];
}

export function enforceOrdering(
    choices: ReadonlyArray<RadioChoiceWithMetadata>,
    strings: PerseusStrings,
): ReadonlyArray<RadioChoiceWithMetadata> {
    return enforceRadioChoiceOrdering(choices, reversedChoicePairs(strings));
}

// Transforms the choices for display. The logic lives in perseus-core so
// that Perseus Native shows the same order.
export function choiceTransform(
    choices: PerseusRadioWidgetOptions["choices"],
    randomize: PerseusRadioWidgetOptions["randomize"],
    strings: PerseusStrings,
    seed: number,
): RadioChoiceWithMetadata[] {
    return getRadioChoiceDisplayOrder(
        choices,
        randomize,
        seed,
        reversedChoicePairs(strings),
    );
}
