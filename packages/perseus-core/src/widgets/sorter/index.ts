import {getSorterStartUserInput} from "./sorter-user-input";
import {getSorterPublicWidgetOptions} from "./sorter-util";

import type {SorterPublicWidgetOptions} from "./sorter-util";
import type {PerseusSorterWidgetOptions} from "../../data-schema";
import type {WidgetLogic} from "../logic-export.types";

const defaultWidgetOptions: PerseusSorterWidgetOptions = {
    correct: ["$x$", "$y$", "$z$"],
    layout: "horizontal",
    variant: "scale",
};

const sorterWidgetLogic: WidgetLogic<
    PerseusSorterWidgetOptions,
    SorterPublicWidgetOptions
> = {
    name: "sorter",
    defaultWidgetOptions,
    getPublicWidgetOptions: getSorterPublicWidgetOptions,
    accessible: false,
    getStartUserInput: getSorterStartUserInput,
};

export default sorterWidgetLogic;
