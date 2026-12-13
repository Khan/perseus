// Metro configuration for the demo app. Expo's defaults already handle the
// pnpm workspace (they watch the repository root and follow symlinks).
const {getDefaultConfig} = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// math-blocks bundles its font subsets as WOFF assets.
config.resolver.assetExts.push("woff");

// perseus-core and perseus-score are shared with the web and have require
// cycles among their widget parsers and registries (a widget such as group
// holds content with more widgets). Each cyclic import is only used inside a
// function, never while the modules load, so the cycles are safe, as Metro
// already assumes for node_modules. Ignoring them keeps the warnings that
// matter, for Perseus Native's own code, visible.
config.resolver.requireCycleIgnorePatterns = [
    ...config.resolver.requireCycleIgnorePatterns,
    /(^|[\\/])packages[\\/]perseus-(core|score)[\\/]src[\\/]/,
];

module.exports = config;
