import {
    getNumericInputStartUserInput,
    getNumericInputCorrectUserInput,
} from "./numeric-input-user-input";
import {getNumericInputPublicWidgetOptions} from "./numeric-input-util";

import type {NumericInputPublicWidgetOptions} from "./numeric-input-util";
import type {PerseusNumericInputWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const defaultWidgetOptions: PerseusNumericInputWidgetOptions = {
    answers: [
        {
            value: null,
            status: "correct",
            message: "",
            simplify: "required",
            answerForms: [],
            strict: false,
            maxError: null,
        },
    ],
    size: "normal",
    coefficient: false,
    labelText: "",
    textAlign: "left",
};

const numericInputWidgetLogic: WidgetLogic<
    PerseusNumericInputWidgetOptions,
    NumericInputPublicWidgetOptions
> = {
    name: "numeric-input",
    version: {major: 1, minor: 0},
    defaultWidgetOptions,
    supportedAlignments: ["inline-block"],
    getPublicWidgetOptions: getNumericInputPublicWidgetOptions,
    accessible: true,
    getStartUserInput: getNumericInputStartUserInput,
    getCorrectUserInput: getNumericInputCorrectUserInput,
};

export default numericInputWidgetLogic;
