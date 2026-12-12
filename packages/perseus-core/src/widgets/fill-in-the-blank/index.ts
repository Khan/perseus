import {getFillInTheBlankStartUserInput} from "./fill-in-the-blank-user-input";
import {getFillInTheBlankPublicWidgetOptions} from "./fill-in-the-blank-util";

import type {FillInTheBlankPublicWidgetOptions} from "./fill-in-the-blank-util";
import type {PerseusFillInTheBlankWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const defaultWidgetOptions: PerseusFillInTheBlankWidgetOptions = {
    content: "",
    widgets: {},
    tiles: [],
    randomize: false,
};

const fillInTheBlankWidgetLogic: WidgetLogic<
    PerseusFillInTheBlankWidgetOptions,
    FillInTheBlankPublicWidgetOptions
> = {
    name: "fill-in-the-blank",
    version: {major: 0, minor: 0},
    supportedAlignments: ["block"],
    defaultWidgetOptions,
    accessible: true,
    getPublicWidgetOptions: getFillInTheBlankPublicWidgetOptions,
    traverseChildWidgets: (props, traverseRenderer) => ({
        ...props,
        ...traverseRenderer(props),
    }),
    getStartUserInput: getFillInTheBlankStartUserInput,
};

export default fillInTheBlankWidgetLogic;
