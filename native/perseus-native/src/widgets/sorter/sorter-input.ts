import type {
    PerseusSorterUserInput,
    TilePlacements,
} from "@khanacademy/perseus-core";

/*
 * The sorter's placement logic, as web Perseus's sorter.tsx has it. The
 * cards start in a bank, in the shuffled order of the start input, and go
 * into numbered blanks. Where they are is the widget's own state, as on
 * the web; the user input changes only when every blank is filled, or
 * when a full answer stops being full.
 */

export function getBlankId(index: number): string {
    return `blank-${index}`;
}

export function getTileId(index: number): string {
    return `tile-${index}`;
}

/** The placements that give an order, for an answer that's complete. */
export function placementsFromOrder(
    order: ReadonlyArray<string>,
): TilePlacements {
    const placements: Record<string, string> = {};
    order.forEach((_, index) => {
        placements[getBlankId(index)] = getTileId(index);
    });
    return placements;
}

/**
 * The input after the placements change, as the web's
 * `onPlacementsChange` gives it: the cards in blank order once every
 * blank is filled; the last full order marked unchanged when a card
 * leaves a full answer; otherwise the input as it was.
 */
export function inputFromPlacements(
    input: PerseusSorterUserInput,
    placements: TilePlacements,
    bank: ReadonlyArray<string>,
): PerseusSorterUserInput {
    const blankIds = bank.map((_, index) => getBlankId(index));
    const tileIds = bank.map((_, index) => getTileId(index));
    if (blankIds.every((blankId) => placements[blankId] != null)) {
        return {
            options: blankIds.map(
                (blankId) => bank[tileIds.indexOf(placements[blankId])],
            ),
            changed: true,
        };
    }
    if (input.changed) {
        return {options: input.options, changed: false};
    }
    return input;
}

/**
 * Puts the bank's cards into the blanks in one go, for scenarios: the
 * card at `order[i]` in the start order goes into blank i.
 */
export function sortCards(
    input: PerseusSorterUserInput,
    order: ReadonlyArray<number>,
): PerseusSorterUserInput {
    const placements: Record<string, string> = {};
    order.forEach((tileIndex, blankIndex) => {
        placements[getBlankId(blankIndex)] = getTileId(tileIndex);
    });
    return inputFromPlacements(input, placements, input.options);
}
