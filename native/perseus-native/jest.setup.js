// Expo installs some globals lazily: the first read requires their module.
// Jest 30 reads every global when it tears a test file down, after the test
// code's scope has ended, where requiring a module throws. Reading them here,
// while it's allowed, installs them first.
for (const name of [
    "fetch",
    "structuredClone",
    "URL",
    "URLSearchParams",
    "TextDecoderStream",
    "TextEncoderStream",
    "DOMException",
    "__ExpoImportMetaRegistry",
]) {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    globalThis[name];
}

// Skia's native module isn't in Jest. Its mock stands in for the API, so
// modules that import Skia load; nothing is drawn.
jest.mock("@shopify/react-native-skia", () =>
    require("@shopify/react-native-skia/lib/module/mock").Mock(
        globalThis.CanvasKit,
    ),
);

// Tests don't reach the network. A graphie's files fail to load, so it
// shows its placeholder; tests that need them mock fetch themselves.
globalThis.fetch = jest.fn(() =>
    Promise.reject(new Error("No network in tests")),
);

// react-native-webview needs its native module. Tests render a plain view
// with the web view's props in its place.
jest.mock("react-native-webview", () => {
    const React = require("react");
    const {View} = require("react-native");
    return {
        WebView: (props) => <View {...props} />,
    };
});
