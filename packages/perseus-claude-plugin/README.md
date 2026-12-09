# Perseus Claude plugin

A Claude Code plugin for writing Perseus items.

## Install

Add this to `~/.claude/settings.json`, merging it with anything already
there:

```json
{
    "extraKnownMarketplaces": {
        "perseus": {
            "source": {
                "source": "url",
                "url": "https://github.com/Khan/perseus/releases/download/claude-plugin-latest/marketplace.json"
            },
            "autoUpdate": true
        }
    },
    "enabledPlugins": {
        "perseus-claude-plugin@perseus": true
    }
}
```

Then start a new Claude Code session, in the terminal or the Desktop Code tab.
Claude Code installs the plugin and keeps it up to date.

`/plugin marketplace add` and Desktop's "+ Add" don't work with this URL:
they treat any `github.com` URL as a Git repository.

## Develop (Engineers)

Build the plugin and load it into one session:

```bash
./build.sh
claude --plugin-dir ./dist/perseus-claude-plugin
```

The MCP server and other Node entry points are bundled by `vite.config.mts`
and run through `scripts/launch.sh`, which downloads the Node pinned in
`node-version.json` into the plugin's data folder on first run. To add an entry,
list it in `vite.config.mts`.

To bump Node, update `node-version.json` with the new version and its
`darwin-arm64` and `darwin-x64` `.tar.gz` checksums from
`https://nodejs.org/dist/<version>/SHASUMS256.txt`.

## Release (Engineers)

A Perseus release that bumps this package's version publishes the plugin to
GitHub Releases (`utils/release-claude-plugin.sh`, run by `publish.yml`). If
that step fails, re-run the job.
