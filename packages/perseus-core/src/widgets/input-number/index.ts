import {
    getNumericInputCorrectUserInput,
    getNumericInputStartUserInput,
} from "../numeric-input/numeric-input-user-input";

import {getInputNumberPublicWidgetOptions} from "./input-number-util";

import type {InputNumberPublicWidgetOptions} from "./input-number-util";
import type {PerseusInputNumberWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const defaultWidgetOptions: PerseusInputNumberWidgetOptions = {
    textAlign: "left",
    coefficient: false,
    size: "normal",
    answers: [
        {
            status: "correct",
            value: 0,
            simplify: "required",
            maxError: 0,
            answerForms: [],
            message: "",
            strict: true,
        },
    ],
};

const inputNumberWidgetLogic: WidgetLogic<
    PerseusInputNumberWidgetOptions,
    InputNumberPublicWidgetOptions
> = {
    name: "input-number",
    // Input number was replaced by numeric input, and shares its user input.
    getStartUserInput: getNumericInputStartUserInput,
    getCorrectUserInput: getNumericInputCorrectUserInput,
    version: {major: 1, minor: 0},
    defaultWidgetOptions,
    supportedAlignments: ["inline-block"],
    accessible: true,
    getPublicWidgetOptions: getInputNumberPublicWidgetOptions,
};

export default inputNumberWidgetLogic;
