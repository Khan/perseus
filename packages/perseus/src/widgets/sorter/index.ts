import {getSorterStartUserInput} from "@khanacademy/perseus-core";

import Sorter from "./sorter";

import type {WidgetExports} from "../../types";
import type {PerseusSorterUserInput} from "@khanacademy/perseus-core";

/**
 * @deprecated and likely a very broken API
 * [LEMS-3185] do not trust serializedState
 */
function getUserInputFromSerializedState(
    serializedState: any,
): PerseusSorterUserInput {
    return {
        changed: serializedState.changed,
        options: serializedState.options,
    };
}

export default {
    name: "sorter",
    displayName: "Sorter",
    widget: Sorter,
    isLintable: true,
    getStartUserInput: getSorterStartUserInput,
    getUserInputFromSerializedState,
} satisfies WidgetExports<typeof Sorter>;
