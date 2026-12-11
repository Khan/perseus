#!/usr/bin/env -S node -r @swc-node/register
/**
 * Writes the Node version and SHA-256s from node-version.json into a built
 * Claude plugin's launch.sh, which runs before there's a Node to read JSON.
 */
import fs from "node:fs";

const [nodeVersionJsonPath, launchShPath] = process.argv.slice(2);

const nodeVersion = JSON.parse(fs.readFileSync(nodeVersionJsonPath, "utf8"));

const values: Record<string, string | undefined> = {
    __NODE_VERSION__: nodeVersion.version,
    __NODE_SHA256_DARWIN_ARM64__: nodeVersion.sha256["darwin-arm64"],
    __NODE_SHA256_DARWIN_X64__: nodeVersion.sha256["darwin-x64"],
};

let launchSh = fs.readFileSync(launchShPath, "utf8");
for (const [placeholder, value] of Object.entries(values)) {
    // Fail the build rather than ship a launch.sh that can't start.
    if (!value || !launchSh.includes(placeholder)) {
        throw new Error(`Can't stamp ${placeholder} into ${launchShPath}`);
    }
    launchSh = launchSh.replace(placeholder, value);
}
fs.writeFileSync(launchShPath, launchSh);
