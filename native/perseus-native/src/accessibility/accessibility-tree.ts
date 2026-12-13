/**
 * The controls a screen reader finds in a rendered item, as "role: name"
 * in reading order, in the vocabulary of web Perseus's fixture
 * (`@internal/perseus-native-samples/fixtures/web-accessibility.json`), so
 * the two can be compared.
 */
// RNTL's own role and name rules, the ones its *ByRole queries use. They
// aren't exported from its entry point.
// eslint-disable-next-line @typescript-eslint/no-require-imports, import/no-commonjs
const rntl = require("@testing-library/react-native/dist/helpers/accessibility");

type TestNode = {
    readonly type: unknown;
    readonly props: Record<string, unknown>;
    readonly children: ReadonlyArray<TestNode | string>;
};

/** Native roles, as the web's: toggles are a web button that's pressed. */
const ROLES: Readonly<Record<string, string>> = {
    adjustable: "slider",
    button: "button",
    checkbox: "toggle",
    combobox: "combobox",
    link: "link",
    menuitem: "menuitem",
    radio: "toggle",
    slider: "slider",
    switch: "switch",
    togglebutton: "toggle",
};

/**
 * Spacing that differs only because the web joins text nodes and native
 * joins Text elements: no space before punctuation, none at the ends, one
 * between words. Parentheses around "(Choice A)" are dropped too.
 */
export function normalizeName(name: string): string {
    return name
        .replace(/[()]/g, "")
        .replace(/\s+/g, " ")
        .replace(/\s+([.,;:!?])/g, "$1")
        .trim();
}

export function controlsOf(root: TestNode): Array<string> {
    const found: Array<string> = [];
    const walk = (node: TestNode | string) => {
        if (typeof node === "string" || rntl.isHiddenFromAccessibility(node)) {
            return;
        }
        const role: string = rntl.getRole(node);
        const kind =
            ROLES[role] ?? (node.type === "TextInput" ? "textbox" : null);
        if (kind != null) {
            found.push(
                `${kind}: ${normalizeName(rntl.computeAccessibleName(node) ?? "")}`,
            );
        }
        // A test-renderer tree, not the DOM: there's no query for "every
        // node in reading order".
        // eslint-disable-next-line testing-library/no-node-access
        node.children.forEach(walk);
    };
    walk(root);
    return found;
}

/** How native's controls differ from the web's. */
export type ControlDifference = {
    /** On the web, missing here. */
    readonly webOnly?: ReadonlyArray<string>;
    /** Here, not on the web. */
    readonly nativeOnly?: ReadonlyArray<string>;
    /** Both have them, in a different order. */
    readonly reordered?: true;
};

export function diffControls(
    web: ReadonlyArray<string>,
    native: ReadonlyArray<string>,
): ControlDifference | null {
    const normalizedWeb = web.map((entry) => {
        const [role, ...name] = entry.split(": ");
        return `${role}: ${normalizeName(name.join(": "))}`;
    });
    const remaining = [...native];
    const webOnly: Array<string> = [];
    for (const entry of normalizedWeb) {
        const i = remaining.indexOf(entry);
        if (i === -1) {
            webOnly.push(entry);
        } else {
            remaining.splice(i, 1);
        }
    }
    const nativeOnly = remaining;
    const shared = (
        list: ReadonlyArray<string>,
        others: ReadonlyArray<string>,
    ) => list.filter((entry) => others.includes(entry));
    const reordered =
        shared(normalizedWeb, native).join("\n") !==
        shared(native, normalizedWeb).join("\n");
    if (webOnly.length === 0 && nativeOnly.length === 0 && !reordered) {
        return null;
    }
    return {
        ...(webOnly.length > 0 ? {webOnly} : {}),
        ...(nativeOnly.length > 0 ? {nativeOnly} : {}),
        ...(reordered ? {reordered: true} : {}),
    };
}
