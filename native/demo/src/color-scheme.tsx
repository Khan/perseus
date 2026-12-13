import * as React from "react";
import {Platform, useColorScheme} from "react-native";

import type {ColorScheme} from "@khanacademy/perseus-native";

type ColorSchemeState = {
    readonly scheme: ColorScheme;
    readonly toggle: () => void;
};

const ColorSchemeContext = React.createContext<ColorSchemeState>({
    scheme: "light",
    toggle: () => {},
});

/**
 * The scheme a web page asks for with `?theme=dark` or `?theme=light`, so
 * that tests and screenshots can open a sample in either.
 */
function schemeFromUrl(): ColorScheme | null {
    if (Platform.OS !== "web" || typeof window === "undefined") {
        return null;
    }
    const theme = new URLSearchParams(window.location.search).get("theme");
    return theme === "dark" || theme === "light" ? theme : null;
}

/**
 * The demo's light or dark mode: the device's setting until the header's
 * button picks one.
 */
export function ColorSchemeProvider({children}: {children: React.ReactNode}) {
    const system = useColorScheme();
    const [chosen, setChosen] = React.useState<ColorScheme | null>(
        schemeFromUrl,
    );
    const scheme = chosen ?? (system === "dark" ? "dark" : "light");
    const value = React.useMemo(
        () => ({
            scheme,
            toggle: () => setChosen(scheme === "dark" ? "light" : "dark"),
        }),
        [scheme],
    );
    return (
        <ColorSchemeContext.Provider value={value}>
            {children}
        </ColorSchemeContext.Provider>
    );
}

export function useDemoColorScheme(): ColorSchemeState {
    return React.useContext(ColorSchemeContext);
}
