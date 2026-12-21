// oxlint config for the whole repo. It lists the rules that the ESLint config
// used to turn on (after resolving everything it extended), so that oxlint
// reports what ESLint did.
//
// Most rules are oxlint's own. The rest come from the ESLint plugins
// themselves, which oxlint runs as JS plugins (see `jsPlugins`).
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable import/no-commonjs */
const kaA11yConfig = require("@khanacademy/eslint-config/a11y");
const playwrightPlugin = require("eslint-plugin-playwright");
const {defineConfig} = require("oxlint");

const {
    restrictedPackages,
    restrictedPackagesByPackage,
} = require("./config/oxlint/restricted-packages.cjs");

function banImportExtension(extension: string) {
    const message = `Unexpected use of file extension (.${extension}) in import`;
    const literalAttributeMatcher = `Literal[value=/\\.${extension}$/]`;
    return [
        {
            // import foo from 'bar.js';
            selector: `ImportDeclaration > ${literalAttributeMatcher}.source`,
            message,
        },
        {
            // const foo = import('bar.js');
            selector: `ImportExpression > ${literalAttributeMatcher}.source`,
            message,
        },
        {
            // type Foo = typeof import('bar.js');
            selector: `TSImportType > TSLiteralType > ${literalAttributeMatcher}`,
            message,
        },
        {
            // const foo = require('foo.js');
            selector: `CallExpression[callee.name = "require"] > ${literalAttributeMatcher}.arguments`,
            message,
        },
    ];
}

const bannedImportExtensions = [
    ...banImportExtension("js"),
    ...banImportExtension("jsx"),
    ...banImportExtension("ts"),
    ...banImportExtension("tsx"),
];

/**
 * `no-restricted-syntax` restrictions that apply everywhere. Kept separate
 * from the import-extension bans so that overrides which lift those bans
 * (an override *replaces* the rule) still carry these.
 */
const restrictedSyntax = [
    {
        selector:
            "MemberExpression[property.name='render'][object.name='ReactDOM']",
        message: "DEPRECATED: Use a React Portal instead.",
    },
    {
        selector:
            "ImportDeclaration[source.value='react'] > ImportSpecifier[imported.name='createElement']",
        message: "Use JSX instead of createElement.",
    },
    {
        selector: "TSQualifiedName[left.name='React'][right.name='FC']",
        message:
            "Use of React.FC<Props> is disallowed, use the following alternative: https://khanacademy.atlassian.net/wiki/spaces/ENG/pages/2201682693/TypeScript+for+Flow+Developers#Functional-Components",
    },
];

/**
 * Import restrictions shared by the base config and the per-package
 * overrides below. An override *replaces* `no-restricted-imports` rather
 * than merging with it, so anything adding restrictions must carry these.
 */
const restrictedImportPaths = [
    /** Playwright Restricted Imports */
    {
        name: "@playwright/test",
        importNames: ["test", "expect"],
        message:
            "Import `test` and `expect` from @internal/playwright instead, so that our fixtures (e.g. coverage) apply.",
    },
    /** Wonder Blocks Restricted Imports */
    {
        name: "@khanacademy/wonder-blocks-tokens",
        importNames: ["color"],
        message:
            "Please use semanticColor instead. See https://khanacademy.atlassian.net/wiki/spaces/WB/pages/4049666283/Core or https://khan.github.io/wonder-blocks/?path=/docs/foundations-using-color--docs&globals=theme:thunderblocks",
    },
    {
        name: "@khanacademy/wonder-blocks-tabs",
        importNames: ["NavigationTabs", "Tabs"],
        message:
            "Use WB ResponsiveNavigationTabs or ResponsiveTabs for responsive behaviour. They render NavigationTabs or Tabs by default and switch to a dropdown when space is limited - test both layouts. See https://khan.github.io/wonder-blocks/?path=/docs/packages-tabs-overview--docs. \n\nIf responsiveness isn't needed, ignore this rule for that import.",
    },
    {
        name: "@khanacademy/wonder-blocks-typography",
        importNames: [
            "Title",
            "HeadingLarge",
            "HeadingMedium",
            "HeadingSmall",
            "HeadingXSmall",
            "Tagline",
        ],
        message:
            "Please use the WB Heading component instead. See https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-heading-new--docs",
    },
    {
        name: "@khanacademy/wonder-blocks-typography",
        importNames: [
            "Body",
            "LabelLarge",
            "LabelMedium",
            "LabelSmall",
            "LabelXSmall",
            "Caption",
            "Footnote",
        ],
        message:
            "Please use the WB BodyText component instead. See https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-bodytext-new--docs",
    },
];

/**
 * Per package: the shared import restrictions, the packages it may not
 * import, and a ban on importing itself by name.
 *
 * A self-import resolves through the package's own `exports` map, so Rollup
 * treats it as a second entry into the package and inlines another copy of
 * whatever it pulls in. Nothing errors, so the duplication is invisible — and
 * for a module holding state (a registry, a singleton) the two copies diverge.
 */
const packageImportOverrides = Object.entries<ReadonlyArray<string>>(
    restrictedPackagesByPackage,
).map(([pkgName, packages]) => ({
    files: [`packages/${pkgName}/**`],
    rules: {
        "no-restricted-imports": [
            "error",
            {
                paths: [...restrictedImportPaths, ...packages],
                patterns: [
                    {
                        group: [
                            `@khanacademy/${pkgName}`,
                            `@khanacademy/${pkgName}/*`,
                        ],
                        message:
                            "Reach this package's own modules by relative path.",
                    },
                ],
            },
        ],
    },
}));

/**
 * The rules of eslint-plugin-playwright's recommended config, for our
 * Playwright component tests.
 */
const playwrightRules = Object.fromEntries(
    Object.entries(
        playwrightPlugin.configs["flat/recommended"].rules ?? {},
    ).filter(([name]) => name.startsWith("playwright/")),
);

/**
 * Every testing-library rule this config turns on, turned off. Playwright's
 * locators (`page.getByRole()` and friends) look like Testing Library's
 * queries, so these rules misfire on Playwright code, and none of them
 * apply to it.
 */
const testingLibraryRules = {
    "testing-library/await-async-events": ["error", {eventModule: "userEvent"}],
    "testing-library/await-async-queries": "error",
    "testing-library/await-async-utils": "error",
    "testing-library/no-await-sync-events": [
        "error",
        {eventModules: ["fire-event"]},
    ],
    "testing-library/no-await-sync-queries": "error",
    "testing-library/no-container": "error",
    "testing-library/no-debugging-utils": "warn",
    "testing-library/no-dom-import": ["error", "react"],
    "testing-library/no-global-regexp-flag-in-query": "error",
    "testing-library/no-manual-cleanup": "error",
    "testing-library/no-node-access": "error",
    "testing-library/no-promise-in-fire-event": "error",
    "testing-library/no-render-in-lifecycle": "error",
    "testing-library/no-unnecessary-act": "error",
    "testing-library/no-wait-for-multiple-assertions": "error",
    "testing-library/no-wait-for-side-effects": "error",
    "testing-library/no-wait-for-snapshot": "error",
    "testing-library/prefer-explicit-assert": "error",
    "testing-library/prefer-find-by": "error",
    "testing-library/prefer-presence-queries": "error",
    "testing-library/prefer-query-by-disappearance": "error",
    "testing-library/prefer-screen-queries": "error",
    "testing-library/prefer-user-event": "error",
} as const;

const testingLibraryRulesOff = Object.fromEntries(
    Object.keys(testingLibraryRules).map((rule) => [rule, "off"]),
);

module.exports = defineConfig({
    categories: {correctness: "error"},
    plugins: [
        "eslint",
        "typescript",
        "react",
        "jsx-a11y",
        "import",
        "jest",
        "promise",
    ],
    // ESLint plugins oxlint runs through its JS plugin support. Plugins whose
    // names oxlint reserves for its native rules get a `-js` alias.
    jsPlugins: [
        "@khanacademy/eslint-plugin",
        "@khanacademy/eslint-plugin-wonder-blocks",
        "eslint-plugin-monorepo",
        "eslint-plugin-playwright",
        "eslint-plugin-react-native",
        "eslint-plugin-storybook",
        "eslint-plugin-testing-library",
        {name: "eslint-js", specifier: "oxlint-plugin-eslint"},
        {name: "import-js", specifier: "eslint-plugin-import"},
        {name: "jsdoc-js", specifier: "eslint-plugin-jsdoc"},
        {name: "jsx-a11y-js", specifier: "eslint-plugin-jsx-a11y"},
        {name: "react-js", specifier: "eslint-plugin-react"},
    ],
    options: {
        reportUnusedDisableDirectives: "error",
        // Runs the rules that need type information, using oxlint-tsgolint.
        typeAware: true,
    },
    env: {
        node: true,
        browser: true,
        es6: true,
        jest: true,
    },
    globals: {
        // from node_modules/@types/react/index.d.ts
        JSX: "readonly",
        // from lib.dom.d.t.s
        ClientRect: "readonly",
        WindowProxy: "readonly",
        // from types/utility.d.ts
        Empty: "readonly",
        SpreadType: "readonly",
        // Rstest's `rs` global (`globals: true` in rstest.config.mts).
        rs: "readonly",
    },
    settings: {
        react: {
            version: "18.2",
        },
        "jsx-a11y": {
            ...kaA11yConfig.settings["jsx-a11y"],
            // Map perseus components to their corresponding DOM elements. This
            // helps jsx-a11y understand what the underlying elements are. For
            // more details, see
            // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y?tab=readme-ov-file#component-mapping
            components: {
                ...kaA11yConfig.settings["jsx-a11y"].components,
                NumericInput: "input",
                ScrolllessNumberTextField: "input",
                BlurInput: "input",
                TextInput: "input",
                NumberInput: "input",
                // TypedSingleSelect wraps Wonder Blocks' SingleSelect, whose
                // closest DOM equivalent is a `select`. Mapping it lets
                // jsx-a11y associate labels with the control (see the
                // SingleSelect mapping in @khanacademy/eslint-config/a11y).
                TypedSingleSelect: "select",
            },
        },
        // Used by the import-js rules.
        "import/resolver": {
            typescript: {
                project: ["tsconfig.json"],
                extensions: [".js", ".jsx", ".ts", ".tsx"],
                moduleDirectory: ["node_modules"],
            },
        },
        "import/extensions": [".js", ".jsx", ".ts", ".tsx"],
    },
    ignorePatterns: [
        // ESLint didn't lint dotfiles and folders, or .mjs/.cts files.
        "**/.*",
        "**/*.{mjs,cts}",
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
    rules: {
        // `correctness` rules that ESLint didn't run and that report existing
        // code. They're off until that code is fixed.
        "jest/expect-expect": "off",
        "jest/no-conditional-expect": "off",
        "jest/no-disabled-tests": "off",
        "jest/no-export": "off",
        "jest/no-standalone-expect": "off",
        "jest/require-to-throw-message": "off",
        "jest/valid-title": "off",
        "jsx-a11y/control-has-associated-label": "off",
        "jsx-a11y/prefer-tag-over-role": "off",
        "react/globals": "off",
        "react/immutability": "off",
        "react/no-unsafe": "off",
        "react/refs": "off",
        "react/set-state-in-effect": "off",
        "react/static-components": "off",
        "typescript/await-thenable": "off",
        "typescript/no-base-to-string": "off",
        "typescript/no-duplicate-type-constituents": "off",
        "typescript/no-floating-promises": "off",
        "typescript/no-implied-eval": "off",
        "typescript/no-misused-spread": "off",
        "typescript/no-redundant-type-constituents": "off",
        "typescript/no-useless-default-assignment": "off",
        "typescript/require-array-sort-compare": "off",
        "typescript/restrict-template-expressions": "off",
        "typescript/unbound-method": "off",

        /**
         * eslint
         */
        "constructor-super": "error",
        curly: "error",
        eqeqeq: ["error", "always", {null: "ignore"}],
        "for-direction": "error",
        "guard-for-in": "error",
        "max-lines": ["error", 1000],
        "no-alert": "error",
        "no-array-constructor": "error",
        "no-async-promise-executor": "error",
        "no-compare-neg-zero": "error",
        "no-cond-assign": "error",
        "no-console": "error",
        "no-const-assign": "error",
        // ESLint 8's default; oxlint's default skips `while (true)`.
        "no-constant-condition": ["error", {checkLoops: "all"}],
        "no-control-regex": "error",
        "no-debugger": "error",
        "no-delete-var": "error",
        "no-dupe-class-members": "error",
        "no-dupe-else-if": "error",
        "no-dupe-keys": "error",
        "no-duplicate-case": "error",
        "no-empty": "error",
        "no-empty-character-class": "error",
        "no-empty-pattern": "error",
        "no-ex-assign": "error",
        "no-extra-bind": "error",
        "no-extra-boolean-cast": "error",
        "no-fallthrough": "error",
        "no-global-assign": "error",
        "no-inner-declarations": "error",
        "no-invalid-regexp": "error",
        "no-irregular-whitespace": "error",
        "no-loss-of-precision": "error",
        "no-misleading-character-class": "error",
        "no-new": "error",
        "no-new-func": "error",
        "no-nonoctal-decimal-escape": "error",
        "no-object-constructor": "error",
        "no-prototype-builtins": "error",
        "no-regex-spaces": "error",
        "no-restricted-imports": [
            "error",
            {
                paths: [...restrictedImportPaths, ...restrictedPackages],
            },
        ],
        "no-restricted-properties": [
            "error",
            {
                object: "Math",
                property: "random",
                message:
                    "Use seeded randomness. See: https://khanacademy.atlassian.net/browse/LEMS-3397",
            },
            {
                object: "React",
                property: "createElement",
                message: "Use JSX instead of React.createElement.",
            },
        ],
        "no-self-assign": "error",
        "no-shadow-restricted-names": "error",
        "no-sparse-arrays": "error",
        "no-this-before-super": "error",
        "no-throw-literal": "error",
        "no-undef": "error",
        "no-unexpected-multiline": "error",
        "no-unreachable": "error",
        "no-unsafe-finally": "error",
        "no-unsafe-optional-chaining": "error",
        "no-unused-expressions": "error",
        "no-unused-labels": "error",
        /**
         * Overrides @khanacademy/eslint-config, which exempts any variable
         * named `_` (varsIgnorePattern: "^_*$"). That exemption also covers
         * import bindings, so a dead `import _ from "underscore"` was
         * invisible to the linter
         */
        "no-unused-vars": [
            "error",
            {
                args: "none",
                caughtErrors: "none",
                ignoreRestSiblings: true,
                varsIgnorePattern: "^_\\d+$",
            },
        ],
        "no-useless-backreference": "error",
        "no-useless-call": "error",
        "no-useless-catch": "error",
        "no-useless-escape": "error",
        "no-var": "error",
        "no-with": "error",
        "one-var": ["error", "never"],
        "prefer-const": "error",
        "prefer-rest-params": "error",
        "prefer-spread": "error",
        "require-yield": "error",
        "use-isnan": "error",
        "valid-typeof": "error",

        // ESLint core rules that oxlint doesn't implement
        "eslint-js/camelcase": [
            "error",
            {properties: "never", allow: ["^UNSAFE_"]},
        ],
        "eslint-js/no-invalid-this": "error",
        "eslint-js/no-restricted-syntax": [
            "error",
            ...restrictedSyntax,
            ...bannedImportExtensions,
        ],

        /**
         * typescript
         */
        "typescript/ban-ts-comment": "error",
        // Bans `expr as Type` and `<Type>expr`, which bypass type checking.
        // `as const` is still allowed. Prefer `satisfies`, which verifies that
        // a value matches a type. If a cast is truly necessary (e.g. at an
        // unsafe boundary like an external API), disable this rule on the line
        // with a comment explaining why.
        "typescript/consistent-type-assertions": [
            "error",
            {assertionStyle: "never"},
        ],
        "typescript/consistent-type-imports": [
            "error",
            {
                prefer: "type-imports",
                fixStyle: "separate-type-imports",
            },
        ],
        "typescript/no-duplicate-enum-values": "error",
        "typescript/no-empty-object-type": "error",
        "typescript/no-extra-non-null-assertion": "error",
        "typescript/no-misused-new": "error",
        "typescript/no-namespace": "error",
        "typescript/no-non-null-asserted-optional-chain": "error",
        "typescript/no-require-imports": "error",
        "typescript/no-this-alias": "off",
        "typescript/no-unnecessary-type-constraint": "error",
        "typescript/no-unsafe-declaration-merging": "error",
        "typescript/no-unsafe-function-type": "error",
        "typescript/no-wrapper-object-types": "error",
        "typescript/prefer-as-const": "error",
        "typescript/prefer-enum-initializers": "error",
        "typescript/prefer-literal-enum-member": "error",
        "typescript/prefer-namespace-keyword": "error",
        "typescript/triple-slash-reference": "error",

        /**
         * @khanacademy
         */
        "@khanacademy/aphrodite-add-style-variable-name": "error",
        "@khanacademy/ts-no-error-suppressions": "error",

        /**
         * @khanacademy/wonder-blocks
         *
         * The other rules of the plugin's strict config stay off for now.
         */
        "@khanacademy/wonder-blocks/no-heading-in-accordion-header": "error",
        "@khanacademy/wonder-blocks/prefer-semantic-color-over-graphics-palette":
            "error",
        "@khanacademy/wonder-blocks/require-logical-properties-for-rtl":
            "error",

        /**
         * jest
         */
        "jest/no-focused-tests": "error",

        /**
         * jsdoc
         */
        "jsdoc-js/valid-types": "error",

        /**
         * import
         */
        "import/default": "error",
        "import/namespace": "error",
        "import/newline-after-import": "error",
        "import/no-absolute-path": "error",
        "import/no-commonjs": "error",
        "import/no-duplicates": "error",
        "import/no-named-as-default": "error",
        "import/no-named-default": "error",
        "import/no-self-import": "error",
        "import/no-unassigned-import": [
            "error",
            {
                allow: [
                    "**/*.css",
                    "@testing-library/jest-dom",
                    "@testing-library/jest-dom/extend-expect",
                    "whatwg-fetch",
                ],
            },
        ],
        // eslint-plugin-import rules oxlint doesn't implement yet
        "import-js/no-extraneous-dependencies": "error",
        "import-js/no-relative-packages": "error",
        "import-js/no-restricted-paths": [
            "error",
            {
                zones: [
                    {
                        target: "./packages/(?!.*test.js).*",
                        from: "utils",
                    },
                    {
                        // Files in parse-perseus-json may not import from the
                        // rest of the codebase — it must stay self-contained.
                        target: "./packages/perseus-core/src/parse-perseus-json/perseus-parsers/**/!(*.typetest).ts",
                        from: "./packages/perseus-core/src",
                        except: ["./parse-perseus-json"],
                    },
                ],
            },
        ],
        "import-js/no-useless-path-segments": "error",
        "import-js/order": [
            "error",
            {
                alphabetize: {
                    order: "asc",
                },
                groups: [
                    "builtin",
                    "external",
                    "internal",
                    "parent",
                    "sibling",
                    "type",
                ],
                "newlines-between": "always",
            },
        ],

        /**
         * monorepo
         */
        "monorepo/no-internal-import": "error",

        /**
         * promise
         */
        "promise/no-new-statics": "error",
        "promise/no-return-in-finally": "error",
        "promise/no-return-wrap": "error",
        "promise/param-names": "error",

        /**
         * react
         */
        "react/jsx-key": "error",
        "react/jsx-no-comment-textnodes": "error",
        "react/jsx-no-duplicate-props": "error",
        "react/jsx-no-target-blank": "error",
        "react/jsx-no-undef": "error",
        "react/no-children-prop": "error",
        "react/no-danger-with-children": "error",
        // eslint-plugin-react only reports these for React older than 16.3;
        // oxlint reports them for every version.
        "react/no-did-mount-set-state": "off",
        "react/no-did-update-set-state": "off",
        "react/no-direct-mutation-state": "error",
        "react/no-find-dom-node": "off", // we have #legacy-code
        "react/no-is-mounted": "error",
        "react/no-render-return-value": "error",
        "react/no-string-refs": "off", // we have #legacy-code
        "react/no-unknown-property": "error",
        "react/react-in-jsx-scope": "error",
        "react/require-render-return": "error",
        "react/self-closing-comp": "error",
        // eslint-plugin-react rules that oxlint doesn't implement yet, or
        // that report different code in oxlint
        "react-js/display-name": "error",
        "react-js/forbid-prop-types": ["error", {forbid: ["array", "object"]}],
        "react-js/no-deprecated": "error",
        "react-js/sort-comp": [
            "error",
            {
                order: [
                    "type-annotations",
                    "static-variables",
                    "instance-variables",
                    "static-methods",
                    "constructor",
                    "lifecycle",
                    "everything-else",
                    "render",
                ],
            },
        ],

        /**
         * react-hooks
         */
        "react/rules-of-hooks": "error",
        "react/exhaustive-deps": "error",

        /**
         * react-native
         */
        "react-native/no-unused-styles": "error",

        /**
         * testing-library (from plugin:testing-library/react)
         */
        ...testingLibraryRules,

        /**
         * jsx-a11y (from @khanacademy/eslint-config/a11y)
         */
        "jsx-a11y/alt-text": "error",
        "jsx-a11y/anchor-ambiguous-text": "error",
        "jsx-a11y/anchor-has-content": "error",
        "jsx-a11y/anchor-is-valid": [
            "error",
            {components: ["Link"], specialLink: ["to"]},
        ],
        "jsx-a11y/aria-activedescendant-has-tabindex": "error",
        "jsx-a11y/aria-props": "error",
        "jsx-a11y/aria-proptypes": "error",
        "jsx-a11y/aria-role": ["error", {ignoreNonDOM: true}],
        "jsx-a11y/aria-unsupported-elements": "error",
        "jsx-a11y/autocomplete-valid": "error",
        "jsx-a11y/click-events-have-key-events": "error",
        "jsx-a11y/heading-has-content": "error",
        "jsx-a11y/html-has-lang": "error",
        "jsx-a11y/iframe-has-title": "error",
        "jsx-a11y/img-redundant-alt": "error",
        "jsx-a11y/interactive-supports-focus": [
            "error",
            {
                tabbable: [
                    "button",
                    "checkbox",
                    "link",
                    "progressbar",
                    "searchbox",
                    "slider",
                    "spinbutton",
                    "switch",
                    "textbox",
                ],
            },
        ],
        "jsx-a11y/label-has-associated-control": ["error", {depth: 3}],
        "jsx-a11y/lang": "error",
        "jsx-a11y/media-has-caption": "error",
        "jsx-a11y/mouse-events-have-key-events": "error",
        "jsx-a11y/no-access-key": "error",
        "jsx-a11y/no-aria-hidden-on-focusable": "error",
        "jsx-a11y/no-distracting-elements": "error",
        "jsx-a11y/no-interactive-element-to-noninteractive-role": "error",
        "jsx-a11y/no-noninteractive-element-interactions": [
            "error",
            {
                body: ["onError", "onLoad"],
                iframe: ["onError", "onLoad"],
                img: ["onError", "onLoad"],
            },
        ],
        "jsx-a11y/no-noninteractive-element-to-interactive-role": "error",
        "jsx-a11y/no-noninteractive-tabindex": [
            "error",
            {tags: [], roles: ["tabpanel"]},
        ],
        "jsx-a11y/no-redundant-roles": "error",
        "jsx-a11y/no-static-element-interactions": "error",
        "jsx-a11y/role-supports-aria-props": "error",
        "jsx-a11y/scope": "error",
        "jsx-a11y/tabindex-no-positive": "error",
        // eslint-plugin-jsx-a11y rules that report different code in oxlint
        "jsx-a11y/role-has-required-aria-props": "off",
        "jsx-a11y-js/role-has-required-aria-props": "error",
    },
    overrides: [
        ...packageImportOverrides,
        {
            files: [
                "**/*.spec.ts",
                "**/*.story.tsx",
                "**/testing/playwright/**",
                "**/*.test.ts",
                "**/*.test.tsx",
                "**/*.testdata.ts",
                "**/*.typetest.ts",
                "**/*.typetest.tsx",
                "**/*.stories.ts",
                "**/*.stories.tsx",
                "**/__testutils__/**",
                "**/__stories__/**",
                "**/__docs__/**",
            ],
            rules: {
                "max-lines": "off",
                "import-js/no-extraneous-dependencies": "off",
                "import-js/no-relative-packages": "off",
            },
        },
        {
            files: [
                "**/*.spec.ts",
                "**/*.story.tsx",
                "config/playwright/**",
                "**/testing/playwright/**",
            ],
            rules: {
                ...playwrightRules,
                ...testingLibraryRulesOff,
                // Playwright fixtures are destructured from an object, and
                // `async ({}, use) => …` is how a test takes none of them.
                "no-empty-pattern": "off",
            },
        },
        {
            // Defines the `test` and `expect` everything else imports.
            files: ["config/playwright/fixtures.ts"],
            rules: {
                "no-restricted-imports": [
                    "error",
                    {
                        paths: [
                            ...restrictedImportPaths.filter(
                                ({name}) => name !== "@playwright/test",
                            ),
                            ...restrictedPackages,
                        ],
                    },
                ],
            },
        },
        {
            // Rules from plugin:storybook/recommended
            files: ["**/*.stories.{js,jsx,ts,tsx}"],
            rules: {
                "storybook/await-interactions": "error",
                "storybook/context-in-play-function": "error",
                "storybook/default-exports": "error",
                "storybook/hierarchy-separator": "warn",
                "storybook/no-redundant-story-name": "warn",
                "storybook/no-renderer-packages": "error",
                "storybook/prefer-pascal-case": "warn",
                "storybook/story-exports": "error",
                "storybook/use-storybook-expect": "error",
                "storybook/use-storybook-testing-library": "error",
                // Storybook has an API for interaction tests that is similar
                // to React Testing Library's `screen`, which causes the
                // `testing-library/prefer-screen-queries` rule to trigger.
                // Disabling this rule for stories files so that we can use
                // `canvas.getBy...` without having to suppress this
                // everywhere.
                "testing-library/prefer-screen-queries": "off",
            },
        },
        {
            files: [
                "config/**",
                "utils/**",
                "packages/*/src/testing/*",
                "typedoc.config.cjs",
            ],
            rules: {
                "typescript/no-require-imports": "off",
                "import/no-commonjs": "off",
                "import-js/no-extraneous-dependencies": "off",
                "import-js/no-relative-packages": "off",
                "no-console": "off",
                "testing-library/no-debugging-utils": "off",
            },
        },
        {
            files: ["**/score-*.ts"],
            rules: {
                "eslint-js/no-restricted-syntax": [
                    "error",
                    ...restrictedSyntax,
                    ...bannedImportExtensions,
                    {
                        selector:
                            "ImportDeclaration > ImportSpecifier[local.name='APIOptions']",
                        message:
                            "APIOptions is not available and should not be imported in scoring functions.",
                    },
                    {
                        selector: "ImportDeclaration[source.value='react']",
                        message:
                            "React is not available and should not be imported in scoring functions.",
                    },
                ],
            },
        },
        {
            /**
             * .typetest.ts files are used to do "type testing" :mindblown:
             * It is common practice in these files to declare variables and
             * expressions that are never used.
             */
            files: ["**/*.typetest.ts"],
            rules: {
                "no-unused-vars": "off",
                "no-unused-expressions": "off",
            },
        },
        {
            // oxlint reports the default import of jQuery (`$`), because its
            // types also export `$` by name. eslint-plugin-import didn't.
            files: [
                "packages/perseus/src/components/sortable.tsx",
                "packages/perseus/src/interactive2/movable.ts",
                "packages/perseus/src/util/graphie.test.ts",
                "packages/perseus/src/util/graphie.ts",
                "packages/perseus/src/util/interactive.ts",
                "packages/perseus/src/widgets/orderer/orderer.tsx",
                "packages/perseus/src/widgets/plotter/plotter.tsx",
            ],
            rules: {
                "import/no-named-as-default": "off",
            },
        },
        {
            files: ["**/*.{ts,tsx,mts}"],
            rules: {
                "typescript/strict-boolean-expressions": [
                    "error",
                    {
                        allowNumber: false, // Prevents using numbers as booleans (if (0))
                        allowAny: true, // Allow any type to bypass the rule
                        allowNullableBoolean: true, // Allow nullable booleans in conditionals (e.g., `null` or `undefined`)
                        allowNullableString: true,
                        allowNullableNumber: true,
                    },
                ],
            },
        },
        {
            files: ["**/*.d.ts"],
            rules: {
                "typescript/strict-boolean-expressions": "off",
            },
        },
        {
            // From @typescript-eslint/eslint-recommended: rules that only
            // apply to JS files, or only to TS files.
            files: ["**/*.{js,jsx,cjs}"],
            rules: {
                "no-redeclare": "error",
                "prefer-rest-params": "off",
            },
        },
    ],
});
