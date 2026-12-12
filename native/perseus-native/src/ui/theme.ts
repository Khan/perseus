/**
 * The colours and sizes the renderer uses, standing in for Wonder Blocks'
 * tokens, which are web-only.
 */
export const colors = {
    text: "#21242c",
    subtle: "#5f6167",
    border: "#b8b9bd",
    faintBorder: "#dadbdd",
    background: "#ffffff",
    offWhite: "#f7f8fa",
    blue: "#1865f2",
    blueLight: "#e8f0fe",
    green: "#00a60e",
    greenLight: "#e5f6e7",
    red: "#d92916",
    redLight: "#fbe9e7",
    gold: "#ffb100",
} as const;

export const typography = {
    /**
     * Lato, as in web Perseus and the mobile app. The host app loads it
     * under these names; without it, text falls back to the system font.
     */
    fontFamily: {
        regular: "Lato-Regular",
        italic: "Lato-Italic",
        bold: "Lato-Bold",
        boldItalic: "Lato-BoldItalic",
    },
    /** The size of body text, as in web Perseus on a phone. */
    fontSize: 18,
    lineHeight: 28,
    /**
     * Math is drawn a little larger than the text, as MathJax matches the
     * math font's x-height to the text's.
     */
    mathScale: 1.1,
} as const;

export const spacing = {
    xxSmall: 4,
    xSmall: 8,
    small: 12,
    medium: 16,
    large: 24,
    xLarge: 32,
} as const;
