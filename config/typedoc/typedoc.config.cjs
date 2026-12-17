const fs = require("node:fs");
const path = require("node:path");

const packagesDir = path.join(__dirname, "..", "..", "packages");
const entryPoints = fs
    .readdirSync(packagesDir, {withFileTypes: true})
    .filter(
        (entry) =>
            entry.isDirectory() &&
            isPublishedPackage(path.join(packagesDir, entry.name)),
    )
    .map((entry) => path.join("packages", entry.name));

// Matches getPublishedPackageNames() in config/build: private packages, like
// the Claude plugin, aren't on npm and have no API to document.
function isPublishedPackage(packageDir) {
    const packageJsonPath = path.join(packageDir, "package.json");
    if (!fs.existsSync(packageJsonPath)) {
        return false;
    }
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    return !packageJson.private;
}

/** @type {Partial<import("typedoc").TypeDocOptions>} */
const config = {
    name: "Perseus",
    entryPointStrategy: "packages",
    entryPoints,
    out: "docs/",
    // This is disabled because it ends up also deleting the `.gitkeep`
    // placeholder file in the docs/ directory that ensures the folder exists
    // in git. Instead, we have a custom package.json script (clean:docs) that
    // deletes all files in this folder but retains the `.gitkeep` file.
    cleanOutputDir: false,
    githubPages: true,
    treatWarningsAsErrors: true,
    plugin: ["typedoc-plugin-missing-exports"],
    packageOptions: {
        excludeExternals: true,
        excludeInternal: true,
        excludePrivate: true,
        excludeProtected: true,
        includeVersion: true,
        // Suppress warnings about React internal symbols (e.g. lifecycle
        // methods from @types/react) that TypeDoc resolves but can't link to
        // because they aren't part of our documentation.
        externalSymbolLinkMappings: {
            "@types/react": {"*": "#"},
        },
        readme: "README.md",
        entryPoints: ["./src/index.ts"],
    },
};

module.exports = config;
