#!/usr/bin/env -S node -r @swc-node/register
/**
 * Writes the marketplace.json that points authors' Claude Code at a released
 * plugin zip.
 */
import fs from "node:fs";

const [pluginJsonPath, zipUrl, zipSha256, marketplacePath] =
    process.argv.slice(2);

const pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));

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
fs.writeFileSync(marketplacePath, JSON.stringify(marketplace, null, 4) + "\n");
