import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import ts from "typescript";

import {DATA_SCHEMA_PATH} from "./data-schema-path";
import {indexDeclarations} from "./declaration-index";
import {readWidgetGuide, WIDGETS_DIR} from "./widget-guides";
import {readWidgetTypes} from "./widget-types";

/**
 * Creates an empty folder that stands in for the widgets folder.
 */
function makeWidgetsDir(): string {
    return fs.mkdtempSync(path.join(os.tmpdir(), "widget-guides-"));
}

describe("readWidgetGuide", () => {
    it("returns the text of authoring.md in the widget's folder", () => {
        // Arrange
        const widgetsDir = makeWidgetsDir();
        fs.mkdirSync(path.join(widgetsDir, "radio"));
        fs.writeFileSync(
            path.join(widgetsDir, "radio", "authoring.md"),
            "# Radio\n",
        );

        // Act
        const result = readWidgetGuide(widgetsDir, "radio");

        // Assert
        expect(result).toBe("# Radio\n");
    });

    it("throws with the widget type and where to write the guide when there is none", () => {
        // Arrange
        const widgetsDir = makeWidgetsDir();

        // Act
        const underTest = () => readWidgetGuide(widgetsDir, "radio");

        // Assert
        expect(underTest).toThrow(
            new Error(
                'The "radio" widget has no authoring guide. Write one at ' +
                    path.join(widgetsDir, "radio", "authoring.md"),
            ),
        );
    });

    it("finds a guide for every widget in the real schema", () => {
        // Arrange
        const sourceFile = ts.createSourceFile(
            DATA_SCHEMA_PATH,
            fs.readFileSync(DATA_SCHEMA_PATH, "utf8"),
            ts.ScriptTarget.Latest,
        );
        const widgetTypes = readWidgetTypes(
            sourceFile,
            indexDeclarations(sourceFile),
        ).map((widget) => widget.type);

        // Act
        const underTest = () =>
            widgetTypes.forEach((type) => readWidgetGuide(WIDGETS_DIR, type));

        // Assert
        expect(underTest).not.toThrow();
    });
});
