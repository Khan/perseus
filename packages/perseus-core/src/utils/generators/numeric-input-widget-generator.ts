import numericInputWidgetLogic from "../../widgets/numeric-input";

import type {
    PerseusNumericInputWidgetOptions,
    NumericInputWidget,
    PerseusNumericInputAnswer,
} from "../../data-schema";

export function generateNumericInputOptions(
    options?: Partial<PerseusNumericInputWidgetOptions>,
): PerseusNumericInputWidgetOptions {
    return {
        ...numericInputWidgetLogic.defaultWidgetOptions,
        ...options,
    };
}

export function generateNumericInputAnswer(
    answerOptions?: Partial<PerseusNumericInputAnswer>,
): PerseusNumericInputAnswer {
    return {
        ...numericInputWidgetLogic.defaultWidgetOptions.answers[0],
        ...answerOptions,
    };
}

export function generateNumericInputWidget(
    numericInputWidgetProperties?: Partial<Omit<NumericInputWidget, "type">>,
): NumericInputWidget {
    return {
        type: "numeric-input",
        graded: true,
        static: false,
        version: numericInputWidgetLogic.version,
        alignment: "inline-block",
        options: generateNumericInputOptions(),
        ...numericInputWidgetProperties,
    };
}
