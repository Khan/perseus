#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's per-widget schema references into the given output
 * directory.
 */
import fs from "node:fs";
import path from "node:path";
import {parseArgs} from "node:util";

import ancesdir from "ancesdir";
import ts from "typescript";

import {generateCoreReference} from "./core-reference";
import {indexDeclarations} from "./declaration-index";
import {checkEveryNameResolves} from "./reach";

const REPO_ROOT = ancesdir(import.meta.dirname, "pnpm-workspace.yaml");
const DATA_SCHEMA_PATH = path.join(
    REPO_ROOT,
    "packages/perseus-core/src/data-schema.ts",
);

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

// TODO(PER-4761): Generate the per-widget references too.
const outputDir = positionals[0];
fs.mkdirSync(outputDir, {recursive: true});
fs.writeFileSync(
    path.join(outputDir, "index.ts"),
    generateCoreReference(sourceFile, index),
);
