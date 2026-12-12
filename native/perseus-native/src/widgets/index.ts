import {expressionWidget} from "./expression/expression";
import {registerWidget} from "./registry";

/** Registers every widget Perseus Native has ported. */
export function registerAllWidgets(): void {
    registerWidget(expressionWidget);
}
