// The app's entry on the web. React Native Skia draws with CanvasKit there,
// and reads it when its modules load, so CanvasKit's WebAssembly
// (public/canvaskit.wasm, copied there by scripts/copy-canvaskit.js) has to
// be loaded before the app's modules run. Metro bundles a require() call's
// module but runs it only when the call runs.
import {LoadSkiaWeb} from "@shopify/react-native-skia/lib/module/web";

LoadSkiaWeb({locateFile: () => "/canvaskit.wasm"}).then(() => {
    require("expo-router/entry");
});
