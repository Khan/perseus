import type {PerseusExpressionWidgetOptions} from "../../data-schema";
import type {PerseusExpressionUserInput} from "../../validation.types";

export function getExpressionStartUserInput(): PerseusExpressionUserInput {
    return "";
}

export function getExpressionCorrectUserInput(
    options: PerseusExpressionWidgetOptions,
): PerseusExpressionUserInput {
    for (const form of options.answerForms) {
        if (form.considered === "correct") {
            return form.value;
        }
    }
    return "";
}
