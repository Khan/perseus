/** Packages that code outside `packages/` may not import. */
const restrictedPackages = [
    "@khanacademy/wonder-blocks-color",
    "@khanacademy/wonder-blocks-spacing",
];

/**
 * The Perseus packages that each package may not import (itself included).
 *
 * To avoid circular dependencies, we only allow imports from specific
 * Perseus packages. This is overly strict to prevent accidental
 * interdependencies, so feel free to update if you know what you're doing.
 *
 * A package without an entry here gets `restrictedPackages`.
 *
 * @type {Record<string, ReadonlyArray<string>>}
 */
const restrictedPackagesByPackage = {
    kas: [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-core",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    "keypad-context": [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    kmath: [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    "math-input": [
        "@khanacademy/kas",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    perseus: ["@khanacademy/perseus", "@khanacademy/perseus-editor"],
    "perseus-claude-plugin": restrictedPackages,
    "perseus-core": [
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-core",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/simple-markdown",
    ],
    "perseus-editor": [
        "@khanacademy/perseus-editor",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    "perseus-linter": [
        "@khanacademy/keypad-context",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/simple-markdown",
    ],
    "perseus-score": [
        "@khanacademy/keypad-context",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    "perseus-utils": [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-core",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
    "pure-markdown": [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-core",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
    ],
    "simple-markdown": [
        "@khanacademy/kas",
        "@khanacademy/keypad-context",
        "@khanacademy/kmath",
        "@khanacademy/math-input",
        "@khanacademy/perseus",
        "@khanacademy/perseus-core",
        "@khanacademy/perseus-editor",
        "@khanacademy/perseus-linter",
        "@khanacademy/perseus-score",
        "@khanacademy/pure-markdown",
        "@khanacademy/simple-markdown",
    ],
};

module.exports = {restrictedPackages, restrictedPackagesByPackage};
