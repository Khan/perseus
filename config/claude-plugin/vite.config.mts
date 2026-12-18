/**
 * Bundles each of the plugin's Node scripts into a single file so that it
 * can be run without any external dependencies.
 */
import fs from "node:fs";
import path from "node:path";

import ancesdir from "ancesdir";
import {defineConfig, loadConfigFromFile, mergeConfig} from "vite";

import {createVersionPlugin} from "../build/plugins/inject-package-version";

const REPO_ROOT = ancesdir(import.meta.dirname, "pnpm-workspace.yaml");
const PLUGIN_DIR = path.join(REPO_ROOT, "packages/perseus-claude-plugin");
const PLUGIN_VERSION: string = JSON.parse(
    fs.readFileSync(path.join(PLUGIN_DIR, "package.json"), "utf8"),
).version;

export default defineConfig(async (env) => {
    const root = await loadConfigFromFile(
        env,
        path.join(REPO_ROOT, "vite.config.mts"),
    );
    if (!root) {
        throw new Error("Could not load the repo's root vite.config.mts");
    }

    return mergeConfig(root.config, {
        plugins: [createVersionPlugin(PLUGIN_DIR, PLUGIN_VERSION)],
        build: {
            ssr: true,
            outDir: path.join(PLUGIN_DIR, "dist/perseus-claude-plugin"),
            // build.sh fills dist before this runs.
            emptyOutDir: false,
            target: "node24",
            rolldownOptions: {
                // Each Node script the plugin ships, by its output name.
                input: {
                    server: path.join(PLUGIN_DIR, "src/server.ts"),
                },
                // .mjs, since the built plugin has no package.json to say
                // it's an ES module.
                output: {entryFileNames: "[name].mjs"},
            },
        },
        ssr: {
            noExternal: true,
        },
    });
});
