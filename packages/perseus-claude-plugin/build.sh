#!/usr/bin/env bash
# Builds dist/perseus-claude-plugin-<version>.zip, with package.json's version
# in plugin.json, since Claude Code only updates authors when that version
# changes.
set -euo pipefail

cd "$(dirname "$0")"

OUT_DIR=dist
PLUGIN_DIR="$OUT_DIR/perseus-claude-plugin"
VERSION=$(node -p "require('./package.json').version")
ZIP_NAME="perseus-claude-plugin-$VERSION.zip"

rm -rf "$OUT_DIR"
mkdir -p "$PLUGIN_DIR"
cp -R .claude-plugin skills "$PLUGIN_DIR"
generator/generate-widget-references.ts "$PLUGIN_DIR/skills/perseus-widgets"

../../utils/stamp-claude-plugin-version.ts \
    "$PLUGIN_DIR/.claude-plugin/plugin.json" "$VERSION"

(cd "$PLUGIN_DIR" && zip -rq "../$ZIP_NAME" . -x "*.DS_Store")
