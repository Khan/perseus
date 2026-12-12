module.exports = {
    preset: "jest-expo",
    testEnvironment: "<rootDir>/jest.environment.js",
    setupFiles: [
        "<rootDir>/jest.setup.js",
        "react-native-gesture-handler/jestSetup.js",
    ],
    // pnpm keeps packages under node_modules/.pnpm, so the packages that ship
    // untranspiled ESM are matched by name wherever they are.
    transformIgnorePatterns: [
        "node_modules/(?!(\\.pnpm/[^/]+/node_modules/)?((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-svg|@math-blocks/.*|@shopify/react-native-skia|zustand))",
    ],
};
