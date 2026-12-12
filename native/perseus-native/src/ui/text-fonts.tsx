import * as React from "react";

import type {SkTypefaceFontProvider} from "@shopify/react-native-skia";

/** The family name text drawn by Skia asks for. */
export const TEXT_FONT_FAMILY = "Lato";

const TextFontsContext = React.createContext<SkTypefaceFontProvider | null>(
    null,
);

/**
 * Gives text drawn by Skia, such as graphie labels, its fonts: Lato, under
 * the family name {@link TEXT_FONT_FAMILY}, regular and bold. Skia can't use
 * the fonts the host loads for `Text`, so the host loads them again, with
 * Skia's `useFonts`:
 *
 *     const fonts = useFonts({Lato: [regular, bold]});
 *
 * Without it, text labels are typeset in the math font.
 */
export function TextFontsProvider({
    fonts,
    children,
}: {
    fonts: SkTypefaceFontProvider | null;
    children: React.ReactNode;
}) {
    return (
        <TextFontsContext.Provider value={fonts}>
            {children}
        </TextFontsContext.Provider>
    );
}

export function useTextFonts(): SkTypefaceFontProvider | null {
    return React.useContext(TextFontsContext);
}
