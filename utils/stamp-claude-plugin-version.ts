#!/usr/bin/env -S node -r @swc-node/register
/**
 * Writes a version into a built Claude plugin's plugin.json.
 */
import fs from "node:fs";

const [pluginJsonPath, version] = process.argv.slice(2);

const pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));
pluginJson.version = version;
fs.writeFileSync(pluginJsonPath, JSON.stringify(pluginJson, null, 4) + "\n");
