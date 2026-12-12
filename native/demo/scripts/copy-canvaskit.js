// Copies CanvasKit's WebAssembly, which React Native Skia draws with on the
// web, into public/, where the web build serves it from. It's generated
// rather than committed, so it always matches the installed Skia.
const fs = require("node:fs");
const path = require("node:path");

const skia = path.dirname(
    require.resolve("@shopify/react-native-skia/package.json"),
);
const canvaskit = path.dirname(
    require.resolve("canvaskit-wasm/package.json", {paths: [skia]}),
);
const publicDir = path.join(__dirname, "../public");
fs.mkdirSync(publicDir, {recursive: true});
fs.copyFileSync(
    path.join(canvaskit, "bin/full/canvaskit.wasm"),
    path.join(publicDir, "canvaskit.wasm"),
);
