import type {PerseusCategorizerWidgetOptions} from "../../data-schema";
import type {PerseusCategorizerUserInput} from "../../validation.types";

export function getCategorizerStartUserInput(): PerseusCategorizerUserInput {
    return {values: []};
}

export function getCategorizerCorrectUserInput(
    options: PerseusCategorizerWidgetOptions,
): PerseusCategorizerUserInput {
    return {values: options.values};
}
