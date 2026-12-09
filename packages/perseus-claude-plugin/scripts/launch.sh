#!/bin/sh
# Runs one of the plugin's bundled entry points on a pinned Node, which it
# downloads into the plugin's data folder on first run. Authors may have no
# Node, or a different one, on PATH.
#
# Usage: launch.sh <plugin data dir> <entry.mjs> [args...]
#
# build.sh fills in the placeholders below from node-version.json.
set -eu

NODE_VERSION="@NODE_VERSION@"
SHA256_DARWIN_ARM64="@NODE_SHA256_DARWIN_ARM64@"
SHA256_DARWIN_X64="@NODE_SHA256_DARWIN_X64@"

DATA_DIR=$1
ENTRY=$2
shift 2

# Logs go to the temp folder, never the data folder: sandboxed Bash calls
# can't write to the data folder.
LOG="${TMPDIR:-/tmp}/perseus-claude-plugin-launch.log"
log() {
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $*" >> "$LOG"
}

case "$(uname -s)-$(uname -m)" in
    Darwin-arm64)
        PLATFORM=darwin-arm64
        SHA256=$SHA256_DARWIN_ARM64
        ;;
    Darwin-x86_64)
        PLATFORM=darwin-x64
        SHA256=$SHA256_DARWIN_X64
        ;;
    *)
        echo "perseus-claude-plugin: unsupported platform" \
            "$(uname -s) $(uname -m)" >&2
        exit 1
        ;;
esac

NODE_NAME="node-$NODE_VERSION-$PLATFORM"
NODE_DIR="$DATA_DIR/node"
NODE="$NODE_DIR/$NODE_NAME"

if [ ! -x "$NODE" ]; then
    log "downloading $NODE_NAME"
    mkdir -p "$NODE_DIR"
    TMP=$(mktemp -d "$NODE_DIR/.download.XXXXXX")
    trap 'rm -rf "$TMP"' EXIT
    curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/$NODE_NAME.tar.gz" \
        -o "$TMP/node.tar.gz"
    if ! echo "$SHA256  $TMP/node.tar.gz" | shasum -a 256 -c - > /dev/null; then
        echo "perseus-claude-plugin: $NODE_NAME.tar.gz failed its" \
            "SHA-256 check" >&2
        exit 1
    fi
    # Only bin/node is needed: 116 MB of the 188 MB extracted.
    tar -xzf "$TMP/node.tar.gz" -C "$TMP" "$NODE_NAME/bin/node"
    # A rename is atomic, so two sessions downloading at once both end up
    # with a complete binary.
    mv -f "$TMP/$NODE_NAME/bin/node" "$NODE"
    rm -rf "$TMP"
    trap - EXIT
    log "installed $NODE"
fi

log "starting $ENTRY on $NODE"
exec "$NODE" "$ENTRY" "$@"
