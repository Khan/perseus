#!/usr/bin/env -S node -r @swc-node/register
/**
 * Generates the plugin's per-widget schema references into the given output
 * directory. It writes nothing yet.
 */
import {parseArgs} from "./parse-args";

parseArgs(process.argv.slice(2));
