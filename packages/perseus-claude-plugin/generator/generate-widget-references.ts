#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's per-widget schema references into the given output
 * directory. It writes nothing yet.
 */
import fs from "node:fs";
import path from "node:path";
import {parseArgs} from "node:util";

import ts from "typescript";

import {indexDeclarations} from "./declaration-index";

const DATA_SCHEMA_PATH = path.join(
    __dirname,
    "../../perseus-core/src/data-schema.ts",
);

const {positionals} = parseArgs({allowPositionals: true, strict: true});
if (positionals.length !== 1) {
    throw new Error("Usage: generate-widget-references.ts <output-dir>");
}

indexDeclarations(
    ts.createSourceFile(
        DATA_SCHEMA_PATH,
        fs.readFileSync(DATA_SCHEMA_PATH, "utf8"),
        ts.ScriptTarget.Latest,
    ),
);
