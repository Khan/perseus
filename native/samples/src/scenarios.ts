import type {Scenario} from "./types";

/**
 * The behaviour scenarios. Each widget adds its own as it's built (step 3 of
 * the plan); these first ones fix the format and are checked against
 * perseus-score in scenarios.test.ts.
 */
export const scenarios: ReadonlyArray<Scenario> = [
    {
        id: "numeric-input/basic/correct",
        description: "Typing the right number scores full points",
        itemId: "numeric-input/basic",
        steps: [
            {
                widgetId: "numeric-input 1",
                action: {type: "type-text", text: "1252"},
                expectedUserInput: {currentValue: "1252"},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "numeric-input/basic/wrong",
        description: "Typing a wrong number scores no points",
        itemId: "numeric-input/basic",
        steps: [
            {
                widgetId: "numeric-input 1",
                action: {type: "type-text", text: "1250"},
                expectedUserInput: {currentValue: "1250"},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "numeric-input/basic/empty",
        description: "An empty answer is invalid",
        itemId: "numeric-input/basic",
        steps: [],
        // Numeric input reports an empty answer through its score, not
        // through emptyWidgetsFunctional.
        expectedEmptyWidgets: [],
        expectedScore: {type: "invalid"},
    },
    {
        id: "numeric-input/improper-fraction/fraction",
        description: "An improper fraction scores when that form is asked for",
        itemId: "numeric-input/improper-fraction",
        steps: [
            {
                widgetId: "numeric-input 1",
                action: {type: "type-text", text: "7/2"},
                expectedUserInput: {currentValue: "7/2"},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "numeric-input/improper-fraction/decimal",
        description:
            "A decimal scores too, since the answer isn't strict about " +
            "its form",
        itemId: "numeric-input/improper-fraction",
        steps: [
            {
                widgetId: "numeric-input 1",
                action: {type: "type-text", text: "3.5"},
                expectedUserInput: {currentValue: "3.5"},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "numeric-input/mixed-number/mixed",
        description: "A mixed number scores when that form is asked for",
        itemId: "numeric-input/mixed-number",
        steps: [
            {
                widgetId: "numeric-input 1",
                action: {type: "type-text", text: "2 1/5"},
                expectedUserInput: {currentValue: "2 1/5"},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "expression/fraction/equivalent",
        description: "An equivalent fraction in TeX scores full points",
        itemId: "expression/fraction",
        steps: [
            {
                widgetId: "expression 1",
                action: {type: "enter-math", tex: "\\frac{10}{16}"},
                expectedUserInput: "\\frac{10}{16}",
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "expression/fraction/slash",
        description: "5/8 with a slash scores the same as a fraction",
        itemId: "expression/fraction",
        steps: [
            {
                widgetId: "expression 1",
                action: {type: "enter-math", tex: "5/8"},
                expectedUserInput: "5/8",
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "expression/fraction/wrong",
        description: "A wrong fraction scores no points",
        itemId: "expression/fraction",
        steps: [
            {
                widgetId: "expression 1",
                action: {type: "enter-math", tex: "\\frac{1}{2}"},
                expectedUserInput: "\\frac{1}{2}",
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "expression/fraction/empty",
        description: "Checking with nothing entered is invalid",
        itemId: "expression/fraction",
        steps: [],
        expectedEmptyWidgets: ["expression 1"],
        expectedScore: {type: "invalid"},
    },
    {
        id: "categorizer/basic/correct",
        description: "Putting every item in its category scores full points",
        itemId: "categorizer/basic",
        steps: [
            {
                widgetId: "categorizer 1",
                action: {type: "categorize", itemIndex: 1, categoryIndex: 3},
                expectedUserInput: {values: [null, 3]},
            },
            {
                widgetId: "categorizer 1",
                action: {type: "categorize", itemIndex: 0, categoryIndex: 1},
                expectedUserInput: {values: [1, 3]},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "categorizer/basic/one-left",
        description:
            "Checking with an item left out is invalid, though the " +
            "widget doesn't count as empty",
        itemId: "categorizer/basic",
        steps: [
            {
                widgetId: "categorizer 1",
                action: {type: "categorize", itemIndex: 0, categoryIndex: 2},
                expectedUserInput: {values: [2]},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "invalid"},
    },
    {
        id: "number-line/basic/correct",
        description: "Moving the point onto the answer scores full points",
        itemId: "number-line/basic",
        steps: [
            {
                widgetId: "number-line 1",
                action: {type: "move-number-line-point", to: -2.5},
                expectedUserInput: {
                    numDivisions: 8,
                    numLinePosition: -2.5,
                    rel: "eq",
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "number-line/basic/snapped",
        description: "The point snaps to the nearest half step",
        itemId: "number-line/basic",
        steps: [
            {
                widgetId: "number-line 1",
                action: {type: "move-number-line-point", to: -2.3},
                expectedUserInput: {
                    numDivisions: 8,
                    numLinePosition: -2.5,
                    rel: "eq",
                },
            },
            {
                widgetId: "number-line 1",
                action: {type: "move-number-line-point", to: 9},
                expectedUserInput: {
                    numDivisions: 8,
                    numLinePosition: 4,
                    rel: "eq",
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "number-line/inequality/correct",
        description: "The right point and direction score full points",
        itemId: "number-line/inequality",
        steps: [
            {
                widgetId: "number-line 1",
                action: {type: "move-number-line-point", to: -1},
                expectedUserInput: {
                    numDivisions: 10,
                    numLinePosition: -1,
                    rel: "ge",
                },
            },
            {
                widgetId: "number-line 1",
                action: {type: "set-relation", rel: "le"},
                expectedUserInput: {
                    numDivisions: 10,
                    numLinePosition: -1,
                    rel: "le",
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "number-line/inequality/wrong-direction",
        description: "The right point but the wrong direction scores nothing",
        itemId: "number-line/inequality",
        steps: [
            {
                widgetId: "number-line 1",
                action: {type: "move-number-line-point", to: -1},
                expectedUserInput: {
                    numDivisions: 10,
                    numLinePosition: -1,
                    rel: "ge",
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "sorter/basic/correct",
        description: "Filling the blanks in the right order scores full points",
        itemId: "sorter/basic",
        steps: [
            {
                widgetId: "sorter 1",
                action: {type: "sort-cards", order: [1, 3, 2, 4, 0]},
                expectedUserInput: {
                    options: ["First", "Second", "Third", "Fourth", "Fifth"],
                    changed: true,
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "sorter/basic/wrong",
        description: "Filling the blanks in the wrong order scores nothing",
        itemId: "sorter/basic",
        steps: [
            {
                widgetId: "sorter 1",
                action: {type: "sort-cards", order: [0, 1, 2, 3, 4]},
                expectedUserInput: {
                    options: ["Fifth", "First", "Third", "Second", "Fourth"],
                    changed: true,
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "sorter/basic/untouched",
        description: "Checking before filling the blanks is invalid",
        itemId: "sorter/basic",
        steps: [],
        expectedEmptyWidgets: ["sorter 1"],
        expectedScore: {type: "invalid"},
    },
    {
        id: "dropdown/basic/correct",
        description: "Picking the correct option scores full points",
        itemId: "dropdown/basic",
        steps: [
            {
                widgetId: "dropdown 1",
                action: {type: "select-option", optionIndex: 2},
                expectedUserInput: {value: 2},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "dropdown/with-math/wrong",
        description: "Picking a wrong option scores no points",
        itemId: "dropdown/with-math",
        steps: [
            {
                widgetId: "dropdown 1",
                action: {type: "select-option", optionIndex: 2},
                expectedUserInput: {value: 2},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "dropdown/basic/empty",
        description: "Checking with no option picked is invalid",
        itemId: "dropdown/basic",
        steps: [],
        expectedEmptyWidgets: ["dropdown 1"],
        expectedScore: {type: "invalid"},
    },
    {
        id: "radio/single-select/change-answer",
        description: "Changing a single-select answer keeps only the last",
        itemId: "radio/single-select",
        steps: [
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 1},
                expectedUserInput: {
                    selectedChoiceIds: ["radio-choice-1"],
                },
            },
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 2},
                expectedUserInput: {
                    selectedChoiceIds: ["radio-choice-2"],
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "radio/single-select/deselect",
        description: "Tapping the selected choice again deselects it",
        itemId: "radio/single-select",
        steps: [
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 2},
                expectedUserInput: {selectedChoiceIds: ["radio-choice-2"]},
            },
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 2},
                expectedUserInput: {selectedChoiceIds: []},
            },
        ],
        expectedEmptyWidgets: ["radio 1"],
        expectedScore: {type: "invalid"},
    },
    {
        id: "radio/multiple-select/none-of-the-above",
        description: "Selecting only None of the above, the answer, scores",
        itemId: "radio/multiple-select",
        steps: [
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 3},
                expectedUserInput: {selectedChoiceIds: ["radio-choice-3"]},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "radio/multiple-select/keeps-both",
        description: "A multiple-select radio keeps every selected choice",
        itemId: "radio/multiple-select",
        steps: [
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 0},
                expectedUserInput: {selectedChoiceIds: ["radio-choice-0"]},
            },
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 1},
                expectedUserInput: {
                    selectedChoiceIds: ["radio-choice-0", "radio-choice-1"],
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "radio/shuffled/correct",
        description:
            "Choices are named by their place in the options, so a " +
            "shuffle doesn't change which one a step selects",
        itemId: "radio/shuffled",
        problemNum: 3,
        steps: [
            {
                widgetId: "radio 1",
                action: {type: "toggle-choice", choiceIndex: 2},
                expectedUserInput: {selectedChoiceIds: ["radio-choice-2"]},
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "label-image/text/all-correct",
        description: "Labelling every dot correctly scores full points",
        itemId: "label-image/text",
        steps: [
            {
                widgetId: "label-image 1",
                action: {
                    type: "select-marker-answers",
                    markerIndex: 0,
                    answers: ["SUVs"],
                },
                expectedUserInput: {
                    markers: [
                        {
                            label: "The fourth unlabeled bar line.",
                            selected: ["SUVs"],
                        },
                        {label: "The third unlabeled bar line."},
                        {label: "The second unlabeled bar line."},
                        {label: "The first unlabeled bar line."},
                    ],
                },
            },
            {
                widgetId: "label-image 1",
                action: {
                    type: "select-marker-answers",
                    markerIndex: 1,
                    answers: ["Trucks"],
                },
                expectedUserInput: {
                    markers: [
                        {
                            label: "The fourth unlabeled bar line.",
                            selected: ["SUVs"],
                        },
                        {
                            label: "The third unlabeled bar line.",
                            selected: ["Trucks"],
                        },
                        {label: "The second unlabeled bar line."},
                        {label: "The first unlabeled bar line."},
                    ],
                },
            },
            {
                widgetId: "label-image 1",
                action: {
                    type: "select-marker-answers",
                    markerIndex: 2,
                    answers: ["Cars"],
                },
                expectedUserInput: {
                    markers: [
                        {
                            label: "The fourth unlabeled bar line.",
                            selected: ["SUVs"],
                        },
                        {
                            label: "The third unlabeled bar line.",
                            selected: ["Trucks"],
                        },
                        {
                            label: "The second unlabeled bar line.",
                            selected: ["Cars"],
                        },
                        {label: "The first unlabeled bar line."},
                    ],
                },
            },
            {
                widgetId: "label-image 1",
                action: {
                    type: "select-marker-answers",
                    markerIndex: 3,
                    answers: ["Vans"],
                },
                expectedUserInput: {
                    markers: [
                        {
                            label: "The fourth unlabeled bar line.",
                            selected: ["SUVs"],
                        },
                        {
                            label: "The third unlabeled bar line.",
                            selected: ["Trucks"],
                        },
                        {
                            label: "The second unlabeled bar line.",
                            selected: ["Cars"],
                        },
                        {
                            label: "The first unlabeled bar line.",
                            selected: ["Vans"],
                        },
                    ],
                },
            },
        ],
        expectedEmptyWidgets: [],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "label-image/text/partly-labelled",
        description: "Leaving dots unlabelled leaves the widget empty",
        itemId: "label-image/text",
        steps: [
            {
                widgetId: "label-image 1",
                action: {
                    type: "select-marker-answers",
                    markerIndex: 0,
                    answers: ["Trucks"],
                },
                expectedUserInput: {
                    markers: [
                        {
                            label: "The fourth unlabeled bar line.",
                            selected: ["Trucks"],
                        },
                        {label: "The third unlabeled bar line."},
                        {label: "The second unlabeled bar line."},
                        {label: "The first unlabeled bar line."},
                    ],
                },
            },
        ],
        expectedEmptyWidgets: ["label-image 1"],
        expectedScore: {type: "invalid"},
    },
    {
        id: "interactive-graph/segment/correct",
        description: "Moving both endpoints onto the answer scores full points",
        itemId: "interactive-graph/segment",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 0, to: [-7, 7]},
            },
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 1, to: [2, 5]},
            },
        ],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "interactive-graph/segment/one-end",
        description: "Moving one endpoint leaves the segment wrong",
        itemId: "interactive-graph/segment",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 1, to: [2, 5]},
            },
        ],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
    {
        id: "interactive-graph/linear/correct",
        description: "Moving both points onto the line scores full points",
        itemId: "interactive-graph/linear",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 0, to: [-1, 1]},
            },
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 1, to: [0, -2]},
            },
        ],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "interactive-graph/ray/correct",
        description:
            "Moving the endpoint and the through point scores full points",
        itemId: "interactive-graph/ray",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 1, to: [-5, -5]},
            },
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 0, to: [5, 3]},
            },
        ],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "interactive-graph/polygon/correct",
        description: "A triangle congruent to the answer scores full points",
        itemId: "interactive-graph/polygon",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 1, to: [3.5, 5]},
            },
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 2, to: [-0.5, 2]},
            },
        ],
        expectedScore: {type: "points", earned: 1, total: 1},
    },
    {
        id: "interactive-graph/circle/radius",
        description: "Dragging the radius point changes only the radius",
        itemId: "interactive-graph/circle",
        steps: [
            {
                widgetId: "interactive-graph 1",
                action: {type: "move-point", pointIndex: 0, to: [3, 0]},
            },
        ],
        expectedScore: {type: "points", earned: 0, total: 1},
    },
];
