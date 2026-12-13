/**
 * Plays each Perseus Native behaviour scenario against web Perseus through
 * its UI and records the user input after every step, so the native
 * renderer's tests (which run React 19 and can't load this package) can
 * replay the same scenario against their item store and compare each step.
 * Set UPDATE_NATIVE_FIXTURES=1 to rewrite the fixture after the scenarios
 * or the samples change.
 */
import fs from "node:fs";
import path from "node:path";

import {
    emptyWidgetsFunctional,
    scorePerseusItem,
} from "@khanacademy/perseus-score";
import {act, fireEvent, screen, within} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";

import {scenarios} from "../../../../native/samples/src/scenarios";
import {renderQuestion} from "../__testutils__/render-question";
import {mockStrings} from "../strings";
import {sharedInitializeUserInput} from "../user-input-manager";
import {choiceTransform} from "../widgets/radio/util";

import type {
    Scenario,
    ScenarioWidgetAction,
} from "../../../../native/samples/src/types";
import type {
    PerseusItem,
    PerseusWidget,
    UserInputMap,
} from "@khanacademy/perseus-core";
import type {UserEvent} from "@testing-library/user-event";

const samplesDir = path.join(__dirname, "../../../../native/samples");
const fixturePath = path.join(samplesDir, "fixtures/web-scenario-traces.json");

/** What web Perseus reports while a scenario plays. */
type Trace = {
    /** The item's user input after each step. */
    steps: Array<UserInputMap>;
    emptyWidgets: Array<string>;
    score: unknown;
};

function loadItem(itemId: string): PerseusItem {
    return JSON.parse(
        fs.readFileSync(
            path.join(samplesDir, "items", `${itemId}.json`),
            "utf8",
        ),
    );
}

/**
 * The keys a learner presses to enter some TeX: a fraction is typed with
 * "/", as on a keyboard, and everything else as it's written.
 */
function texToKeys(tex: string): string {
    return tex.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2");
}

// The number line's drawable width on desktop and its padding, from
// number-line.tsx. jsdom has no layout, so Graphie's page offset is 0.
const NUMBER_LINE_WIDTH = 400;
const NUMBER_LINE_PADDING = 30;

/** A mouse event at page coordinates, which Graphie reads and jsdom lacks. */
function mouseEventAt(type: string, pageX: number, pageY: number) {
    const event = new MouseEvent(type, {bubbles: true, cancelable: true});
    Object.defineProperties(event, {
        pageX: {value: pageX},
        pageY: {value: pageY},
    });
    return event;
}

async function play(
    userEvent: UserEvent,
    widget: PerseusWidget,
    container: HTMLElement,
    userInput: UserInputMap,
    widgetId: string,
    action: ScenarioWidgetAction,
    problemNum: number,
): Promise<void> {
    switch (action.type) {
        case "type-text": {
            const input = screen.getByRole("textbox");
            await userEvent.clear(input);
            if (action.text !== "") {
                await userEvent.type(input, action.text);
            }
            return;
        }
        case "enter-math":
            await userEvent.type(
                screen.getByRole("textbox"),
                texToKeys(action.tex),
            );
            return;
        case "toggle-choice": {
            if (widget.type !== "radio") {
                throw new Error(`toggle-choice on ${widget.type}`);
            }
            // Choices are named by their place in the content; find where
            // the shuffle put this one. Web and native share this order.
            const shown = choiceTransform(
                widget.options.choices,
                widget.options.randomize,
                mockStrings,
                problemNum,
            ).findIndex((c) => c.originalIndex === action.choiceIndex);
            const letter = String.fromCharCode("A".charCodeAt(0) + shown);
            await userEvent.click(
                // The name goes on with the choice's content.
                screen.getByRole("button", {
                    name: new RegExp(`^\\(Choice ${letter}\\)`),
                }),
            );
            return;
        }
        case "select-option":
            await userEvent.click(screen.getByRole("combobox"));
            // The placeholder is listed first, as option 0.
            await userEvent.click(
                screen.getAllByRole("option")[action.optionIndex],
            );
            return;
        case "categorize": {
            if (widget.type !== "categorizer") {
                throw new Error(`categorize on ${widget.type}`);
            }
            if (widget.options.randomizeItems) {
                throw new Error("Shuffled categorizer items aren't supported");
            }
            const category = widget.options.categories[action.categoryIndex];
            await userEvent.click(
                screen.getAllByRole("button", {name: category})[
                    action.itemIndex
                ],
            );
            return;
        }
        case "sort-cards": {
            const start = userInput[widgetId];
            if (
                start == null ||
                !("options" in start) ||
                !Array.isArray(start.options)
            ) {
                throw new Error(`sort-cards on ${widget.type}`);
            }
            const cards: ReadonlyArray<string> = start.options;
            for (const [blank, card] of action.order.entries()) {
                const bank = screen.getByRole("list", {name: "Choices"});
                await userEvent.click(
                    within(bank).getAllByRole("button", {
                        name: cards[card],
                    })[0],
                );
                await userEvent.click(
                    screen.getByRole("menuitem", {
                        name: `Move to Blank ${blank + 1}`,
                    }),
                );
            }
            return;
        }
        case "move-number-line-point": {
            if (widget.type !== "number-line") {
                throw new Error(`move-number-line-point on ${widget.type}`);
            }
            const [min, max] = widget.options.range;
            const x =
                NUMBER_LINE_PADDING +
                ((action.to - min) / (max - min)) * NUMBER_LINE_WIDTH;
            // Graphie's mouse layer is a transparent rect with no role.
            // eslint-disable-next-line testing-library/no-node-access
            const target = container.querySelector("svg rect");
            if (target == null) {
                throw new Error("Couldn't find the number line's click target");
            }
            fireEvent(target, mouseEventAt("mousedown", x, 40));
            fireEvent(document, mouseEventAt("mouseup", x, 40));
            return;
        }
        case "set-relation": {
            const current = userInput[widgetId];
            if (
                current == null ||
                !("rel" in current) ||
                typeof current.rel !== "string"
            ) {
                throw new Error("set-relation on a widget without rel");
            }
            const from: string = current.rel;
            const greater = (rel: string) => rel === "gt" || rel === "ge";
            const strict = (rel: string) => rel === "gt" || rel === "lt";
            if (from === "eq" || action.rel === "eq") {
                throw new Error("The number line's buttons can't set eq");
            }
            if (greater(from) !== greater(action.rel)) {
                await userEvent.click(
                    screen.getByRole("button", {name: "Switch direction"}),
                );
            }
            if (strict(from) !== strict(action.rel)) {
                await userEvent.click(
                    screen.getByRole("button", {
                        name: strict(from)
                            ? "Make circle filled"
                            : "Make circle open",
                    }),
                );
            }
            return;
        }
        case "select-marker-answers": {
            if (widget.type !== "label-image") {
                throw new Error(`select-marker-answers on ${widget.type}`);
            }
            const marker = widget.options.markers[action.markerIndex];
            await userEvent.click(
                screen.getByRole("combobox", {name: marker.label}),
            );
            for (const answer of action.answers) {
                await userEvent.click(
                    screen.getByRole("option", {name: answer}),
                );
            }
            if (screen.queryByRole("listbox") != null) {
                await userEvent.keyboard("{Escape}");
            }
            return;
        }
        case "move-point":
            throw new Error("Interactive graph scenarios aren't recorded yet");
    }
}

async function record(scenario: Scenario): Promise<Trace> {
    const item = loadItem(scenario.itemId);
    const {question} = item;
    const problemNum = scenario.problemNum ?? 0;
    const userEvent = userEventLib.setup({
        advanceTimers: rs.advanceTimersByTime,
    });
    const {renderer, container, unmount} = renderQuestion(question, {
        initialUserInput: sharedInitializeUserInput(
            question.widgets,
            problemNum,
        ),
        extraProps: {problemNum},
    });
    const steps: Array<UserInputMap> = [];
    for (const step of scenario.steps) {
        await play(
            userEvent,
            question.widgets[step.widgetId],
            container,
            renderer.getUserInputMap(),
            step.widgetId,
            step.action,
            problemNum,
        );
        // Let debounced inputs, such as the math input's, report.
        act(() => rs.runOnlyPendingTimers());
        steps.push(renderer.getUserInputMap());
    }
    const userInput = renderer.getUserInputMap();
    unmount();
    return {
        steps,
        emptyWidgets: [
            ...emptyWidgetsFunctional(
                question.widgets,
                Object.keys(question.widgets),
                userInput,
                "en",
            ),
        ],
        score: scorePerseusItem(question, userInput, "en"),
    };
}

describe("Perseus Native scenario traces", () => {
    beforeEach(() => {
        rs.useFakeTimers();
    });

    it("match what web Perseus reports for every scenario", async () => {
        // Arrange
        const recorded: Record<string, Trace> = {};
        for (const scenario of scenarios) {
            if (scenario.steps.some((s) => s.action.type === "move-point")) {
                continue;
            }
            recorded[scenario.id] = await record(scenario);
        }
        if (process.env.UPDATE_NATIVE_FIXTURES) {
            fs.writeFileSync(
                fixturePath,
                JSON.stringify(recorded, null, 4) + "\n",
            );
        }

        // Act
        const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

        // Assert
        expect(fixture).toEqual(JSON.parse(JSON.stringify(recorded)));
    });
});
