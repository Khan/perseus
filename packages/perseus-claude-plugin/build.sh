#!/usr/bin/env bash
# Builds dist/perseus-claude-plugin.zip, with package.json's version in
# plugin.json, since Claude Code only updates authors when that version changes.
set -euo pipefail

cd "$(dirname "$0")"

OUT_DIR=dist
PLUGIN_DIR="$OUT_DIR/perseus-claude-plugin"
ZIP_NAME=perseus-claude-plugin.zip

rm -rf "$OUT_DIR"
mkdir -p "$PLUGIN_DIR"
cp -R .claude-plugin skills "$PLUGIN_DIR"

node -e '
    const fs = require("node:fs");
    const [pluginJsonPath] = process.argv.slice(1);
    const pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));
    pluginJson.version = require("./package.json").version;
    fs.writeFileSync(pluginJsonPath, JSON.stringify(pluginJson, null, 4) + "\n");
' "$PLUGIN_DIR/.claude-plugin/plugin.json"

(cd "$PLUGIN_DIR" && zip -rq "../$ZIP_NAME" . -x "*.DS_Store")
