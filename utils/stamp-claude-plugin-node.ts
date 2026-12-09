#!/usr/bin/env -S node -r @swc-node/register
/**
 * Writes the pinned Node version and its SHA-256 checksums into a built
 * Claude plugin's launch.sh.
 */
import fs from "node:fs";

type NodeVersion = {
    version: string;
    sha256: {"darwin-arm64": string; "darwin-x64": string};
};

const [launchShPath, nodeVersionPath] = process.argv.slice(2);

const node: NodeVersion = JSON.parse(fs.readFileSync(nodeVersionPath, "utf8"));
const values: Record<string, string> = {
    "@NODE_VERSION@": node.version,
    "@NODE_SHA256_DARWIN_ARM64@": node.sha256["darwin-arm64"],
    "@NODE_SHA256_DARWIN_X64@": node.sha256["darwin-x64"],
};

let launchSh = fs.readFileSync(launchShPath, "utf8");
for (const [placeholder, value] of Object.entries(values)) {
    if (!launchSh.includes(placeholder)) {
        throw new Error(`${launchShPath} has no ${placeholder}`);
    }
    if (!value) {
        throw new Error(`${nodeVersionPath} has no value for ${placeholder}`);
    }
    launchSh = launchSh.split(placeholder).join(value);
}
fs.writeFileSync(launchShPath, launchSh);
