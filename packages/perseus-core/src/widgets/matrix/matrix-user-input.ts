import type {PerseusMatrixWidgetOptions} from "../../data-schema";
import type {PerseusMatrixUserInput} from "../../validation.types";

export function getMatrixStartUserInput(): PerseusMatrixUserInput {
    return {answers: [[]]};
}

export function getMatrixCorrectUserInput(
    options: PerseusMatrixWidgetOptions,
): PerseusMatrixUserInput {
    return {
        answers: options.answers.map((row) => row.map((num) => String(num))),
    };
}
