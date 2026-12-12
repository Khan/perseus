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
