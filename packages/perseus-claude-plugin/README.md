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
packages/perseus-claude-plugin/build.sh
claude --plugin-dir packages/perseus-claude-plugin/dist/perseus-claude-plugin.zip
```

## Release (Engineers)

A Perseus release that bumps this package's version publishes the plugin to
GitHub Releases (`utils/release-claude-plugin.sh`, run by `publish.yml`). If
that step fails, re-run the job.
