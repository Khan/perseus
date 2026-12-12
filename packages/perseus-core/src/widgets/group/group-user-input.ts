import {initializeUserInput} from "../core-widget-registry";

import type {GroupPublicWidgetOptions} from "./group-util";
import type {PerseusGroupUserInput} from "../../validation.types";

export function getGroupStartUserInput(
    options: GroupPublicWidgetOptions,
    problemNum: number,
): PerseusGroupUserInput {
    return initializeUserInput(options.widgets, problemNum);
}
