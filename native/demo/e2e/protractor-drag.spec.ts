/**
 * Moving and turning the interactive graph's protractor in the web build:
 * it's drawn in the page's top layer, so it goes past the graph and over
 * the content after it.
 */
// The repo's @internal/playwright fixtures are for Perseus's own gallery
// (coverage and the like), not this app.
// eslint-disable-next-line no-restricted-imports
import {expect, test} from "@playwright/test";

import type {Locator, Page} from "@playwright/test";

const WIDGET = "interactive-graph 1";

function byTestId(page: Page, testId: string) {
    return page.locator(`[data-testid="${testId}"]`);
}

async function box(locator: Locator) {
    const rect = await locator.boundingBox();
    if (rect == null) {
        throw new Error("Not on the page");
    }
    return rect;
}

/** Drags with a finger-like mouse from one point to another. */
async function drag(
    page: Page,
    from: {x: number; y: number},
    to: {x: number; y: number},
) {
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, {steps: 12});
    await page.mouse.up();
}

test.beforeEach(async ({page}) => {
    await page.goto("/item/interactive-graph/protractor");
    await expect(byTestId(page, `${WIDGET}-protractor-image`)).toBeVisible();
});

test("moves the protractor over the content after the graph", async ({
    page,
}) => {
    const image = byTestId(page, `${WIDGET}-protractor-image`);
    const graph = await box(byTestId(page, `${WIDGET}-container`));
    const check = await box(byTestId(page, "check"));
    const start = await box(image);

    // Grab it just above the middle of its straight edge, and drop it so
    // that spot is level with the Check button, below the graph, and its
    // left end is on the Check button.
    const grab = {
        x: start.x + start.width / 2,
        y: start.y + start.height * 0.8,
    };
    const to = {
        x: check.x + start.width / 2,
        y: check.y + check.height / 2,
    };
    await drag(page, grab, to);

    const moved = await box(image);
    expect(moved.y - start.y).toBeCloseTo(to.y - grab.y, 0);
    expect(moved.y + moved.height).toBeGreaterThan(graph.y + graph.height);
    await expect(image).toBeVisible();
    await page.screenshot({path: "test-results/protractor-moved.png"});

    // It turns there too, by its handle.
    const before = await image.evaluate((el) => getComputedStyle(el).transform);
    const handle = {x: moved.x + 8, y: moved.y + moved.height * 0.83};
    await drag(page, handle, {x: handle.x + 10, y: handle.y - 80});
    const after = await image.evaluate((el) => getComputedStyle(el).transform);
    expect(after).not.toBe(before);
    await page.screenshot({path: "test-results/protractor-turned.png"});
});
