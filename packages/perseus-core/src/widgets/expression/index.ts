import {
    getExpressionStartUserInput,
    getExpressionCorrectUserInput,
} from "./expression-user-input";
import {getExpressionPublicWidgetOptions} from "./expression-util";

import type {ExpressionPublicWidgetOptions} from "./expression-util";
import type {PerseusExpressionWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const currentVersion = {major: 2, minor: 0};

const defaultWidgetOptions: PerseusExpressionWidgetOptions = {
    answerForms: [],
    times: false,
    buttonSets: ["basic"],
    functions: ["f", "g", "h"],
};

const expressionWidgetLogic: WidgetLogic<
    PerseusExpressionWidgetOptions,
    ExpressionPublicWidgetOptions
> = {
    name: "expression",
    version: currentVersion,
    defaultWidgetOptions: defaultWidgetOptions,
    supportedAlignments: ["inline-block"],
    getPublicWidgetOptions: getExpressionPublicWidgetOptions,
    accessible: true,
    getStartUserInput: getExpressionStartUserInput,
    getCorrectUserInput: getExpressionCorrectUserInput,
};

export default expressionWidgetLogic;
