#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's schema references into the given output directory:
 * the core reference as `index.ts`, and for each widget its reference as
 * `<widget-type>/index.ts` and its authoring guide as
 * `<widget-type>/authoring.md`.
 */
import fs from "node:fs";
import path from "node:path";
import {parseArgs} from "node:util";

import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {indexDeclarations} from "./declaration-index";
import {checkEveryNameResolves} from "./reach";
import {DATA_SCHEMA_PATH} from "./schema-paths";
import {readUserInputSources, readWidgetUserInputs} from "./user-input-types";
import {GUIDE_FILE_NAME, readWidgetGuide, WIDGETS_DIR} from "./widget-guides";
import {generateWidgetReferences} from "./widget-references";
import {readWidgetRegistration} from "./widget-registrations";

const {positionals} = parseArgs({allowPositionals: true, strict: true});
if (positionals.length !== 1) {
    throw new Error(
        `Usage: ${path.basename(import.meta.filename)} <output-dir>`,
    );
}

const sourceFile = ts.createSourceFile(
    DATA_SCHEMA_PATH,
    fs.readFileSync(DATA_SCHEMA_PATH, "utf8"),
    ts.ScriptTarget.Latest,
);
const index = indexDeclarations(sourceFile);
// Fails the build on an unresolved name even before a reference needs it.
checkEveryNameResolves(sourceFile, index);

const outputDir = positionals[0];
fs.mkdirSync(outputDir, {recursive: true});
fs.writeFileSync(
    path.join(outputDir, "index.ts"),
    generateCoreReference(sourceFile),
);

const userInputs = readWidgetUserInputs(readUserInputSources(sourceFile));
for (const [widgetType, reference] of generateWidgetReferences(
    sourceFile,
    userInputs,
    readWidgetRegistration,
)) {
    const widgetDir = path.join(outputDir, widgetType);
    fs.mkdirSync(widgetDir, {recursive: true});
    fs.writeFileSync(path.join(widgetDir, "index.ts"), reference);
    fs.writeFileSync(
        path.join(widgetDir, GUIDE_FILE_NAME),
        readWidgetGuide(WIDGETS_DIR, widgetType),
    );
}
