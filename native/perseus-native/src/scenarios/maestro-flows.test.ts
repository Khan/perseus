import fs from "node:fs";
import path from "node:path";

import {getSampleItem, scenarios} from "@internal/perseus-native-samples";
import webTraces from "@internal/perseus-native-samples/fixtures/web-scenario-traces.json";
import webStartInput from "@internal/perseus-native-samples/fixtures/web-start-user-input.json";

import {getDisplayChoices} from "../widgets/radio/radio-input";

import type {
    Scenario,
    ScenarioWidgetAction,
} from "@internal/perseus-native-samples";
import type {PerseusWidget} from "@khanacademy/perseus-core";

/**
 * Keeps the Maestro flows in native/demo/maestro/flows up to date with the
 * scenarios. Each flow plays one scenario in the demo app, in Expo Go, and
 * checks the score web Perseus gave it. Rewrite them with
 * `UPDATE_NATIVE_FIXTURES=1 pnpm exec jest maestro-flows`.
 */

type Trace = {
    steps: Array<Readonly<Record<string, unknown>>>;
    score: unknown;
};
const traces: Record<string, Trace> = webTraces;
/** Web Perseus's start input, by item, then problemNum, then widget id. */
const startInputs: Record<
    string,
    Record<string, Record<string, unknown>>
> = webStartInput;

const flowsDir = path.join(__dirname, "../../../demo/maestro/flows");

/** The Expo dev server's address; flows read it from APP_URL. */
const APP_URL = "${APP_URL}";

/**
 * The width a phone gives the number line, roughly. A tap's place on the
 * line is a percentage of the line's width, so it's off by a pixel or two
 * on other phones, well within a step.
 */
const LINE_WIDTH = 340;
const LINE_PADDING = 30;

/** Why a scenario has no flow, or null if it has one. */
function unsupported(scenario: Scenario): string | null {
    if (traces[scenario.id] == null) {
        return "no web Perseus trace";
    }
    if (scenario.steps.some((step) => step.action.type === "move-point")) {
        // A swipe ends at a point on the screen, not in an element, and a
        // graph's place on the screen depends on the phone.
        return "drags a graph point";
    }
    return null;
}

/** Scrolls an element into view, since Maestro taps only what it sees. */
function reveal(id: string): string {
    return `- scrollUntilVisible:\n    element:\n      id: "${id}"\n`;
}

function tap(id: string, point?: string): string {
    return (
        reveal(id) +
        (point == null
            ? `- tapOn:\n    id: "${id}"\n`
            : `- tapOn:\n    id: "${id}"\n    point: "${point}"\n`)
    );
}

function rel(input: unknown): string {
    if (
        input != null &&
        typeof input === "object" &&
        "rel" in input &&
        typeof input.rel === "string"
    ) {
        return input.rel;
    }
    throw new Error("set-relation on a widget without rel");
}

function stepYaml(
    widget: PerseusWidget,
    widgetId: string,
    action: ScenarioWidgetAction,
    problemNum: number,
    before: unknown,
): string {
    switch (action.type) {
        case "type-text":
            return (
                tap(`numeric-input-${widgetId}`) +
                `- eraseText\n- inputText: "${action.text}"\n`
            );
        case "enter-math":
            return (
                tap(`expression-${widgetId}`) +
                `- inputText: "${action.tex.replace(
                    /\\frac\{([^{}]*)\}\{([^{}]*)\}/g,
                    "$1/$2",
                )}"\n`
            );
        case "toggle-choice": {
            if (widget.type !== "radio") {
                throw new Error(`toggle-choice on ${widget.type}`);
            }
            const position = getDisplayChoices(
                widget.options,
                problemNum,
            ).findIndex((c) => c.originalIndex === action.choiceIndex);
            return tap(`radio-${widgetId}-choice-${position}`);
        }
        case "select-option":
            // The placeholder, option 0, isn't in the list.
            return (
                tap(`dropdown-${widgetId}`) +
                tap(`dropdown-${widgetId}-option-${action.optionIndex - 1}`)
            );
        case "categorize":
            return tap(
                `${widgetId}-item-${action.itemIndex}-category-${action.categoryIndex}`,
            );
        case "sort-cards":
            return action.order
                .map(
                    (tile, blank) =>
                        tap(`${widgetId}-tile-${tile}`) +
                        tap(`${widgetId}-blank-${blank}-target`),
                )
                .join("");
        case "move-number-line-point": {
            if (widget.type !== "number-line") {
                throw new Error(`move-number-line-point on ${widget.type}`);
            }
            const [min, max] = widget.options.range;
            const value = Math.min(Math.max(action.to, min), max);
            const x =
                LINE_PADDING +
                ((value - min) / (max - min)) * (LINE_WIDTH - 2 * LINE_PADDING);
            const percent = Math.round((x / LINE_WIDTH) * 1000) / 10;
            return tap(`${widgetId}-line`, `${percent}%,50%`);
        }
        case "set-relation": {
            const from = rel(before);
            const greater = (r: string) => r === "gt" || r === "ge";
            const strict = (r: string) => r === "gt" || r === "lt";
            let yaml = "";
            if (greater(from) !== greater(action.rel)) {
                yaml += `- tapOn: "Switch direction"\n`;
            }
            if (strict(from) !== strict(action.rel)) {
                yaml += `- tapOn: "${
                    strict(from) ? "Make circle filled" : "Make circle open"
                }"\n`;
            }
            return yaml;
        }
        case "select-marker-answers": {
            if (widget.type !== "label-image") {
                throw new Error(`select-marker-answers on ${widget.type}`);
            }
            if (action.answers.length !== 1) {
                throw new Error("Only single answers are supported");
            }
            const choice = widget.options.choices.indexOf(action.answers[0]);
            return (
                tap(`label-image-${widgetId}-marker-${action.markerIndex}`) +
                tap(`label-image-${widgetId}-choice-${choice}`)
            );
        }
        case "move-point":
            throw new Error("Graph drags have no flow");
    }
}

function scoreText(score: unknown): string {
    if (
        score != null &&
        typeof score === "object" &&
        "earned" in score &&
        "total" in score
    ) {
        return `"earned": ${String(score.earned)},`;
    }
    return `"type": "invalid"`;
}

function flowFor(scenario: Scenario): string {
    const item = getSampleItem(scenario.itemId)!.item;
    const trace = traces[scenario.id];
    const problemNum = scenario.problemNum ?? 0;
    let yaml =
        `# ${scenario.description}\n` +
        `# Generated from the scenario ${scenario.id} by\n` +
        `# perseus-native/src/scenarios/maestro-flows.test.ts.\n` +
        `appId: host.exp.Exponent\n---\n` +
        `- openLink: "${APP_URL}/--/item/${scenario.itemId}?problemNum=${problemNum}"\n` +
        `- extendedWaitUntil:\n    visible:\n      id: "item-screen"\n    timeout: 30000\n`;
    for (const [i, step] of scenario.steps.entries()) {
        const before =
            i === 0
                ? startInputs[scenario.itemId]?.[problemNum]?.[step.widgetId]
                : trace.steps[i - 1][step.widgetId];
        yaml += stepYaml(
            item.question.widgets[step.widgetId],
            step.widgetId,
            step.action,
            problemNum,
            before,
        );
    }
    yaml +=
        tap("check") +
        reveal("score") +
        `- assertVisible:\n    text: '(?s).*${scoreText(trace.score)}.*'\n`;
    return yaml;
}

describe("Maestro flows", () => {
    const expected = new Map<string, string>();
    const skipped: Array<string> = [];
    for (const scenario of scenarios) {
        const why = unsupported(scenario);
        if (why != null) {
            skipped.push(`- ${scenario.id}: ${why}`);
            continue;
        }
        expected.set(
            `${scenario.id.replace(/\//g, "-")}.yaml`,
            flowFor(scenario),
        );
    }
    expected.set(
        "SKIPPED.md",
        "# Scenarios with no Maestro flow\n\n" + skipped.join("\n") + "\n",
    );

    if (process.env.UPDATE_NATIVE_FIXTURES) {
        fs.rmSync(flowsDir, {recursive: true, force: true});
        fs.mkdirSync(flowsDir, {recursive: true});
        for (const [name, text] of expected) {
            fs.writeFileSync(path.join(flowsDir, name), text);
        }
    }

    it.each([...expected.keys()])("%s is up to date", (name) => {
        // Arrange, Act
        const actual = fs.readFileSync(path.join(flowsDir, name), "utf8");

        // Assert
        expect(actual).toBe(expected.get(name));
    });

    it("has no stale flows", () => {
        // Arrange, Act
        const names = fs.readdirSync(flowsDir).sort();

        // Assert
        expect(names).toEqual([...expected.keys()].sort());
    });
});
