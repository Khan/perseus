import {MathProvider} from "@math-blocks/react-native";
import {Stack} from "expo-router";
import {StatusBar} from "expo-status-bar";
import * as React from "react";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {
    SafeAreaProvider,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

import {MathFontProvider} from "../src/math-font";

function Screens() {
    const insets = useSafeAreaInsets();
    return (
        <MathProvider insets={insets}>
            <Stack
                screenOptions={{
                    headerBackButtonDisplayMode: "minimal",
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
                <Stack.Screen name="item/[...id]" options={{title: "Item"}} />
            </Stack>
        </MathProvider>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <SafeAreaProvider>
                <MathFontProvider>
                    <Screens />
                </MathFontProvider>
                <StatusBar style="auto" />
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
