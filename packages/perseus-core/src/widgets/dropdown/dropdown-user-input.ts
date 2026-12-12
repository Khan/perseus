import type {PerseusDropdownWidgetOptions} from "../../data-schema";
import type {PerseusDropdownUserInput} from "../../validation.types";

export function getDropdownStartUserInput(): PerseusDropdownUserInput {
    return {value: 0};
}

export function getDropdownCorrectUserInput(
    options: PerseusDropdownWidgetOptions,
): PerseusDropdownUserInput {
    return {value: options.choices.findIndex((c) => c.correct) + 1};
}
