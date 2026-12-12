import type {TablePublicWidgetOptions} from "./table-util";
import type {PerseusTableUserInput} from "../../validation.types";

export function getTableStartUserInput(
    options: TablePublicWidgetOptions,
): PerseusTableUserInput {
    // Remove answers before passing to widget
    const {rows, columns} = options;
    return Array.from({length: rows}, () =>
        Array.from({length: columns}, () => ""),
    );
}
