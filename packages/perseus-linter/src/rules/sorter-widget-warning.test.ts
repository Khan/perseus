import {
    generateSorterLegend,
    SORTER_MAX_CARDS,
    SORTER_TIMELINE_MAX_CARDS,
    SORTER_TIMELINE_MIN_CARDS,
} from "@khanacademy/perseus-core";

import {expectIssue, expectPass} from "../__tests__/linter.testutils";

import sorterWidgetWarningRule, {
    SorterLegendLabels,
    SorterLegendMissing,
    SorterLegendDescription,
    sorterMaxIdealCards,
    sorterMaxHorizontalCards,
    sorterMaxLegendLabelLength,
} from "./sorter-widget-warning";

import type {SorterLegend} from "@khanacademy/perseus-core";

describe("sorter-widget-warning", () => {
    it("warns for a sorter widget with over max cards in vertical layout", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: Array.from(
                                {length: SORTER_MAX_CARDS + 1},
                                (_, i) => i,
                            ),
                            layout: "vertical",
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cannot have more than 10 cards.",
                    "sorter 1: Having more than 5 cards in Sorter is discouraged.",
                ],
            },
        );
    });

    it("warns for a sorter widget with over max cards in horizontal layout", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: Array.from(
                                {length: SORTER_MAX_CARDS + 1},
                                (_, i) => i,
                            ),
                            layout: "horizontal",
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cannot have more than 10 cards.",
                    "sorter 1: Sorter cannot have more than 5 cards in horizontal layout.",
                    "sorter 1: Having more than 5 cards in Sorter is discouraged.",
                ],
            },
        );
    });

    it("warns for a sorter widget with too many cards in horizontal layout", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: Array.from(
                                {length: sorterMaxHorizontalCards + 1},
                                (_, i) => i,
                            ),
                            layout: "horizontal",
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cannot have more than 5 cards in horizontal layout.",
                    "sorter 1: Having more than 5 cards in Sorter is discouraged.",
                ],
            },
        );
    });

    it("warns for a sorter widget with more than ideal number of cards in horizontal layout", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: Array.from(
                                {length: sorterMaxIdealCards + 1},
                                (_, i) => i,
                            ),
                            layout: "horizontal",
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cannot have more than 5 cards in horizontal layout.",
                    "sorter 1: Having more than 5 cards in Sorter is discouraged.",
                ],
            },
        );
    });

    it("warns for a sorter widget with more than ideal number of cards in vertical layout", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: Array.from(
                                {length: sorterMaxIdealCards + 1},
                                (_, i) => i,
                            ),
                            layout: "vertical",
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Having more than 5 cards in Sorter is discouraged.",
                ],
            },
        );
    });

    it("warns for a timeline with fewer than the minimum cards", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            timelineSorter(SORTER_TIMELINE_MIN_CARDS - 1),
            {
                messages: ["sorter 1: Timeline Sorter needs at least 3 cards."],
            },
        );
    });

    it("warns for a timeline with more than the maximum cards", () => {
        expectIssue(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            timelineSorter(SORTER_TIMELINE_MAX_CARDS + 1),
            {
                messages: [
                    "sorter 1: Timeline Sorter cannot have more than 7 cards.",
                ],
            },
        );
    });

    it("passes for a timeline with the minimum cards", () => {
        expectPass(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            timelineSorter(SORTER_TIMELINE_MIN_CARDS),
        );
    });

    it("passes for a timeline with the maximum cards", () => {
        expectPass(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            timelineSorter(SORTER_TIMELINE_MAX_CARDS),
        );
    });

    it("passes for a horizontal timeline with 6 cards", () => {
        expectPass(
            sorterWidgetWarningRule,
            "[[☃ sorter 1]]",
            timelineSorter(6),
        );
    });
});

function timelineSorter(cardCount: number) {
    return {
        widgets: {
            "sorter 1": {
                options: {
                    correct: Array.from({length: cardCount}, (_, i) => i),
                    layout: "horizontal",
                    variant: "timeline",
                },
            },
        },
    };
}

function sorterWithLegend(legend: SorterLegend | undefined) {
    return {
        widgets: {
            "sorter 1": {
                type: "sorter",
                options: {
                    correct: ["Cat", "Dog"],
                    layout: "horizontal",
                    legend,
                },
            },
        },
    };
}

describe("sorter-legend-missing", () => {
    it("warns when a sorter has no legend", () => {
        expectIssue(
            SorterLegendMissing,
            "[[☃ sorter 1]]",
            sorterWithLegend(undefined),
            {
                messages: [
                    "sorter 1: Sorter exercises without a labeled legend are marked inaccessible.",
                ],
            },
        );
    });

    it("passes when a sorter has a legend", () => {
        expectPass(
            SorterLegendMissing,
            "[[☃ sorter 1]]",
            sorterWithLegend(generateSorterLegend()),
        );
    });
});

describe("sorter-legend-description", () => {
    it("warns when the description is blank", () => {
        expectIssue(
            SorterLegendDescription,
            "[[☃ sorter 1]]",
            sorterWithLegend(generateSorterLegend({ariaLabel: " "})),
            {
                messages: [
                    "sorter 1: Sorter legend description cannot be blank.",
                ],
            },
        );
    });

    it("passes when the description has text", () => {
        expectPass(
            SorterLegendDescription,
            "[[☃ sorter 1]]",
            sorterWithLegend(generateSorterLegend()),
        );
    });

    it("passes when there is no legend", () => {
        expectPass(
            SorterLegendDescription,
            "[[☃ sorter 1]]",
            sorterWithLegend(undefined),
        );
    });
});

describe("sorter-legend-labels", () => {
    it("warns when the start and end labels are blank", () => {
        expectIssue(
            SorterLegendLabels,
            "[[☃ sorter 1]]",
            sorterWithLegend(
                generateSorterLegend({startLabel: "", endLabel: ""}),
            ),
            {
                messages: [
                    "sorter 1: Sorter legend start label cannot be blank.",
                    "sorter 1: Sorter legend end label cannot be blank.",
                ],
            },
        );
    });

    it("warns when a label is over the character limit", () => {
        expectIssue(
            SorterLegendLabels,
            "[[☃ sorter 1]]",
            sorterWithLegend(
                generateSorterLegend({
                    endLabel: "a".repeat(sorterMaxLegendLabelLength + 1),
                }),
            ),
            {
                messages: [
                    `sorter 1: Sorter legend end label is longer than ${sorterMaxLegendLabelLength} characters.`,
                ],
            },
        );
    });

    it("passes when a label is exactly at the character limit", () => {
        expectPass(
            SorterLegendLabels,
            "[[☃ sorter 1]]",
            sorterWithLegend(
                generateSorterLegend({
                    startLabel: "a".repeat(sorterMaxLegendLabelLength),
                }),
            ),
        );
    });

    it("passes when there is no legend", () => {
        expectPass(
            SorterLegendLabels,
            "[[☃ sorter 1]]",
            sorterWithLegend(undefined),
        );
    });
});
