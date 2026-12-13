import {
    ThemeSwitcherContext,
    darkColors,
    lightColors,
} from "@khanacademy/perseus-native";
import {MATH_KEYPAD_STYLES, MathProvider} from "@math-blocks/react-native";
import {DarkTheme, DefaultTheme, Stack, ThemeProvider} from "expo-router";
import {StatusBar} from "expo-status-bar";
import * as React from "react";
import {Pressable, Text} from "react-native";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {
    SafeAreaProvider,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

import {ColorSchemeProvider, useDemoColorScheme} from "../src/color-scheme";
import {MathFontProvider} from "../src/math-font";

import type {Theme} from "expo-router";

/** React Navigation's themes, in Perseus Native's colours. */
const NAVIGATION_THEMES: Record<"light" | "dark", Theme> = {
    light: {
        ...DefaultTheme,
        colors: {
            ...DefaultTheme.colors,
            primary: lightColors.blue,
            background: lightColors.offWhite,
            card: lightColors.background,
            text: lightColors.text,
            border: lightColors.faintBorder,
        },
    },
    dark: {
        ...DarkTheme,
        colors: {
            ...DarkTheme.colors,
            primary: darkColors.blue,
            background: darkColors.offWhite,
            card: darkColors.background,
            text: darkColors.text,
            border: darkColors.faintBorder,
        },
    },
};

/** The header's button that switches between light and dark mode. */
function ColorSchemeButton() {
    const {scheme, toggle} = useDemoColorScheme();
    const colors = scheme === "dark" ? darkColors : lightColors;
    return (
        <Pressable
            onPress={toggle}
            role="switch"
            aria-checked={scheme === "dark"}
            aria-label="Dark mode"
            hitSlop={8}
            testID="color-scheme-toggle"
            style={{paddingHorizontal: 8}}
        >
            <Text style={{color: colors.blue, fontSize: 15}}>
                {scheme === "dark" ? "Light" : "Dark"}
            </Text>
        </Pressable>
    );
}

function Screens() {
    const insets = useSafeAreaInsets();
    const {scheme} = useDemoColorScheme();
    return (
        <ThemeSwitcherContext.Provider
            value={scheme === "dark" ? "dark" : "default"}
        >
            <ThemeProvider value={NAVIGATION_THEMES[scheme]}>
                <MathProvider
                    insets={insets}
                    keypadStyle={MATH_KEYPAD_STYLES[scheme]}
                >
                    <Stack
                        screenOptions={{
                            headerBackButtonDisplayMode: "minimal",
                            headerRight: () => <ColorSchemeButton />,
                        }}
                    >
                        <Stack.Screen
                            name="index"
                            options={{title: "Perseus Native"}}
                        />
                        <Stack.Screen
                            name="self-check"
                            options={{title: "Self-check"}}
                        />
                        <Stack.Screen
                            name="item/[...id]"
                            options={{title: "Item"}}
                        />
                    </Stack>
                </MathProvider>
            </ThemeProvider>
            <StatusBar style={scheme === "dark" ? "light" : "dark"} />
        </ThemeSwitcherContext.Provider>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <SafeAreaProvider>
                <ColorSchemeProvider>
                    <MathFontProvider>
                        <Screens />
                    </MathFontProvider>
                </ColorSchemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
