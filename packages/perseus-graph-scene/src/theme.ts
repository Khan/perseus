/**
 * The colors scene builders paint with. On the web they can be CSS
 * variables, so a graph follows Perseus's theme as mafs-styles.css does;
 * Skia needs real colors.
 */
export type GraphTheme = {
    /** Axes, arrows, labels and the default figure color. */
    readonly foreground: string;
    readonly gridLine: string;
    readonly interactive: string;
    readonly background: string;
};

/** The CSS variables mafs-styles.css sets, for the SVG renderer on the web. */
export const cssVariableTheme: GraphTheme = {
    foreground: "var(--mafs-fg)",
    gridLine: "var(--mafs-line-color)",
    interactive: "var(--mafs-blue)",
    background: "var(--mafs-bg)",
};

/**
 * Wonder Blocks' light theme colors that mafs-styles.css maps those
 * variables to, for renderers that can't read CSS.
 */
export const lightTheme: GraphTheme = {
    foreground: "#21242c",
    gridLine: "#dadbdd",
    interactive: "#1865f2",
    background: "transparent",
};
