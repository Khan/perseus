import {KA_MATH_COLORS} from "@khanacademy/perseus-tex";
import * as React from "react";
import {StyleSheet} from "react-native";

import {ThemeSwitcherContext} from "../wonderblocks-rn/core/use-theme";

import type {GraphTheme} from "@khanacademy/perseus-graph-scene";
import type {MathColors} from "@khanacademy/perseus-tex";

/**
 * The colours the renderer uses, standing in for Wonder Blocks' semantic
 * colour tokens, which are web-only. Each key names the token it follows, so
 * the dark values are the same tokens' values in WB's `syl-dark` theme, as
 * web Perseus uses for dark mode.
 */
export type Colors = {
    /** core.foreground.neutral.strong */
    readonly text: string;
    /** core.foreground.neutral.default */
    readonly subtle: string;
    /** core.border.neutral.default */
    readonly border: string;
    /** core.border.neutral.subtle */
    readonly faintBorder: string;
    /** core.background.base.default */
    readonly background: string;
    /** core.background.base.subtle: pressed rows, code, placeholders. */
    readonly offWhite: string;
    /** core.foreground.instructive.default */
    readonly blue: string;
    /** core.background.instructive.subtle */
    readonly blueLight: string;
    /** core.foreground.success.default */
    readonly green: string;
    /** core.background.success.subtle */
    readonly greenLight: string;
    /** core.foreground.critical.default */
    readonly red: string;
    /** core.background.critical.subtle */
    readonly redLight: string;
    /** core.foreground.warning.default */
    readonly gold: string;
    /**
     * core.foreground.knockout.default: text and outlines drawn on a
     * coloured fill, or around a figure to separate it from what's behind.
     */
    readonly knockout: string;
    /** core.background.overlay.default: behind a sheet. */
    readonly overlay: string;
    /** Behind selected math in a math input. */
    readonly selection: string;
};

export const lightColors: Colors = {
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
    knockout: "#ffffff",
    overlay: "rgba(33, 36, 44, 0.4)",
    // math-blocks' default.
    selection: "#b4d5fe",
};

/** Wonder Blocks' `syl-dark` values for the same tokens. */
export const darkColors: Colors = {
    text: "#ededee",
    subtle: "#cbcbcd",
    border: "#8a8b90",
    faintBorder: "#4a4c53",
    background: "#252531",
    offWhite: "#151521",
    blue: "#6c82ff",
    blueLight: "#222149",
    green: "#72bb82",
    greenLight: "#1a2924",
    red: "#f97f7f",
    redLight: "#3b141a",
    gold: "#fcb706",
    knockout: "#151521",
    overlay: "rgba(21, 21, 33, 0.8)",
    // core.background.instructive.default at 40%, which keeps the math
    // over it readable.
    selection: "rgba(87, 83, 250, 0.4)",
};

/**
 * The light palette, for code outside a component. Components should take
 * their colours from `usePerseusTheme()`, so that they follow dark mode.
 */
export const colors = lightColors;

/**
 * KA's math colours (`semanticColor.learning.math.foreground`) in
 * `syl-dark`: what the colour macros, locked figures and graphie labels draw
 * in on a dark background.
 */
export const darkMathColors: MathColors = {
    blue: "#87cbfc",
    gold: "#fcc539",
    green: "#97d39e",
    gray: "#cbcbcd",
    grayH: "#e0e0e1",
    grayI: "#ededee",
    purple: "#bfcaff",
    purpleD: "#8da2ff",
    pink: "#f8a2d6",
    red: "#fbb1b1",
};

type NamedStyles = Parameters<typeof StyleSheet.create>[0];

export type ColorScheme = "light" | "dark";

/** The interactive graph's colours, as mafs-styles.css maps them. */
export type NativeGraphTheme = GraphTheme & {
    /** The line around the graph. */
    readonly border: string;
};

export type PerseusTheme = {
    readonly scheme: ColorScheme;
    readonly colors: Colors;
    readonly mathColors: MathColors;
    readonly graph: NativeGraphTheme;
    /**
     * Values for the Wonder Blocks CSS variables that graph scenes may use,
     * as on the web (e.g. perseus-core's `lockedFigureColors`). Skia can't
     * read CSS, so scenes are resolved with these before they're drawn.
     */
    readonly cssVariables: Readonly<Record<string, string>>;
};

/** A Wonder Blocks semantic colour's CSS variable, as web Perseus uses. */
function wbVariable(token: string): string {
    return `var(--wb-semanticColor-${token})`;
}

function cssVariablesFor(
    colors: Colors,
    mathColors: MathColors,
): Readonly<Record<string, string>> {
    const variables: Record<string, string> = {
        [wbVariable("core-foreground-neutral-strong")]: colors.text,
        [wbVariable("core-foreground-neutral-default")]: colors.subtle,
        [wbVariable("core-background-base-default")]: colors.background,
        [wbVariable("core-border-knockout-default")]: colors.knockout,
        [wbVariable("core-foreground-knockout-default")]: colors.knockout,
        [wbVariable("core-foreground-instructive-default")]: colors.blue,
    };
    for (const [name, value] of Object.entries(mathColors)) {
        variables[wbVariable(`learning-math-foreground-${name}`)] = value;
    }
    return variables;
}

/**
 * The knockout colour, as a CSS variable for graph scenes: around a figure
 * to separate it from what's behind, white in light mode.
 */
export const KNOCKOUT_COLOR = wbVariable("core-border-knockout-default");

/** The page's background colour, as a CSS variable for graph scenes. */
export const BACKGROUND_COLOR = wbVariable("core-background-base-default");

export const lightTheme: PerseusTheme = {
    scheme: "light",
    colors: lightColors,
    mathColors: KA_MATH_COLORS,
    graph: {
        foreground: lightColors.text,
        gridLine: lightColors.faintBorder,
        interactive: lightColors.blue,
        background: "transparent",
        border: "#21242c52",
    },
    cssVariables: cssVariablesFor(lightColors, KA_MATH_COLORS),
};

export const darkTheme: PerseusTheme = {
    scheme: "dark",
    colors: darkColors,
    mathColors: darkMathColors,
    graph: {
        foreground: darkColors.text,
        gridLine: darkColors.faintBorder,
        interactive: darkColors.blue,
        background: "transparent",
        // The text colour at 32%, as in light mode.
        border: "#ededee52",
    },
    cssVariables: cssVariablesFor(darkColors, darkMathColors),
};

/**
 * The theme to draw in. The host picks dark mode with Wonder Blocks'
 * `ThemeSwitcherContext`, as the mobile app does, so Perseus and the Wonder
 * Blocks components in it switch together.
 */
export function usePerseusTheme(): PerseusTheme {
    const name = React.useContext(ThemeSwitcherContext);
    return name === "dark" ? darkTheme : lightTheme;
}

/**
 * Makes a hook that returns `StyleSheet.create(build(colors))` for the
 * current theme. Each theme's sheet is built once, the first time it's used.
 */
export function createThemedStyles<S extends NamedStyles>(
    build: (colors: Colors) => S,
): () => Readonly<S> {
    const sheets = new Map<ColorScheme, Readonly<S>>();
    return function useThemedStyles(): Readonly<S> {
        const theme = usePerseusTheme();
        let sheet = sheets.get(theme.scheme);
        if (sheet == null) {
            sheet = StyleSheet.create(build(theme.colors));
            sheets.set(theme.scheme, sheet);
        }
        return sheet;
    };
}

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
