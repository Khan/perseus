import fs from "node:fs";
import path from "node:path";

import ancesdir from "ancesdir";

/**
 * Returns the directory names of the packages in `packages/` that get built
 * for npm: every directory with a `package.json` that isn't `private`.
 */
export function getPublishedPackageNames() {
    const rootDir = ancesdir(import.meta.dirname, "pnpm-workspace.yaml");
    const packagesDir = path.join(rootDir, "packages");
    return fs
        .readdirSync(packagesDir)
        .filter((name) => isPublishedPackage(path.join(packagesDir, name)));
}

function isPublishedPackage(packageDir: string): boolean {
    const packageJsonPath = path.join(packageDir, "package.json");
    if (!fs.existsSync(packageJsonPath)) {
        return false;
    }
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    return !packageJson.private;
}
