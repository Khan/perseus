import {expressionWidget} from "./expression/expression";
import {numericInputWidget} from "./numeric-input/numeric-input";
import {radioWidget} from "./radio/radio";
import {registerWidget} from "./registry";

/** Registers every widget Perseus Native has ported. */
export function registerAllWidgets(): void {
    registerWidget(expressionWidget);
    registerWidget(radioWidget);
    registerWidget(numericInputWidget);
}
