import {shuffle} from "../../utils/random-util";

import type {PerseusRadioWidgetOptions} from "../../data-schema";

type OrderableChoice = {
    content: string;
    isNoneOfTheAbove?: boolean;
};

/**
 * Pairs of choice labels that are swapped into their natural order when a
 * radio widget has exactly those two choices, in this (reversed) order. The
 * labels are localized by the caller, e.g. [["False", "True"], ["No",
 * "Yes"]].
 */
export type ReversedChoicePairs = ReadonlyArray<readonly [string, string]>;

/**
 * Moves the "None of the above" choice, if any, to the end of the list.
 */
export function moveNoneOfTheAboveToEnd<C extends OrderableChoice>(
    choices: ReadonlyArray<C>,
): C[] {
    const noneOfTheAbove = choices.find((choice) => choice.isNoneOfTheAbove);
    const rest = choices.filter((choice) => !choice.isNoneOfTheAbove);
    return noneOfTheAbove == null ? rest : [...rest, noneOfTheAbove];
}

/**
 * Swaps a two-choice list like "False, True" into "True, False".
 */
export function enforceRadioChoiceOrdering<C extends OrderableChoice>(
    choices: ReadonlyArray<C>,
    reversedPairs: ReversedChoicePairs,
): ReadonlyArray<C> {
    if (choices.length !== 2) {
        return choices;
    }
    const [first, second] = choices;
    const isReversed = reversedPairs.some(
        ([a, b]) => first.content === a && second.content === b,
    );
    return isReversed ? [second, first] : choices;
}

export type RadioChoiceWithOriginalIndex =
    PerseusRadioWidgetOptions["choices"][number] & {
        originalIndex: number;
        correct: boolean;
    };

/**
 * Returns a radio widget's choices in the order they're shown to the
 * learner: shuffled by `seed` when `randomize` is set, then reversed pairs
 * like "False, True" put in order, then "None of the above" moved last.
 *
 * Web and native both use this, so a given problem number shows the same
 * order on both.
 */
export function getRadioChoiceDisplayOrder(
    choices: PerseusRadioWidgetOptions["choices"],
    randomize: PerseusRadioWidgetOptions["randomize"],
    seed: number,
    reversedPairs: ReversedChoicePairs,
): RadioChoiceWithOriginalIndex[] {
    const withMetadata = choices.map(
        (choice, i): RadioChoiceWithOriginalIndex => ({
            ...choice,
            originalIndex: i,
            correct: Boolean(choice.correct),
        }),
    );
    // The order of these steps matters.
    const shuffled =
        randomize === true ? shuffle(withMetadata, seed) : withMetadata;
    return moveNoneOfTheAboveToEnd(
        enforceRadioChoiceOrdering(shuffled, reversedPairs),
    );
}
