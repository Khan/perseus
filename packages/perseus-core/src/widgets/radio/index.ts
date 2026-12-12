import {getRadioStartUserInput} from "./radio-user-input";
import {getRadioPublicWidgetOptions} from "./radio-util";

import type {RadioPublicWidgetOptions} from "./radio-util";
import type {PerseusRadioWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const currentVersion = {major: 3, minor: 0};

const defaultWidgetOptions: PerseusRadioWidgetOptions = {
    choices: [
        {content: "", id: "radio-choice-0"},
        {content: "", id: "radio-choice-1"},
        {content: "", id: "radio-choice-2"},
        {content: "", id: "radio-choice-3"},
    ],
    randomize: false,
    hasNoneOfTheAbove: false,
    multipleSelect: false,
    countChoices: false,
    deselectEnabled: false,
};

const radioWidgetLogic: WidgetLogic<
    PerseusRadioWidgetOptions,
    RadioPublicWidgetOptions
> = {
    name: "radio",
    version: currentVersion,
    defaultWidgetOptions: defaultWidgetOptions,
    getPublicWidgetOptions: getRadioPublicWidgetOptions,
    accessible: true,
    getStartUserInput: getRadioStartUserInput,
};

export default radioWidgetLogic;
