// oxlint lints the code (see oxlint.config.ts). ESLint only runs the rules
// from config/eslint-plugin, which need type information that oxlint's JS
// plugins can't get.
//
// The `lint:eslint` script passes `--no-inline-config`, because the
// `eslint-disable` comments in this repo name oxlint's rules, which ESLint
// doesn't know.
module.exports = {
    // Don't merge in configs from parent directories. Without this, a git
    // worktree inside this repo (e.g. under .claude/worktrees/) also loads the
    // main checkout's config, and ESLint fails on the duplicate plugins.
    root: true,
    parser: "@typescript-eslint/parser",
    ignorePatterns: [
        "node_modules",
        "coverage",
        "coverage-ts",
        "docs",
        "storybook-static",
        "packages/**/build",
        "**/dist",
        "vendor",
        "**/__genfiles__",
        "/genfiles/",
    ],
    overrides: [
        {
            files: ["*.ts", "*.tsx", "*.mts"],
            // Rules from config/eslint-plugin only apply to learner-facing
            // code!
            excludedFiles: [
                "*.d.ts",
                "packages/perseus-editor/**/*.ts",
                "packages/perseus-editor/**/*.tsx",
                "*.stories.tsx",
                "*.test.ts",
                "*.test.tsx",
                "**/testing/**",
            ],
            parserOptions: {
                project: ["tsconfig.json"],
            },
            plugins: ["@internal/perseus"],
            rules: {
                "@internal/perseus/no-adjacent-text-nodes": "error",
            },
        },
    ],
};
