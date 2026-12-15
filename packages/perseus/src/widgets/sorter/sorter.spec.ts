import {expect, test} from "@internal/playwright";
import {scoreQuestion} from "@khanacademy/perseus-score";

import renderQuestion from "../../testing/playwright/render-question";

import {
    generateTimelineQuestion,
    twoCardVerticalQuestion,
} from "./sorter.testdata";

import type {Locator, Page} from "@playwright/test";

const BLANKS = '[data-blank="true"]';
const BANK_TILES = "ul li";

async function box(
    locator: Locator,
): Promise<{x: number; y: number; width: number; height: number}> {
    const result = await locator.boundingBox();
    if (!result) {
        throw new Error(`${locator} is not visible`);
    }
    return result;
}

async function center(locator: Locator): Promise<{x: number; y: number}> {
    const {x, y, width, height} = await box(locator);
    return {x: x + width / 2, y: y + height / 2};
}

async function setSorterWidth(page: Page, width: number): Promise<void> {
    const sorter = page
        .getByRole("list", {name: "Choices"})
        .locator("xpath=../..");
    await sorter.evaluate((element, px) => {
        element.style.inlineSize = `${px}px`;
    }, width);
}

async function getTimelineLayout(
    page: Page,
): Promise<"single-row" | "staggered" | "vertical"> {
    const orientation = await page
        .getByTestId("legend-bar")
        .getAttribute("data-orientation");
    if (orientation === "vertical") {
        return "vertical";
    }
    const blanks = page.getByRole("list", {name: /^Stages/}).locator(BLANKS);
    const first = await box(blanks.nth(0));
    const second = await box(blanks.nth(1));
    return second.y >= first.y + first.height ? "staggered" : "single-row";
}

// dnd-kit marks the tile being dragged with this attribute.
const DRAGGING_TILE = "[data-dnd-dragging]";

async function dragTileToBlank(
    tile: Locator,
    blank: Locator,
    tileText: string,
): Promise<void> {
    const page = tile.page();
    const from = await center(tile);

    // dnd-kit ignores a new pointerdown until it has finished cleaning up
    // after the previous drop, which happens a render or two after the
    // dropped tile shows up in its blank. Nothing in the DOM says when that
    // cleanup is done, so we check that the drag actually started and try
    // again if it didn't.
    await expect(async () => {
        await page.mouse.move(from.x, from.y);
        await page.mouse.down();
        // Nudge the pointer so dnd-kit's PointerSensor starts the drag.
        await page.mouse.move(from.x + 20, from.y + 20);
        try {
            await expect(page.locator(DRAGGING_TILE)).not.toHaveCount(0, {
                timeout: 500,
            });
        } catch (e) {
            await page.mouse.up();
            throw e;
        }
    }).toPass();

    const to = await center(blank);
    await page.mouse.move(to.x, to.y);
    await page.mouse.up();
    await expect(blank).toContainText(tileText);
}

test.describe("Sorter widget (drag-and-drop)", () => {
    test.use({reducedMotion: "reduce"});

    test("places a card in a blank when it is dragged onto the blank", async ({
        mount,
        page,
    }) => {
        await renderQuestion(mount, twoCardVerticalQuestion);
        const blanks = page.locator(BLANKS);
        const apple = page.locator(BANK_TILES, {hasText: "Apple"});
        await expect(blanks).toHaveCount(2);

        await dragTileToBlank(apple, blanks.nth(0), "Apple");

        await expect(blanks.nth(0)).toContainText("Apple");
        await expect(apple).toHaveCount(0);
    });

    test("scores as correct after the cards are dragged into the right order", async ({
        mount,
        page,
    }) => {
        const {getUserInputMap} = await renderQuestion(
            mount,
            twoCardVerticalQuestion,
        );
        const blanks = page.locator(BLANKS);
        const tile = (text: string) =>
            page.locator(BANK_TILES, {hasText: text});
        await expect(blanks).toHaveCount(2);

        await dragTileToBlank(tile("Apple"), blanks.nth(0), "Apple");
        await dragTileToBlank(tile("Banana"), blanks.nth(1), "Banana");

        const score = scoreQuestion(
            twoCardVerticalQuestion,
            await getUserInputMap(),
            "en",
        );
        expect(score).toHaveBeenAnsweredCorrectly();
    });
});

test.describe("Sorter widget (timeline)", () => {
    test.use({viewport: {width: 1024, height: 768}});

    test("staggers odd blanks above the line and even blanks below it", async ({
        mount,
        page,
    }) => {
        await renderQuestion(mount, generateTimelineQuestion(5));
        const blanks = page
            .getByRole("list", {name: /^Stages/})
            .locator(BLANKS);
        await expect(blanks).toHaveCount(5);

        const line = await box(page.getByTestId("legend-bar"));
        for (const index of [0, 2, 4]) {
            const blank = await box(blanks.nth(index));
            expect(blank.y + blank.height).toBeLessThanOrEqual(line.y);
        }
        for (const index of [1, 3]) {
            const blank = await box(blanks.nth(index));
            expect(blank.y).toBeGreaterThanOrEqual(line.y + line.height);
        }
    });

    test.describe("responsive layout", () => {
        for (const {count, width, expected} of [
            {count: 4, width: 496, expected: "single-row"},
            {count: 4, width: 495, expected: "staggered"},
            {count: 4, width: 303, expected: "vertical"},
            {count: 7, width: 496, expected: "staggered"},
            {count: 7, width: 495, expected: "vertical"},
        ] as const) {
            test(`renders ${count} cards as ${expected} at ${width}px`, async ({
                mount,
                page,
            }) => {
                await renderQuestion(mount, generateTimelineQuestion(count));

                await setSorterWidth(page, width);

                await expect.poll(() => getTimelineLayout(page)).toBe(expected);
            });
        }
    });
});
