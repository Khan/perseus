import {getSampleItem, scenarios} from "@internal/perseus-native-samples";

import {registerAllWidgets} from "../widgets";

import {canRunScenario, runScenario} from "./run-scenario";

registerAllWidgets();

const runnable = scenarios.filter((scenario) =>
    canRunScenario(scenario, getSampleItem(scenario.itemId)!.item),
);

describe("scenarios", () => {
    it("has scenarios for the ported widgets", () => {
        // Arrange, Act, Assert
        expect(runnable.length).toBeGreaterThan(0);
    });

    describe.each(runnable.map((s) => [s.id, s] as const))(
        "%s",
        (_, scenario) => {
            const item = getSampleItem(scenario.itemId)!.item;

            it("gives the expected input after each step", () => {
                // Arrange, Act
                const run = runScenario(scenario, item);

                // Assert
                scenario.steps.forEach((step, i) => {
                    if (step.expectedUserInput !== undefined) {
                        // Compared as JSON, as input is saved: a hole in
                        // an array (categorizer) is null there.
                        expect(
                            JSON.parse(
                                JSON.stringify(run.steps[i][step.widgetId]),
                            ),
                        ).toEqual(step.expectedUserInput);
                    }
                });
            });

            it("gives the expected empty widgets and score", () => {
                // Arrange, Act
                const run = runScenario(scenario, item);

                // Assert
                if (scenario.expectedEmptyWidgets) {
                    expect(run.emptyWidgets).toEqual(
                        scenario.expectedEmptyWidgets,
                    );
                }
                expect(run.score).toMatchObject(scenario.expectedScore);
            });
        },
    );
});
