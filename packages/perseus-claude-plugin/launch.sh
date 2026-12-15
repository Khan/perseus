#!/usr/bin/env bash
# Starts the plugin's MCP server with a pinned Node, which it downloads into
# ${CLAUDE_PLUGIN_DATA} on first run. Authors may have no Node, or one too old
# for the server.
#
# build.sh fills in the __PLACEHOLDERS__ from node-version.json.
#
# stdout carries MCP messages, so everything this script prints goes to
# stderr.
set -euo pipefail

NODE_VERSION="__NODE_VERSION__"
NODE_SHA256_DARWIN_ARM64="__NODE_SHA256_DARWIN_ARM64__"
NODE_SHA256_DARWIN_X64="__NODE_SHA256_DARWIN_X64__"

function log() {
    echo "perseus-claude-plugin: $*" >&2
}

case "$(uname -m)" in
    arm64)
        ARCH=arm64
        NODE_SHA256="$NODE_SHA256_DARWIN_ARM64"
        ;;
    x86_64)
        ARCH=x64
        NODE_SHA256="$NODE_SHA256_DARWIN_X64"
        ;;
    *)
        log "Unsupported CPU: $(uname -m)"
        exit 1
        ;;
esac

NODE_NAME="node-v$NODE_VERSION-darwin-$ARCH"
NODE_DIR="$CLAUDE_PLUGIN_DATA/$NODE_NAME"

# Moved into place only after its SHA-256 matches, so a Node that's there has
# been verified.
function install_node() {
    local tarball_url="https://nodejs.org/dist/v$NODE_VERSION/$NODE_NAME.tar.gz"
    local tmp_dir
    mkdir -p "$CLAUDE_PLUGIN_DATA"
    tmp_dir=$(mktemp -d "$CLAUDE_PLUGIN_DATA/download.XXXXXX")
    # shellcheck disable=SC2064 # Expand now: tmp_dir is local.
    trap "rm -rf '${tmp_dir:?}'" EXIT

    log "Downloading Node $NODE_VERSION"
    curl -fsSL "$tarball_url" -o "$tmp_dir/node.tar.gz"

    local actual_sha256
    actual_sha256=$(shasum -a 256 "$tmp_dir/node.tar.gz" | cut -d " " -f 1)
    if [ "$actual_sha256" != "$NODE_SHA256" ]; then
        log "Node's SHA-256 is $actual_sha256, expected $NODE_SHA256"
        exit 1
    fi

    tar -xzf "$tmp_dir/node.tar.gz" -C "$tmp_dir"
    # Another session may have installed it meanwhile.
    if [ ! -x "$NODE_DIR/bin/node" ]; then
        rm -rf "$NODE_DIR"
        mv "$tmp_dir/$NODE_NAME" "$NODE_DIR"
    fi

    rm -rf "$tmp_dir"
    trap - EXIT
}

if [ ! -x "$NODE_DIR/bin/node" ]; then
    install_node
fi

exec "$NODE_DIR/bin/node" "$CLAUDE_PLUGIN_ROOT/server.mjs"
