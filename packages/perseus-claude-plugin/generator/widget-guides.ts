import fs from "node:fs";
import path from "node:path";

import ancesdir from "ancesdir";

/**
 * The absolute path of the folder that holds a folder per widget in
 * `@khanacademy/perseus`, named after the widget type.
 */
export const WIDGETS_DIR = path.join(
    ancesdir(import.meta.dirname, "pnpm-workspace.yaml"),
    "packages/perseus/src/widgets",
);

/**
 * The file name of a widget's hand-written authoring guide, in the widget's
 * folder and in the generated output.
 */
export const GUIDE_FILE_NAME = "authoring.md";

/**
 * Returns the text of a widget's authoring guide, read from
 * `<widgetsDir>/<widgetType>/authoring.md`. Throws when the widget has none:
 * every widget must have a guide.
 */
export function readWidgetGuide(
    widgetsDir: string,
    widgetType: string,
): string {
    const guidePath = path.join(widgetsDir, widgetType, GUIDE_FILE_NAME);
    if (!fs.existsSync(guidePath)) {
        throw new Error(
            `The "${widgetType}" widget has no authoring guide. Write one ` +
                `at ${guidePath}`,
        );
    }
    return fs.readFileSync(guidePath, "utf8");
}
