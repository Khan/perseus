import {getSampleItem, scenarios} from "@internal/perseus-native-samples";
import webTraces from "@internal/perseus-native-samples/fixtures/web-scenario-traces.json";
import * as KAS from "@khanacademy/kas";

import {registerAllWidgets} from "../widgets";

import {canRunScenario, runScenario} from "./run-scenario";

import type {PerseusItem} from "@khanacademy/perseus-core";

registerAllWidgets();

/**
 * What web Perseus reported for each scenario, recorded by
 * packages/perseus/src/__tests__/native-scenario-traces.test.tsx.
 */
type Trace = {
    steps: Array<Readonly<Record<string, unknown>>>;
    emptyWidgets: Array<string>;
    score: unknown;
};
const traces: Record<string, Trace> = webTraces;

/** As input is saved: a hole in an array (categorizer) is null there. */
function asSaved<T>(value: T): T {
    return JSON.parse(JSON.stringify(value));
}

/**
 * The input to compare with web Perseus's. Math answers are compared by
 * what they mean, as the plan allows: web Perseus's math input turns a
 * typed "5/8" into "\frac{5}{8}", which grades the same.
 */
function comparable(
    input: Readonly<Record<string, unknown>>,
    item: PerseusItem,
): Record<string, unknown> {
    return Object.fromEntries(
        Object.entries(asSaved(input)).map(([id, value]) => {
            if (
                item.question.widgets[id]?.type !== "expression" ||
                typeof value !== "string" ||
                value === ""
            ) {
                return [id, value];
            }
            const parsed = KAS.parse(value);
            return [id, parsed.parsed ? {math: parsed.expr.print()} : value];
        }),
    );
}

function sameMath(a: unknown, b: unknown): boolean {
    if (
        typeof a !== "object" ||
        typeof b !== "object" ||
        a == null ||
        b == null ||
        !("math" in a) ||
        !("math" in b)
    ) {
        return false;
    }
    const left = KAS.parse(String(a.math));
    const right = KAS.parse(String(b.math));
    return (
        left.parsed &&
        right.parsed &&
        KAS.compare(left.expr, right.expr, {form: true, simplify: false}).equal
    );
}

const runnable = scenarios.filter(
    (scenario) =>
        scenario.id in traces &&
        canRunScenario(scenario, getSampleItem(scenario.itemId)!.item),
);

describe("parity with web Perseus", () => {
    it("has a web trace for every runnable scenario", () => {
        // Arrange
        const ported = scenarios.filter((scenario) =>
            canRunScenario(scenario, getSampleItem(scenario.itemId)!.item),
        );

        // Act
        const missing = ported
            .filter((scenario) => !(scenario.id in traces))
            .map((scenario) => scenario.id);

        // Assert
        expect(missing).toEqual([]);
    });

    describe.each(runnable.map((s) => [s.id, s] as const))(
        "%s",
        (id, scenario) => {
            const item = getSampleItem(scenario.itemId)!.item;
            const trace = traces[id];

            it("reports the same input as web Perseus after each step", () => {
                // Arrange, Act
                const run = runScenario(scenario, item);

                // Assert
                expect(run.steps).toHaveLength(trace.steps.length);
                run.steps.forEach((step, i) => {
                    const ours = comparable(step, item);
                    // Equal math, written differently, counts as equal.
                    const web = Object.fromEntries(
                        Object.entries(comparable(trace.steps[i], item)).map(
                            ([key, value]) => [
                                key,
                                sameMath(ours[key], value) ? ours[key] : value,
                            ],
                        ),
                    );
                    expect(ours).toEqual(web);
                });
            });

            it("finds the same empty widgets and score as web Perseus", () => {
                // Arrange, Act
                const run = runScenario(scenario, item);

                // Assert
                expect(run.emptyWidgets).toEqual(trace.emptyWidgets);
                expect(asSaved(run.score)).toEqual(trace.score);
            });
        },
    );
});
