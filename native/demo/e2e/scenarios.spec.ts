/**
 * Plays every behaviour scenario through the widgets' own UI in the web
 * build, and checks the live user input after each step against what web
 * Perseus reported for the same scenario (the trace recorded by
 * packages/perseus/src/__tests__/native-scenario-traces.test.tsx). The
 * headless replay in perseus-native checks the logic; this checks that the
 * UI reaches it the same way.
 */
import {getSampleItem, scenarios} from "@internal/perseus-native-samples";
import webTraces from "@internal/perseus-native-samples/fixtures/web-scenario-traces.json";
import * as KAS from "@khanacademy/kas";
import {initializeGraphState} from "@khanacademy/perseus-graph-logic";
// The repo's @internal/playwright fixtures are for Perseus's own gallery
// (coverage and the like), not this app.
// eslint-disable-next-line no-restricted-imports
import {expect, test} from "@playwright/test";

import {getDisplayChoices} from "../../perseus-native/src/widgets/radio/radio-input";

import type {
    Scenario,
    ScenarioWidgetAction,
} from "@internal/perseus-native-samples";
import type {PerseusWidget} from "@khanacademy/perseus-core";
import type {
    Coord,
    InteractiveGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {Page} from "@playwright/test";

type Trace = {
    steps: Array<Readonly<Record<string, unknown>>>;
};
const traces: Record<string, Trace> = webTraces;

function byTestId(page: Page, testId: string) {
    return page.locator(`[data-testid="${testId}"]`);
}

/** The demo's live user input, as JSON. */
async function readUserInput(page: Page): Promise<Record<string, unknown>> {
    return JSON.parse(await byTestId(page, "user-input").inputValue());
}

/** Whether two math answers are the same math, in the same form. */
function sameMath(a: unknown, b: unknown): boolean {
    if (typeof a !== "string" || typeof b !== "string") {
        return false;
    }
    const left = KAS.parse(a);
    const right = KAS.parse(b);
    return (
        left.parsed &&
        right.parsed &&
        KAS.compare(left.expr, right.expr, {form: true, simplify: false}).equal
    );
}

/**
 * Our input after a step, with each math answer that means the same as web
 * Perseus's written its way: web Perseus's math input turns a typed "5/8"
 * into "\\frac{5}{8}", which grades the same.
 */
function likeWeb(
    ours: Readonly<Record<string, unknown>>,
    web: Readonly<Record<string, unknown>>,
    scenario: Scenario,
): Record<string, unknown> {
    const widgets = getSampleItem(scenario.itemId)!.item.question.widgets;
    return Object.fromEntries(
        Object.entries(ours).map(([id, value]) => [
            id,
            widgets[id]?.type === "expression" && sameMath(value, web[id])
                ? web[id]
                : value,
        ]),
    );
}

/** The keys a learner presses to enter some TeX. */
function texToKeys(tex: string): string {
    return tex.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2");
}

/** A graph's movable points, in the order scenarios count them. */
function movablePoints(state: InteractiveGraphState): ReadonlyArray<Coord> {
    switch (state.type) {
        case "segment":
        case "linear-system":
            return state.coords.flat();
        case "linear":
        case "ray":
        case "polygon":
        case "point":
            return state.coords;
        case "circle":
            return [state.radiusPoint];
        default:
            throw new Error(`Moving ${state.type} points isn't supported`);
    }
}

/** Drags on a square graph with the mouse, in graph units. */
async function dragOnGraph(
    page: Page,
    widgetId: string,
    range: [number, number],
    from: Coord,
    to: Coord,
) {
    const box = await byTestId(page, `${widgetId}-graph`).boundingBox();
    if (box == null) {
        throw new Error("The graph isn't on the page");
    }
    const [min, max] = range;
    const toPage = ([x, y]: Coord) => [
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

async function play(
    page: Page,
    widget: PerseusWidget,
    widgetId: string,
    action: ScenarioWidgetAction,
    problemNum: number,
) {
    switch (action.type) {
        case "type-text":
            await byTestId(page, `numeric-input-${widgetId}`).fill(action.text);
            return;
        case "enter-math":
            await byTestId(page, `expression-${widgetId}`).tap();
            await page.keyboard.type(texToKeys(action.tex));
            return;
        case "toggle-choice": {
            if (widget.type !== "radio") {
                throw new Error(`toggle-choice on ${widget.type}`);
            }
            const position = getDisplayChoices(
                widget.options,
                problemNum,
            ).findIndex((c) => c.originalIndex === action.choiceIndex);
            await byTestId(
                page,
                `radio-${widgetId}-choice-${position}`,
            ).click();
            return;
        }
        case "select-option":
            await byTestId(page, `dropdown-${widgetId}`).click();
            // The placeholder, option 0, isn't in the list.
            await byTestId(
                page,
                `dropdown-${widgetId}-option-${action.optionIndex - 1}`,
            ).click();
            return;
        case "categorize":
            await byTestId(
                page,
                `${widgetId}-item-${action.itemIndex}-category-${action.categoryIndex}`,
            ).click();
            return;
        case "sort-cards":
            for (const [blank, tile] of action.order.entries()) {
                await byTestId(page, `${widgetId}-tile-${tile}`).click();
                await byTestId(
                    page,
                    `${widgetId}-blank-${blank}-target`,
                ).click();
            }
            return;
        case "move-number-line-point": {
            if (widget.type !== "number-line") {
                throw new Error(`move-number-line-point on ${widget.type}`);
            }
            const [min, max] = widget.options.range;
            const line = byTestId(page, `${widgetId}-line`);
            const width = await line.evaluate(
                (el) => el.getBoundingClientRect().width,
            );
            // A tap can't land past the line's ends; one there moves the
            // point to the end, as the web's clamping does.
            const value = Math.min(Math.max(action.to, min), max);
            const x = 30 + ((value - min) / (max - min)) * (width - 60);
            await line.click({position: {x, y: 40}});
            return;
        }
        case "set-relation": {
            const current = (await readUserInput(page))[widgetId];
            if (
                current == null ||
                typeof current !== "object" ||
                !("rel" in current) ||
                typeof current.rel !== "string"
            ) {
                throw new Error("set-relation on a widget without rel");
            }
            const from = current.rel;
            const greater = (rel: string) => rel === "gt" || rel === "ge";
            const strict = (rel: string) => rel === "gt" || rel === "lt";
            if (greater(from) !== greater(action.rel)) {
                await page
                    .getByRole("button", {name: "Switch direction"})
                    .click();
            }
            if (strict(from) !== strict(action.rel)) {
                await page
                    .getByRole("button", {
                        name: strict(from)
                            ? "Make circle filled"
                            : "Make circle open",
                    })
                    .click();
            }
            return;
        }
        case "select-marker-answers": {
            if (widget.type !== "label-image") {
                throw new Error(`select-marker-answers on ${widget.type}`);
            }
            if (action.answers.length !== 1) {
                throw new Error("Only single answers are supported");
            }
            const choice = widget.options.choices.indexOf(action.answers[0]);
            await byTestId(
                page,
                `label-image-${widgetId}-marker-${action.markerIndex}`,
            ).click();
            await byTestId(
                page,
                `label-image-${widgetId}-choice-${choice}`,
            ).click();
            // A single answer closes the sheet.
            await expect(
                byTestId(page, `label-image-${widgetId}-choice-${choice}`),
            ).toBeHidden();
            return;
        }
        case "move-point": {
            if (widget.type !== "interactive-graph") {
                throw new Error(`move-point on ${widget.type}`);
            }
            const {options} = widget;
            const current = (await readUserInput(page))[widgetId];
            const state = initializeGraphState({
                graph:
                    current != null &&
                    typeof current === "object" &&
                    "type" in current
                        ? // The demo's JSON is the store's input for this
                          // graph, so it has the graph's type.
                          // eslint-disable-next-line no-restricted-syntax
                          (current as typeof options.graph)
                        : options.graph,
                range: options.range,
                step: options.step,
                snapStep: options.snapStep ?? options.step,
            });
            await dragOnGraph(
                page,
                widgetId,
                options.range[0],
                movablePoints(state)[action.pointIndex],
                action.to,
            );
            return;
        }
    }
}

for (const scenario of scenarios) {
    const trace = traces[scenario.id];
    if (trace == null) {
        continue;
    }

    test(`${scenario.id} gives web Perseus's input after each step`, async ({
        page,
    }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        const problemNum = scenario.problemNum ?? 0;
        const item = getSampleItem(scenario.itemId)!.item;
        await page.goto(`/item/${scenario.itemId}?problemNum=${problemNum}`);
        await expect(byTestId(page, "item-screen")).toBeVisible();

        for (const [i, step] of scenario.steps.entries()) {
            await play(
                page,
                item.question.widgets[step.widgetId],
                step.widgetId,
                step.action,
                problemNum,
            );
            // The UI reports input when a gesture ends; wait for it.
            const web = trace.steps[i];
            await expect
                .poll(async () =>
                    likeWeb(await readUserInput(page), web, scenario),
                )
                .toEqual(web);
        }
        expect(errors).toEqual([]);
    });
}
