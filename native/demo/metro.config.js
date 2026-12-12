// Metro configuration for the demo app. Expo's defaults already handle the
// pnpm workspace (they watch the repository root and follow symlinks).
const {getDefaultConfig} = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// math-blocks bundles its font subsets as WOFF assets.
config.resolver.assetExts.push("woff");

module.exports = config;
