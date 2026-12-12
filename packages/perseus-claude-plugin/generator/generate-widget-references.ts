#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's per-widget schema references into the given output
 * directory. It writes nothing yet.
 */
import fs from "node:fs";
import path from "node:path";
import {parseArgs} from "node:util";

import ancesdir from "ancesdir";
import ts from "typescript";

import {indexDeclarations} from "./declaration-index";
import {collectReach} from "./reach";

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
// TODO(PER-4761): Use the index to generate the widget references.
const index = indexDeclarations(sourceFile);
// Every name in the schema must resolve, so an unresolved reference fails the
// build even before a reference needs it.
collectReach(sourceFile, index, [...index.keys()]);
