import {expectPass, expectIssue} from "../__tests__/linter.testutils";

import sorterWidgetErrorRule from "./sorter-widget-error";

describe("sorter-widget-error", () => {
    it("warns for a sorter widget with a blank card", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat", ""]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter cards cannot be blank."]},
        );
    });

    it("warns for a sorter widget with a whitespace-only card", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat", "   "]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter cards cannot be blank."]},
        );
    });

    it("warns for a sorter widget with only one card", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat"]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter requires at least 2 cards."]},
        );
    });

    it("warns for a sorter widget with no cards", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: []},
                    },
                },
            },
            {messages: ["sorter 1: Sorter requires at least 2 cards."]},
        );
    });

    it("reports both problems when a sorter has a single blank card", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: [""]},
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter requires at least 2 cards.",
                    "sorter 1: Sorter cards cannot be blank.",
                ],
            },
        );
    });

    it("warns for a sorter card with text before an image", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: [
                                "Cat",
                                "Dog ![a dog](https://example.com/dog.png)",
                            ],
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cards cannot mix images with other content.",
                ],
            },
        );
    });

    it("warns for a sorter card with math alongside an image", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: [
                                "$x^2$ ![a graph](https://example.com/graph.png)",
                                "Dog",
                            ],
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cards cannot mix images with other content.",
                ],
            },
        );
    });

    it("warns for a sorter card holding more than one image", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {
                            correct: [
                                "![a cat](https://example.com/cat.png)![a dog](https://example.com/dog.png)",
                                "Emu",
                            ],
                        },
                    },
                },
            },
            {
                messages: [
                    "sorter 1: Sorter cards cannot mix images with other content.",
                ],
            },
        );
    });

    it("passes for a sorter widget whose cards are each a single image", () => {
        expectPass(sorterWidgetErrorRule, "[[☃ sorter 1]]", {
            widgets: {
                "sorter 1": {
                    options: {
                        correct: [
                            "![a cat](https://example.com/cat.png)",
                            "  ![a dog](https://example.com/dog.png)  ",
                        ],
                    },
                },
            },
        });
    });

    it("reports an error when two cards have the same text", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat", "Dog", "Cat"]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter cannot have duplicate cards."]},
        );
    });

    it("reports an error when cards differ only in surrounding whitespace", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat", " Cat "]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter cannot have duplicate cards."]},
        );
    });

    it("does not report duplicates for multiple blank cards", () => {
        expectIssue(
            sorterWidgetErrorRule,
            "[[☃ sorter 1]]",
            {
                widgets: {
                    "sorter 1": {
                        options: {correct: ["Cat", "", " "]},
                    },
                },
            },
            {messages: ["sorter 1: Sorter cards cannot be blank."]},
        );
    });

    it("passes for a sorter widget whose cards all have text", () => {
        expectPass(sorterWidgetErrorRule, "[[☃ sorter 1]]", {
            widgets: {
                "sorter 1": {
                    options: {correct: ["Cat", "Dog", "Emu"]},
                },
            },
        });
    });

    it("passes for a widget of another type", () => {
        expectPass(sorterWidgetErrorRule, "[[☃ matcher 1]]", {
            widgets: {
                "matcher 1": {
                    options: {left: [], right: []},
                },
            },
        });
    });
});
