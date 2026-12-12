import {shuffleMatcher} from "./matcher-util";

import type {MatcherPublicWidgetOptions} from "./matcher-util";
import type {PerseusMatcherUserInput} from "../../validation.types";

export function getMatcherStartUserInput(
    options: MatcherPublicWidgetOptions,
    problemNum: number,
): PerseusMatcherUserInput {
    return shuffleMatcher(options, problemNum);
}
