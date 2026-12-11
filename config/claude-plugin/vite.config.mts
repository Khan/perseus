/**
 * Builds the plugin's MCP server into one file that the Node launch.sh
 * downloads can run. Authors' copies have no node_modules, so every
 * dependency is bundled.
 *
 * It extends the repo's root Vite config, as config/playwright's does, so
 * Perseus packages build the same way they do in Storybook.
 */
import path from "node:path";

import {defineConfig, loadConfigFromFile, mergeConfig} from "vite";

const REPO_ROOT = path.join(import.meta.dirname, "../..");
const PLUGIN_DIR = path.join(REPO_ROOT, "packages/perseus-claude-plugin");

export default defineConfig(async (env) => {
    const root = await loadConfigFromFile(
        env,
        path.join(REPO_ROOT, "vite.config.mts"),
    );
    if (!root) {
        throw new Error("Could not load the repo's root vite.config.mts");
    }

    return mergeConfig(root.config, {
        build: {
            ssr: path.join(PLUGIN_DIR, "src/server.ts"),
            outDir: path.join(PLUGIN_DIR, "dist/perseus-claude-plugin"),
            // build.sh fills dist before this runs.
            emptyOutDir: false,
            target: "node24",
            rollupOptions: {
                // .mjs, since the built plugin has no package.json to say
                // it's an ES module.
                output: {entryFileNames: "server.mjs"},
            },
        },
        ssr: {
            noExternal: true,
        },
    });
});
