/**
 * Screenshots of every sample item in the web build, compared with our own
 * baselines in screenshots.spec.ts-snapshots/. They catch unintended changes
 * to how items look; they don't compare with web Perseus, which draws math
 * and graphs differently on purpose (see the side-by-side gallery for that).
 *
 * After an intended change, rewrite the baselines with
 * `pnpm e2e -- screenshots.spec.ts --update-snapshots`.
 */
import {sampleItems} from "@internal/perseus-native-samples";
// The repo's @internal/playwright fixtures are for Perseus's own gallery
// (coverage and the like), not this app.
// eslint-disable-next-line no-restricted-imports
import {expect, test} from "@playwright/test";

for (const {id} of sampleItems) {
    test(`${id} looks like its baseline`, async ({page}) => {
        await page.goto(`/item/${id}`);
        const card = page.locator('[data-testid="item-card"]');
        await expect(card).toBeVisible();
        // Wait for remote images, graphies and fonts. The demo has no
        // "everything loaded" signal to wait for instead.
        // eslint-disable-next-line playwright/no-networkidle
        await page.waitForLoadState("networkidle");
        await page.evaluate(() => document.fonts.ready);

        await expect(card).toHaveScreenshot(`${id.replace(/\//g, "-")}.png`, {
            animations: "disabled",
            // A video's player comes from YouTube, which isn't ours to test.
            mask: [card.locator("iframe")],
            maxDiffPixelRatio: 0.002,
        });
    });
}
