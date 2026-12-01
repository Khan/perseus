#!/usr/bin/env bash
# Publishes the Claude plugin to GitHub Releases when its version has no
# complete release yet. Runs in CI after Changesets publishes; see publish.yml.
# Safe to re-run, like `changeset publish`: a failed run is fixed by re-running
# the job.
set -euo pipefail

cd "$(dirname "$0")/.."

PACKAGE_DIR=packages/perseus-claude-plugin
PACKAGE_NAME=$(node -p "require('./$PACKAGE_DIR/package.json').name")
VERSION=$(node -p "require('./$PACKAGE_DIR/package.json').version")
TAG="$PACKAGE_NAME@$VERSION"
# Never moves, so its marketplace.json URL is the one authors' settings use.
LATEST_TAG=claude-plugin-latest
DIST_DIR="$PACKAGE_DIR/dist"
ZIP_NAME=perseus-claude-plugin.zip
MARKETPLACE_NAME=marketplace.json

# A release is complete when it has marketplace.json, since that's the last
# file this script uploads to it.
function release_has_marketplace() {
    gh release view "$TAG" --json assets \
        --jq ".assets[].name | select(. == \"$MARKETPLACE_NAME\")" | grep -q .
}

function upload_to_latest() {
    if ! gh release view "$LATEST_TAG" > /dev/null 2>&1; then
        gh release create "$LATEST_TAG" \
            --title "Claude plugin (latest)" \
            --notes "Holds marketplace.json for the newest Claude plugin release." \
            --latest=false
    fi
    gh release upload "$LATEST_TAG" "$DIST_DIR/$MARKETPLACE_NAME" --clobber
}

if gh release view "$TAG" > /dev/null 2>&1; then
    if release_has_marketplace; then
        # Already released. Upload again in case the last run failed before
        # updating the latest release.
        mkdir -p "$DIST_DIR"
        gh release download "$TAG" --pattern "$MARKETPLACE_NAME" \
            --dir "$DIST_DIR" --clobber
        upload_to_latest
        exit 0
    fi
    # The last run stopped partway, so start this version over.
    gh release delete "$TAG" --cleanup-tag --yes
fi

"$PACKAGE_DIR/build.sh"

# --latest=false keeps the repo's "Latest" release on the npm packages.
gh release create "$TAG" "$DIST_DIR/$ZIP_NAME" \
    --title "$TAG" \
    --notes "Claude Code plugin for writing Perseus items." \
    --target "$(git rev-parse HEAD)" \
    --latest=false

ZIP_URL=$(gh release view "$TAG" --json assets \
    --jq ".assets[] | select(.name == \"$ZIP_NAME\") | .url")
ZIP_SHA256=$(sha256sum "$DIST_DIR/$ZIP_NAME" | cut -d " " -f 1)

node -e '
    const fs = require("node:fs");
    const [packageDir, zipUrl, zipSha256, marketplacePath] =
        process.argv.slice(1);
    const pluginJson = require(`./${packageDir}/.claude-plugin/plugin.json`);
    const marketplace = {
        name: "perseus",
        owner: {name: "Khan Academy"},
        plugins: [
            {
                name: pluginJson.name,
                description: pluginJson.description,
                source: {source: "archive", url: zipUrl, sha256: zipSha256},
            },
        ],
    };
    fs.writeFileSync(marketplacePath, JSON.stringify(marketplace, null, 4));
' "$PACKAGE_DIR" "$ZIP_URL" "$ZIP_SHA256" "$DIST_DIR/$MARKETPLACE_NAME"

gh release upload "$TAG" "$DIST_DIR/$MARKETPLACE_NAME"
upload_to_latest
