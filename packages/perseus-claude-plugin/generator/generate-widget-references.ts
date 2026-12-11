#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's per-widget schema references into the given output
 * directory. It writes nothing yet.
 */
import {parseArgs} from "node:util";

const {positionals} = parseArgs({allowPositionals: true, strict: true});
if (positionals.length !== 1) {
    throw new Error("Usage: generate-widget-references.ts <output-dir>");
}
