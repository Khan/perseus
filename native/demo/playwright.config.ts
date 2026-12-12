import {defineConfig} from "@playwright/test";

/**
 * Playwright tests for the demo's web build. Build it first with
 * `pnpm export:web`; `pnpm e2e` does both.
 */
export default defineConfig({
    testDir: "./e2e",
    timeout: 60_000,
    fullyParallel: true,
    use: {
        baseURL: "http://localhost:8099",
        // A phone-sized window, with touch.
        viewport: {width: 420, height: 900},
        hasTouch: true,
        trace: "off",
        // Where a machine has its own Chromium and not the one this
        // Playwright version downloads, PW_CHROMIUM_PATH points at it.
        launchOptions: process.env.PW_CHROMIUM_PATH
            ? {executablePath: process.env.PW_CHROMIUM_PATH}
            : {},
    },
    webServer: {
        command: "node scripts/serve-web.js dist 8099",
        port: 8099,
        reuseExistingServer: true,
    },
});
