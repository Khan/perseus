/**
 * Bundles the plugin's Node entry points, each with all of its dependencies,
 * since the plugin ships without node_modules. Run by build.sh.
 */
import {defineConfig} from "vite";

// Each entry builds to dist/perseus-claude-plugin/scripts/<name>.mjs.
const entries = {
    server: "src/server.ts",
};

export default defineConfig({
    build: {
        ssr: true,
        target: "node24",
        outDir: "dist/perseus-claude-plugin/scripts",
        // build.sh has already copied scripts/ (launch.sh) here.
        emptyOutDir: false,
        rollupOptions: {
            input: entries,
            output: {format: "es", entryFileNames: "[name].mjs"},
        },
    },
    ssr: {
        target: "node",
        noExternal: true,
    },
});
