/**
 * Dragging the sorter's cards in the web build: where a dragged card draws,
 * and what a drop does.
 */
// The repo's @internal/playwright fixtures are for Perseus's own gallery
// (coverage and the like), not this app.
// eslint-disable-next-line no-restricted-imports
import {expect, test} from "@playwright/test";

import type {Locator, Page} from "@playwright/test";

function byTestId(page: Page, testId: string) {
    return page.locator(`[data-testid="${testId}"]`);
}

async function center(locator: Locator) {
    const box = await locator.boundingBox();
    if (box == null) {
        throw new Error("Not on the page");
    }
    return {x: box.x + box.width / 2, y: box.y + box.height / 2};
}

/** Picks a card up and moves it to a point, without letting go. */
async function dragTo(page: Page, card: Locator, to: {x: number; y: number}) {
    const from = await center(card);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x, from.y + 20, {steps: 3});
    await page.mouse.move(to.x, to.y, {steps: 8});
}

async function readSorterInput(page: Page) {
    return JSON.parse(await byTestId(page, "user-input").inputValue())[
        "sorter 1"
    ];
}

test.beforeEach(async ({page}) => {
    await page.goto("/item/sorter/basic");
    await expect(byTestId(page, "sorter 1-tile-0")).toBeVisible();
});

test("draws a dragged card over the content after the widget", async ({
    page,
}) => {
    const check = byTestId(page, "check");
    await dragTo(page, byTestId(page, "sorter 1-tile-0"), await center(check));

    // The card is drawn in the screen's layer, after the whole item screen,
    // so it's over the Check button rather than under it.
    const layer = byTestId(page, "sorter 1-drag-layer");
    await expect(layer).toBeVisible();
    const order = await layer.evaluate(
        (el, checkEl) =>
            el.compareDocumentPosition(checkEl) &
            Node.DOCUMENT_POSITION_PRECEDING,
        await check.elementHandle(),
    );
    expect(order).not.toBe(0);
    await page.mouse.up();
});

test("slides a card dropped outside every target back, changing nothing", async ({
    page,
}) => {
    const card = byTestId(page, "sorter 1-tile-0");
    const home = await card.boundingBox();
    const before = await readSorterInput(page);

    await dragTo(page, card, await center(byTestId(page, "check")));
    await page.mouse.up();

    // The card shows in its place again once it has slid back.
    await expect(byTestId(page, "sorter 1-drag-layer")).toHaveCount(0);
    await expect(card).toBeVisible();
    // Its place, not its size: a card's size can shift by its border.
    const back = await card.boundingBox();
    expect([back?.x, back?.y]).toEqual([home?.x, home?.y]);
    expect(await readSorterInput(page)).toEqual(before);
});

test("places a card dropped on a blank, and sends it back when dropped on the bank", async ({
    page,
}) => {
    await dragTo(
        page,
        byTestId(page, "sorter 1-tile-0"),
        await center(byTestId(page, "sorter 1-blank-0")),
    );
    await page.mouse.up();
    await expect(
        byTestId(page, "sorter 1-blank-0").locator(
            '[data-testid="sorter 1-tile-0"]',
        ),
    ).toBeVisible();

    await dragTo(
        page,
        byTestId(page, "sorter 1-tile-0"),
        await center(byTestId(page, "sorter 1-bank")),
    );
    await page.mouse.up();
    await expect(
        byTestId(page, "sorter 1-bank").locator(
            '[data-testid="sorter 1-tile-0"]',
        ),
    ).toBeVisible();
});
