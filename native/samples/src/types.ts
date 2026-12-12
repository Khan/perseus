import type {
    PerseusItem,
    UserInput,
    UserInputMap,
    PerseusScore,
} from "@khanacademy/perseus-core";

/** A sample item, as the demo app lists it. */
export type SampleItem = {
    /** `<group>/<name>`, also the demo app's route for the item. */
    id: string;
    /** The widget the item is a sample of, or "stress" for stress items. */
    group: string;
    title: string;
    item: PerseusItem;
};

/**
 * What a learner does to one widget, in terms of the widget rather than of
 * any one UI. Each target turns it into its own input: a dispatch to the
 * item store, a Testing Library event, a Playwright gesture or a Maestro
 * step.
 *
 * Choices, options and cards are counted in the order the content lists
 * them, not the order they're shown in, so that a scenario means the same
 * thing whatever the shuffle.
 */
export type ScenarioWidgetAction =
    /** Replace the text in a text input, such as numeric input. */
    | {type: "type-text"; text: string}
    /** Replace the math in a math input, given as TeX. */
    | {type: "enter-math"; tex: string}
    /** Select (or deselect, if it's selected) a radio choice. */
    | {type: "toggle-choice"; choiceIndex: number}
    /** Pick a dropdown option; 0 is the placeholder. */
    | {type: "select-option"; optionIndex: number}
    /** Move an interactive graph's point to a coordinate. */
    | {type: "move-point"; pointIndex: number; to: [number, number]}
    /** Move a number line's point. */
    | {type: "move-number-line-point"; to: number}
    /** Change a number line's inequality. */
    | {type: "set-relation"; rel: "lt" | "gt" | "le" | "ge" | "eq"}
    /**
     * Fill a sorter's blanks: the card at `order[i]` in the start order
     * goes into blank i.
     */
    | {type: "sort-cards"; order: number[]}
    /** Put a categorizer item in a category. */
    | {type: "categorize"; itemIndex: number; categoryIndex: number}
    /** Select answers for a label image marker. */
    | {type: "select-marker-answers"; markerIndex: number; answers: string[]};

/** One step of a scenario: an action, and what to expect after it. */
export type ScenarioStep = {
    widgetId: string;
    action: ScenarioWidgetAction;
    /**
     * The widget's user input after the action, compared exactly. Left out
     * when the parity trace from web Perseus is the reference instead.
     */
    expectedUserInput?: UserInput;
};

/**
 * A behaviour scenario: a sample item, the actions a learner takes, and the
 * user input and score they should lead to. The same scenario runs against
 * web Perseus and the React Native renderer, and their results must match.
 */
export type Scenario = {
    /** Unique, e.g. "numeric-input/basic/correct". */
    id: string;
    description: string;
    /** A sample item's id. */
    itemId: string;
    /** The seed for widgets that shuffle. Defaults to 0. */
    problemNum?: number;
    steps: ReadonlyArray<ScenarioStep>;
    /** Widget ids that should be empty at the end, if any. */
    expectedEmptyWidgets?: ReadonlyArray<string>;
    /** The score at the end, from perseus-score. */
    expectedScore: Pick<PerseusScore, "type"> &
        ({type: "points"; earned: number; total: number} | {type: "invalid"});
};

/** All the user input at the end of a scenario. */
export type ScenarioResult = {
    userInput: UserInputMap;
};
