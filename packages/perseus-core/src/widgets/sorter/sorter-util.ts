import {constrainedShuffle, type RNG, seededRNG} from "../../utils/random-util";

import type {
    PerseusSorterWidgetOptions,
    SorterVariant,
} from "../../data-schema";

export const SORTER_MAX_CARDS = 10;

export function exceedsCardLimit(correct: readonly string[]): boolean {
    return correct.length > SORTER_MAX_CARDS;
}

/**
 * Maximum number of cards Sorter to supports in horizontal layout.
 * If this number is exceeded, the cards render vertically even if
 * the layout is set to horizontal.
 */
export const SORTER_MAX_HORIZONTAL_CARDS = 5;

export const SORTER_TIMELINE_MIN_CARDS = 3;
export const SORTER_TIMELINE_MAX_CARDS = 7;
export const SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS = 4;

export function getSorterMaxHorizontalCards(variant: SorterVariant): number {
    return variant === "timeline"
        ? SORTER_TIMELINE_MAX_CARDS
        : SORTER_MAX_HORIZONTAL_CARDS;
}

/**
 * For details on the individual options, see the
 * PerseusSorterWidgetOptions type
 */
export type SorterPublicWidgetOptions = {
    layout: PerseusSorterWidgetOptions["layout"];
    /**
     * `correct` is the wrong term, because it's not
     * in the correct order when in SorterPublicWidgetOptions
     *
     * TODO(LEMS-4535): rename this
     */
    correct: PerseusSorterWidgetOptions["correct"];

    variant: PerseusSorterWidgetOptions["variant"];

    legend?: PerseusSorterWidgetOptions["legend"];
};

/**
 * Given a PerseusSorterWidgetOptions object, return a new object with only
 * the public options that should be exposed to the client.
 */
export function getSorterPublicWidgetOptions(
    options: PerseusSorterWidgetOptions,
): SorterPublicWidgetOptions {
    return {
        ...options,
        // To remove information about the correct answer, we sort the cards.
        // However, we leave the first card in place so the client can avoid
        // showing the correct answer to the learner in the initial state of
        // the widget (since that could be confusing).
        correct: sortAllButFirst(options.correct),
    };
}

export function shuffleSorter(
    options: Pick<SorterPublicWidgetOptions, "correct">,
    problemNum: number,
): string[] {
    const {correct} = options;
    const rng = seededRNG(problemNum ?? 0);
    // See getSorterPublicWidgetOptions for an explanation of why we need to
    // displace the first card.
    return shuffleDisplacingFirst(correct, rng);
}

function sortAllButFirst(cards: readonly string[]): string[] {
    if (cards.length === 0) {
        return [];
    }
    const [first, ...rest] = cards;
    return [first, ...rest.sort()];
}

function shuffleDisplacingFirst<T>(array: readonly T[], rng: RNG): T[] {
    function isFirstElementDisplaced(shuffled: readonly T[]) {
        return shuffled[0] !== array[0];
    }

    return constrainedShuffle(array, rng, isFirstElementDisplaced);
}
