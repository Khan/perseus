import type {InteractiveGraphPublicWidgetOptions} from "./interactive-graph-util";
import type {PerseusInteractiveGraphWidgetOptions} from "../../data-schema";
import type {PerseusInteractiveGraphUserInput} from "../../validation.types";

export function getInteractiveGraphStartUserInput(
    options: InteractiveGraphPublicWidgetOptions,
): PerseusInteractiveGraphUserInput {
    return options.graph;
}

export function getInteractiveGraphCorrectUserInput(
    options: PerseusInteractiveGraphWidgetOptions,
): PerseusInteractiveGraphUserInput {
    return options.correct;
}
