import {initializeUserInput} from "@khanacademy/perseus-core";
import {
    emptyWidgetsFunctional,
    scorePerseusItem,
} from "@khanacademy/perseus-score";

import {getSampleItem} from "./lookup";
import {sampleItems} from "./sample-items";
import {scenarios} from "./scenarios";

describe("sample items", () => {
    it("have unique ids", () => {
        // Arrange
        const ids = sampleItems.map((s) => s.id);

        // Act
        const unique = new Set(ids);

        // Assert
        expect(unique.size).toBe(ids.length);
    });
});

// These check that each scenario agrees with itself: the user input it
// expects after its last steps scores as it expects. The renderers are
// checked against the scenarios in their own tests.
describe.each(scenarios.map((s) => [s.id, s] as const))(
    "scenario %s",
    (_, scenario) => {
        it("names a sample item", () => {
            // Arrange, Act
            const sample = getSampleItem(scenario.itemId);

            // Assert
            expect(sample).toBeDefined();
        });

        it("expects the score its expected user input gets", () => {
            // Arrange
            const question = getSampleItem(scenario.itemId)!.item.question;
            const userInput = initializeUserInput(
                question.widgets,
                scenario.problemNum ?? 0,
            );
            for (const step of scenario.steps) {
                if (step.expectedUserInput !== undefined) {
                    userInput[step.widgetId] = step.expectedUserInput;
                }
            }

            // Act
            const score = scorePerseusItem(question, userInput, "en");
            const empty = emptyWidgetsFunctional(
                question.widgets,
                Object.keys(question.widgets),
                userInput,
                "en",
            );

            // Assert
            expect(score).toMatchObject(scenario.expectedScore);
            expect(empty).toEqual(scenario.expectedEmptyWidgets ?? []);
        });
    },
);
