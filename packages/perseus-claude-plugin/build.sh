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

../../utils/stamp-claude-plugin-version.ts \
    "$PLUGIN_DIR/.claude-plugin/plugin.json" "$VERSION"

# The MCP server and every other Node entry run through launch.sh on a pinned
# Node, bundled with their dependencies by vite.config.mts.
cp -R .mcp.json scripts "$PLUGIN_DIR"
../../utils/stamp-claude-plugin-node.ts \
    "$PLUGIN_DIR/scripts/launch.sh" node-version.json
pnpm exec vite build --config vite.config.mts

(cd "$PLUGIN_DIR" && zip -rq "../$ZIP_NAME" . -x "*.DS_Store")
