import {shuffleSorter} from "./sorter-util";

import type {SorterPublicWidgetOptions} from "./sorter-util";
import type {PerseusSorterUserInput} from "../../validation.types";

export function getSorterStartUserInput(
    options: SorterPublicWidgetOptions,
    problemNum: number,
): PerseusSorterUserInput {
    return {
        options: shuffleSorter(options, problemNum),
        changed: false,
    };
}
