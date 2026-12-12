import {getEmptyWidgets, scoreItem, createItemStore} from "../store/item-store";
import {getWidget} from "../widgets/registry";

import type {Scenario} from "@internal/perseus-native-samples";
import type {
    PerseusItem,
    PerseusScore,
    UserInputMap,
} from "@khanacademy/perseus-core";

export type ScenarioRun = {
    /** The item's input after each step. */
    readonly steps: ReadonlyArray<UserInputMap>;
    readonly userInput: UserInputMap;
    readonly emptyWidgets: ReadonlyArray<string>;
    readonly score: PerseusScore;
};

/**
 * Whether every widget a scenario acts on is ported, so it can run.
 */
export function canRunScenario(scenario: Scenario, item: PerseusItem): boolean {
    return scenario.steps.every((step) => {
        const type = item.question.widgets[step.widgetId]?.type;
        return type != null && getWidget(type)?.applyAction != null;
    });
}

/**
 * Plays a scenario against an item's store, without rendering: each action
 * goes through its widget's `applyAction`, the same change the widget's UI
 * makes. Returns the input after each step, then the emptiness and score
 * from perseus-score.
 */
export function runScenario(
    scenario: Scenario,
    item: PerseusItem,
): ScenarioRun {
    const store = createItemStore(item, {problemNum: scenario.problemNum ?? 0});
    const steps: Array<UserInputMap> = [];
    for (const step of scenario.steps) {
        const widget = item.question.widgets[step.widgetId];
        const applyAction =
            widget == null ? undefined : getWidget(widget.type)?.applyAction;
        if (widget == null || applyAction == null) {
            throw new Error(
                `Scenario ${scenario.id}: ${step.widgetId} isn't ported`,
            );
        }
        store
            .getState()
            .updateWidgetInput([step.widgetId], (input) =>
                applyAction(input, step.action, widget.options),
            );
        steps.push(store.getState().userInput);
    }
    return {
        steps,
        userInput: store.getState().userInput,
        emptyWidgets: getEmptyWidgets(store),
        score: scoreItem(store),
    };
}
