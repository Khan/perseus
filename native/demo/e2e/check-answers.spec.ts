/**
 * For each ported widget: give a right answer and a wrong one through the
 * widget's own UI in the web build, press Check, and read the score the
 * demo shows. Scoring itself is perseus-score's; these tests check that
 * what a learner does in the UI reaches it as the right input.
 */
// The repo's @internal/playwright fixtures are for Perseus's own gallery
// (coverage and the like), not this app.
// eslint-disable-next-line no-restricted-imports
import {expect, test} from "@playwright/test";

import type {Page} from "@playwright/test";

function byTestId(page: Page, testId: string) {
    return page.locator(`[data-testid="${testId}"]`);
}

async function openItem(page: Page, id: string) {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`/item/${id}`);
    await expect(byTestId(page, "item-screen")).toBeVisible();
    return errors;
}

/** Presses the item's Check button and reads the score it shows. */
async function checkScore(page: Page) {
    await byTestId(page, "check").click();
    const text = await byTestId(page, "score").innerText();
    const score = JSON.parse(text.slice(text.indexOf("{")));
    return score.type === "points"
        ? {earned: score.earned, total: score.total}
        : {type: score.type};
}

const RIGHT = {earned: 1, total: 1};
const WRONG = {earned: 0, total: 1};

test.describe("radio", () => {
    for (const [choice, expected] of [
        [2, RIGHT],
        [1, WRONG],
    ] as const) {
        test(`scores choice ${choice} as ${expected.earned}`, async ({
            page,
        }) => {
            const errors = await openItem(page, "radio/single-select");
            await byTestId(page, `radio-radio 1-choice-${choice}`).click();
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("numeric input", () => {
    for (const [text, expected] of [
        ["1252", RIGHT],
        ["1250", WRONG],
    ] as const) {
        test(`scores ${text} as ${expected.earned}`, async ({page}) => {
            const errors = await openItem(page, "numeric-input/basic");
            await byTestId(page, "numeric-input-numeric-input 1").fill(text);
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("expression", () => {
    for (const [typed, expected] of [
        ["5/8", RIGHT],
        ["1/2", WRONG],
    ] as const) {
        test(`scores ${typed} as ${expected.earned}`, async ({page}) => {
            const errors = await openItem(page, "expression/fraction");
            await byTestId(page, "expression-expression 1").tap();
            await page.keyboard.type(typed);
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("dropdown", () => {
    for (const [option, expected] of [
        [1, RIGHT],
        [0, WRONG],
    ] as const) {
        test(`scores option ${option} as ${expected.earned}`, async ({
            page,
        }) => {
            const errors = await openItem(page, "dropdown/basic");
            await byTestId(page, "dropdown-dropdown 1").click();
            await byTestId(
                page,
                `dropdown-dropdown 1-option-${option}`,
            ).click();
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("label image", () => {
    // Choices: Trucks, Vans, Cars, SUVs. The markers want SUVs, Trucks,
    // Cars and Vans.
    for (const [answers, expected] of [
        [[3, 0, 2, 1], RIGHT],
        [[0, 3, 2, 1], WRONG],
    ] as const) {
        test(`scores ${answers.join(",")} as ${expected.earned}`, async ({
            page,
        }) => {
            const errors = await openItem(page, "label-image/text");
            for (const [marker, choice] of answers.entries()) {
                await byTestId(
                    page,
                    `label-image-label-image 1-marker-${marker}`,
                ).click();
                await byTestId(
                    page,
                    `label-image-label-image 1-choice-${choice}`,
                ).click();
                // A single answer closes the sheet.
                await expect(
                    byTestId(
                        page,
                        `label-image-label-image 1-choice-${choice}`,
                    ),
                ).toBeHidden();
            }
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("categorizer", () => {
    for (const [categories, expected] of [
        [[1, 3], RIGHT],
        [[2, 3], WRONG],
    ] as const) {
        test(`scores ${categories.join(",")} as ${expected.earned}`, async ({
            page,
        }) => {
            const errors = await openItem(page, "categorizer/basic");
            for (const [item, category] of categories.entries()) {
                await byTestId(
                    page,
                    `categorizer 1-item-${item}-category-${category}`,
                ).click();
            }
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("number line", () => {
    // The line runs -4 to 4, with 30px at each end for the arrows; the
    // answer is -2.5.
    for (const [value, expected] of [
        [-2.5, RIGHT],
        [1, WRONG],
    ] as const) {
        test(`scores ${value} as ${expected.earned}`, async ({page}) => {
            const errors = await openItem(page, "number-line/basic");
            const line = byTestId(page, "number-line 1-line");
            const width = await line.evaluate(
                (el) => el.getBoundingClientRect().width,
            );
            const x = 30 + ((value + 4) / 8) * (width - 60);
            await line.click({position: {x, y: 40}});
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("sorter", () => {
    // The cards start as Fifth, First, Third, Second, Fourth.
    for (const [order, expected] of [
        [[1, 3, 2, 4, 0], RIGHT],
        [[0, 1, 2, 3, 4], WRONG],
    ] as const) {
        test(`scores ${order.join(",")} as ${expected.earned}`, async ({
            page,
        }) => {
            const errors = await openItem(page, "sorter/basic");
            for (const [blank, tile] of order.entries()) {
                await byTestId(page, `sorter 1-tile-${tile}`).click();
                await byTestId(page, `sorter 1-blank-${blank}-target`).click();
            }
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

/**
 * Drags on a graph with the mouse, from and to points in graph units. The
 * graph is square, with `range` across each side.
 */
async function dragOnGraph(
    page: Page,
    range: [number, number],
    from: [number, number],
    to: [number, number],
) {
    const box = await byTestId(page, "interactive-graph 1-graph").boundingBox();
    if (box == null) {
        throw new Error("The graph isn't on the page");
    }
    const [min, max] = range;
    const toPage = ([x, y]: [number, number]) => [
        box.x + ((x - min) / (max - min)) * box.width,
        box.y + ((max - y) / (max - min)) * box.height,
    ];
    const [x0, y0] = toPage(from);
    const [x1, y1] = toPage(to);
    await page.mouse.move(x0, y0);
    await page.mouse.down();
    await page.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, {steps: 5});
    await page.mouse.move(x1, y1, {steps: 5});
    await page.mouse.up();
}

test.describe("interactive graph", () => {
    // The segment starts from (-5, 5) to (5, 5); the answer is from
    // (-7, 7) to (2, 5).
    for (const [end, expected] of [
        [[2, 5], RIGHT],
        [[3, 5], WRONG],
    ] as const) {
        test(`scores a segment to (${end.join(", ")}) as ${
            expected.earned
        }`, async ({page}) => {
            const errors = await openItem(page, "interactive-graph/segment");
            await dragOnGraph(page, [-10, 10], [-5, 5], [-7, 7]);
            await dragOnGraph(page, [-10, 10], [5, 5], [...end]);
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("interactive graph circle", () => {
    // The circle starts at (0, 0) with radius 2; the answer is at (-2, -4)
    // with radius 2.
    for (const [center, expected] of [
        [[-2, -4], RIGHT],
        [[-2, -3], WRONG],
    ] as const) {
        test(`scores a circle at (${center.join(", ")}) as ${
            expected.earned
        }`, async ({page}) => {
            const errors = await openItem(page, "interactive-graph/circle");
            // Grab the circle inside, away from its center handle.
            await dragOnGraph(
                page,
                [-10, 10],
                [-1, 1],
                [center[0] - 1, center[1] + 1],
            );
            expect(await checkScore(page)).toEqual(expected);
            expect(errors).toEqual([]);
        });
    }
});

test.describe("graded group", () => {
    // A graded group isn't scored with the item: its own Check button
    // says whether its widgets are right.
    for (const [option, result] of [
        [0, "Correct!"],
        [1, "Keep trying"],
    ] as const) {
        test(`says "${result}" for option ${option}`, async ({page}) => {
            const errors = await openItem(page, "graded-group/with-dropdown");
            await byTestId(page, "dropdown-dropdown 1").click();
            await byTestId(
                page,
                `dropdown-dropdown 1-option-${option}`,
            ).click();
            await page
                .getByRole("button", {name: "Check", exact: true})
                .first()
                .click();
            await expect(byTestId(page, "graded-group-result")).toHaveText(
                result,
            );
            expect(errors).toEqual([]);
        });
    }
});
