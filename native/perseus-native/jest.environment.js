// jest-expo's environment, with CanvasKit (Skia's WebAssembly build) loaded,
// so Skia's Jest mock can record pictures, as math-blocks' editor does.
const path = require("node:path");

const ExpoEnvironment = require(
    require("jest-expo/jest-preset").testEnvironment,
);

const skiaDir = path.dirname(
    require.resolve("@shopify/react-native-skia/package.json"),
);
const CanvasKitInit = require(
    require.resolve("canvaskit-wasm/bin/full/canvaskit", {paths: [skiaDir]}),
);

class SkiaEnvironment extends ExpoEnvironment {
    async setup() {
        await super.setup();
        this.global.CanvasKit = await CanvasKitInit({});
    }
}

module.exports = SkiaEnvironment;
