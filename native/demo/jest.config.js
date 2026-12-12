module.exports = {
    preset: "jest-expo",
    setupFiles: ["<rootDir>/jest.setup.js"],
    // pnpm keeps packages under node_modules/.pnpm, so the packages that ship
    // untranspiled ESM are matched by name wherever they are.
    transformIgnorePatterns: [
        "node_modules/(?!(\\.pnpm/[^/]+/node_modules/)?((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-svg|@math-blocks/.*|@shopify/react-native-skia|zustand))",
    ],
};
