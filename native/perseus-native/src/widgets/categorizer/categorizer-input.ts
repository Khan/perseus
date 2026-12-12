import {shuffle} from "@khanacademy/perseus-core";

import type {
    PerseusCategorizerUserInput,
    PerseusCategorizerWidgetOptions,
} from "@khanacademy/perseus-core";

/**
 * Puts an item in a category, as the web widget does: the values array
 * is copied and the item's slot set, so items not yet placed stay as
 * holes (null in JSON), the same as on the web.
 */
export function categorize(
    input: PerseusCategorizerUserInput,
    itemIndex: number,
    categoryIndex: number,
): PerseusCategorizerUserInput {
    if (input.values[itemIndex] === categoryIndex) {
        return input;
    }
    const values = [...input.values];
    values[itemIndex] = categoryIndex;
    return {values};
}

/**
 * The items in the order they're shown, each with its index in the
 * options: shuffled by the problem number when the widget randomizes
 * them, as on the web.
 */
export function getDisplayItems(
    options: PerseusCategorizerWidgetOptions,
    problemNum: number,
): ReadonlyArray<{content: string; index: number}> {
    const items = options.items.map((content, index) => ({content, index}));
    return options.randomizeItems ? shuffle(items, problemNum) : items;
}
