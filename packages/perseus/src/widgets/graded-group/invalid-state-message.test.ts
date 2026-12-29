import {
    ErrorCodes,
    generateCategorizerWidget,
    generateDropdownWidget,
    generateInteractiveGraphWidget,
    generateNumericInputWidget,
    generateRadioWidget,
} from "@khanacademy/perseus-core";

import {
    canWidgetTypeTakeFocus,
    getMessageKeyAndTarget,
    getMessageParts,
    getWidgetStatuses,
} from "./invalid-state-message";

import type {PerseusScore, PerseusWidgetsMap} from "@khanacademy/perseus-core";

// The score of a widget that was left empty: invalid, with no error code.
const unansweredScore: PerseusScore = {type: "invalid", message: null};

// The scores of widgets whose answers were rejected for a stated reason:
// invalid, each with a different error code.
const missingPercentScore: PerseusScore = {
    type: "invalid",
    message: ErrorCodes.MISSING_PERCENT_ERROR,
};
const extraSymbolsScore: PerseusScore = {
    type: "invalid",
    message: ErrorCodes.EXTRA_SYMBOLS_ERROR,
};

/**
 * Builds a graded group's score for an answer that couldn't be checked.
 *
 * @param widgetScores - the scores of the widgets that kept the answer from
 * being checked, by ID
 * @param sharedErrorCode - the error code that every invalid widget has, or
 * null when they have none or have different ones
 */
function getGroupScore(
    widgetScores: Record<string, PerseusScore>,
    sharedErrorCode: string | null = null,
) {
    return {
        type: "invalid",
        message: sharedErrorCode,
        widgetScores,
    } as const;
}

describe("canWidgetTypeTakeFocus", () => {
    it.each([
        "numeric-input",
        "input-number",
        "expression",
        "dropdown",
        "radio",
        "interactive-graph",
        "table",
        "matrix",
    ])("returns true for %s", (widgetType) => {
        // Arrange, Act
        const canTakeFocus = canWidgetTypeTakeFocus(widgetType);

        // Assert
        expect(canTakeFocus).toBe(true);
    });

    it("returns false for any other widget type", () => {
        // Arrange, Act
        const canTakeFocus = canWidgetTypeTakeFocus("categorizer");

        // Assert
        expect(canTakeFocus).toBe(false);
    });
});

describe("getWidgetStatuses", () => {
    it("reports a widget with no score as answered", () => {
        // Arrange
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget(),
        };
        const widgetScores: Record<string, PerseusScore> = {};

        // Act
        const statuses = getWidgetStatuses(
            ["numeric-input 1"],
            widgetsMap,
            widgetScores,
        );

        // Assert
        expect(statuses).toEqual([
            {id: "numeric-input 1", type: "numeric-input", status: "answered"},
        ]);
    });

    it("reports a widget whose score has no error code as unanswered", () => {
        // Arrange
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget(),
        };
        const widgetScores = {"numeric-input 1": unansweredScore};

        // Act
        const statuses = getWidgetStatuses(
            ["numeric-input 1"],
            widgetsMap,
            widgetScores,
        );

        // Assert
        expect(statuses).toEqual([
            {
                id: "numeric-input 1",
                type: "numeric-input",
                status: "unanswered",
            },
        ]);
    });

    it("reports a widget whose score has an error code as invalid", () => {
        // Arrange
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget(),
        };
        const widgetScores = {"numeric-input 1": missingPercentScore};

        // Act
        const statuses = getWidgetStatuses(
            ["numeric-input 1"],
            widgetsMap,
            widgetScores,
        );

        // Assert
        expect(statuses).toEqual([
            {id: "numeric-input 1", type: "numeric-input", status: "invalid"},
        ]);
    });

    it("lists the widgets in the order of the IDs it is given", () => {
        // Arrange
        // The map's keys are in the opposite order to the IDs.
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget(),
            "radio 1": generateRadioWidget(),
        };
        const widgetIdsInDocumentOrder = ["radio 1", "numeric-input 1"];

        // Act
        const statuses = getWidgetStatuses(
            widgetIdsInDocumentOrder,
            widgetsMap,
            {},
        );

        // Assert
        expect(statuses.map((status) => status.id)).toEqual([
            "radio 1",
            "numeric-input 1",
        ]);
    });

    it("does NOT list an ID that has no widget definition", () => {
        // Arrange
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget(),
        };
        const idWithNoDefinition = "numeric-input 2";

        // Act
        const statuses = getWidgetStatuses(
            ["numeric-input 1", idWithNoDefinition],
            widgetsMap,
            {},
        );

        // Assert
        expect(statuses.map((status) => status.id)).toEqual([
            "numeric-input 1",
        ]);
    });

    it("does NOT list a widget that isn't scored", () => {
        // Arrange
        const staticWidget = generateNumericInputWidget({static: true});
        const widgetsMap: PerseusWidgetsMap = {
            "numeric-input 1": generateNumericInputWidget({static: false}),
            "numeric-input 2": staticWidget,
        };

        // Act
        const statuses = getWidgetStatuses(
            ["numeric-input 1", "numeric-input 2"],
            widgetsMap,
            {},
        );

        // Assert
        expect(statuses.map((status) => status.id)).toEqual([
            "numeric-input 1",
        ]);
    });
});

describe("getMessageKeyAndTarget", () => {
    describe("message key: set (unanswered, invalid or followUp)", () => {
        it("is 'unanswered' when no widget has an error code", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore({"numeric-input 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/^unanswered/);
        });

        it("is 'invalid' when widgets have error codes and the group's score has none", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": missingPercentScore,
                "numeric-input 2": extraSymbolsScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/^invalid/);
        });

        it("is 'invalid' when the group has both invalid and unanswered widgets", () => {
            // Arrange
            // The first field is unanswered and the other two are invalid.
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
                "numeric-input 3": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": missingPercentScore,
                "numeric-input 3": extraSymbolsScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2", "numeric-input 3"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/^invalid/);
        });

        it("is 'followUp' when the group's score has an error code", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore(
                {"numeric-input 1": missingPercentScore},
                ErrorCodes.MISSING_PERCENT_ERROR,
            );

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/^followUp/);
        });
    });

    describe("message key: noun (Field, Choice, Graph or Item)", () => {
        it("a radio uses 'Choice'", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "radio 1": generateRadioWidget(),
            };
            const score = getGroupScore({"radio 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["radio 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Choice/);
        });

        it("an interactive graph uses 'Graph'", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "interactive-graph 1": generateInteractiveGraphWidget(),
            };
            const score = getGroupScore({
                "interactive-graph 1": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["interactive-graph 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Graph/);
        });

        it("a widget of any other type uses 'Field'", () => {
            // Arrange
            // A dropdown stands in for every type that is neither a radio
            // nor an interactive graph.
            const widgetsMap: PerseusWidgetsMap = {
                "dropdown 1": generateDropdownWidget(),
            };
            const score = getGroupScore({"dropdown 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["dropdown 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Field/);
        });

        it("names widgets of different types that share a noun by that noun", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "dropdown 1": generateDropdownWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "dropdown 1": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "dropdown 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Field/);
        });

        it("names widgets with different nouns as items", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "radio 1": generateRadioWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "radio 1": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "radio 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Item/);
        });
    });

    describe("message key: state (Sole, OneOf, Some or All)", () => {
        it("is 'Sole' when the widget that needs attention is the only widget in the group", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore({"numeric-input 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Sole$/);
        });

        it("is 'Sole' when, in a group of widgets, the widget that needs attention is the only one with its noun", () => {
            // Arrange
            // The answered radio has a different noun, so it isn't compared
            // against.
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "radio 1": generateRadioWidget(),
            };
            const score = getGroupScore({"numeric-input 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "radio 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Sole$/);
        });

        it("is 'OneOf' when only one of several widgets with the same noun needs attention", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const score = getGroupScore({"numeric-input 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/OneOf$/);
        });

        it("is 'OneOf' when one of two widgets is invalid and the other is unanswered", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const score = getGroupScore(
                {
                    "numeric-input 1": unansweredScore,
                    "numeric-input 2": missingPercentScore,
                },
                ErrorCodes.MISSING_PERCENT_ERROR,
            );

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/OneOf$/);
        });

        it("is 'Some' when several, but not all, widgets with the same noun need attention", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
                "numeric-input 3": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2", "numeric-input 3"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Some$/);
        });

        it("is 'Some' when widgets with different nouns need attention and another widget in the group does not", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "radio 1": generateRadioWidget(),
                "interactive-graph 1": generateInteractiveGraphWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "radio 1": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "radio 1", "interactive-graph 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Some$/);
        });

        it("is 'Some' when two of three widgets are invalid and the third is unanswered", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
                "numeric-input 3": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": missingPercentScore,
                "numeric-input 3": extraSymbolsScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2", "numeric-input 3"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/Some$/);
        });

        it("is 'All' when every widget with the same noun needs attention", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
                "radio 1": generateRadioWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2", "radio 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/All$/);
        });

        it("is 'All' when every widget, each with different nouns, needs attention", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "radio 1": generateRadioWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "radio 1": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "radio 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.messageKey).toMatch(/All$/);
        });
    });

    describe("link target", () => {
        it("targets the first widget that needs attention, in the order of the widget IDs it is given", () => {
            // Arrange
            // The map's keys are in the opposite order to the IDs.
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const widgetIdsInDocumentOrder = [
                "numeric-input 2",
                "numeric-input 1",
            ];
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": unansweredScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                widgetIdsInDocumentOrder,
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.targetWidgetId).toBe("numeric-input 2");
        });

        it("does NOT target an answered widget that comes first", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const score = getGroupScore({"numeric-input 2": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.targetWidgetId).toBe("numeric-input 2");
        });

        it("does NOT target an unanswered widget when it precedes an invalid one", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
                "numeric-input 3": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": unansweredScore,
                "numeric-input 2": missingPercentScore,
                "numeric-input 3": extraSymbolsScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2", "numeric-input 3"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.targetWidgetId).toBe("numeric-input 2");
        });

        it("does NOT target an unanswered widget when the group's score has an error code", () => {
            // Arrange
            // The first field is unanswered and the second is invalid.
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
                "numeric-input 2": generateNumericInputWidget(),
            };
            const score = getGroupScore(
                {
                    "numeric-input 1": unansweredScore,
                    "numeric-input 2": missingPercentScore,
                },
                ErrorCodes.MISSING_PERCENT_ERROR,
            );

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1", "numeric-input 2"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.targetWidgetId).toBe("numeric-input 2");
        });

        it("reports that a target of a focusable type can take focus", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore({"numeric-input 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result?.canFocusTarget).toBe(true);
        });

        it("reports that a target of any other type can NOT take focus", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "categorizer 1": generateCategorizerWidget(),
            };
            const score = getGroupScore({"categorizer 1": unansweredScore});

            // Act
            const result = getMessageKeyAndTarget(
                ["categorizer 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result).toEqual({
                messageKey: "unansweredFieldSole",
                targetWidgetId: "categorizer 1",
                canFocusTarget: false,
            });
        });
    });

    describe("no message", () => {
        it("returns null when no widget is unanswered or invalid", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore({});

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result).toBeNull();
        });

        it("returns null when the group has a shared error code but no invalid widget", () => {
            // Arrange
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore(
                {"numeric-input 1": unansweredScore},
                ErrorCodes.MISSING_PERCENT_ERROR,
            );

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result).toBeNull();
        });

        it("returns null when there is no message for the combination of set, noun and state", () => {
            // Arrange
            // When an invalid score exists for a single widget, and there is no
            // error code on the group, the message key is expected to be
            // 'invalidFieldSole'. However, real scoring doesn't produce this
            // input: it puts a lone invalid widget's error code on the
            // group's score. Using this scenario as a proxy for this test.
            const widgetsMap: PerseusWidgetsMap = {
                "numeric-input 1": generateNumericInputWidget(),
            };
            const score = getGroupScore({
                "numeric-input 1": missingPercentScore,
            });

            // Act
            const result = getMessageKeyAndTarget(
                ["numeric-input 1"],
                widgetsMap,
                score,
            );

            // Assert
            expect(result).toBeNull();
        });
    });
});

describe("getMessageParts", () => {
    it("splits the message into three parts: text before, link text, text after", () => {
        // Arrange
        const getMessage = ({linkStart, linkEnd}) =>
            `The field was unanswered. ${linkStart}Go to the field${linkEnd}` +
            ` and answer it.`;

        // Act
        const parts = getMessageParts(getMessage);

        // Assert
        expect(parts).toEqual({
            before: "The field was unanswered. ",
            linkText: "Go to the field",
            after: " and answer it.",
        });
    });

    it("removes the spaces between the markers and the link text", () => {
        // Arrange
        const getMessage = ({linkStart, linkEnd}) =>
            `Unanswered. ${linkStart} Go to the field ${linkEnd} and answer.`;

        // Act
        const parts = getMessageParts(getMessage);

        // Assert
        expect(parts.linkText).toBe("Go to the field");
    });

    it("does NOT remove the spaces outside the markers", () => {
        // Arrange
        const getMessage = ({linkStart, linkEnd}) =>
            `Unanswered. ${linkStart} Go to the field ${linkEnd} and answer.`;

        // Act
        const parts = getMessageParts(getMessage);

        // Assert
        expect(parts).toMatchObject({
            before: "Unanswered. ",
            after: " and answer.",
        });
    });

    it("returns an empty 'before' when the message starts with the link", () => {
        // Arrange
        const getMessage = ({linkStart, linkEnd}) =>
            `${linkStart} Go to the field ${linkEnd} and answer it.`;

        // Act
        const parts = getMessageParts(getMessage);

        // Assert
        expect(parts).toEqual({
            before: "",
            linkText: "Go to the field",
            after: " and answer it.",
        });
    });

    it("returns an empty 'after' when the message ends with the link", () => {
        // Arrange
        const getMessage = ({linkStart, linkEnd}) =>
            `Answer it: ${linkStart} go to the field ${linkEnd}`;

        // Act
        const parts = getMessageParts(getMessage);

        // Assert
        expect(parts).toEqual({
            before: "Answer it: ",
            linkText: "go to the field",
            after: "",
        });
    });

    describe("when the message can't be split", () => {
        it("returns the plain text with no link when it has no markers", () => {
            // Arrange
            const getMessage = () => "Go to the field and answer it.";

            // Act
            const parts = getMessageParts(getMessage);

            // Assert
            expect(parts).toEqual({
                before: "Go to the field and answer it.",
                linkText: "",
                after: "",
            });
        });

        it("returns the plain text with no link when the start marker is missing", () => {
            // Arrange
            const getMessage = ({linkEnd}) =>
                `Go to the field ${linkEnd} and answer it.`;

            // Act
            const parts = getMessageParts(getMessage);

            // Assert
            expect(parts).toEqual({
                before: "Go to the field and answer it.",
                linkText: "",
                after: "",
            });
        });

        it("returns the plain text with no link when the end marker is missing", () => {
            // Arrange
            const getMessage = ({linkStart}) =>
                `Unanswered. ${linkStart} Go to the field and answer it.`;

            // Act
            const parts = getMessageParts(getMessage);

            // Assert
            expect(parts).toEqual({
                before: "Unanswered. Go to the field and answer it.",
                linkText: "",
                after: "",
            });
        });

        it("returns the plain text with no link when the end marker comes first", () => {
            // Arrange
            const getMessage = ({linkStart, linkEnd}) =>
                `Unanswered. ${linkEnd} Go to the field ${linkStart}` +
                ` and answer.`;

            // Act
            const parts = getMessageParts(getMessage);

            // Assert
            expect(parts).toEqual({
                before: "Unanswered. Go to the field and answer.",
                linkText: "",
                after: "",
            });
        });

        it.each([
            ["has lost its '%'", "(linkStart)s"],
            ["has lost its 's'", "%(linkStart)"],
            ["has lost its '%' and its 's'", "(linkStart)"],
        ])(
            "returns the plain text with no link when the start marker %s",
            (_, damagedStartMarker) => {
                // Arrange
                const getMessage = ({linkEnd}) =>
                    `Unanswered. ${damagedStartMarker} Go to the field ` +
                    `${linkEnd} and answer it.`;

                // Act
                const parts = getMessageParts(getMessage);

                // Assert
                expect(parts).toEqual({
                    before: "Unanswered. Go to the field and answer it.",
                    linkText: "",
                    after: "",
                });
            },
        );

        it.each([
            ["has lost its '%'", "(linkEnd)s"],
            ["has lost its 's'", "%(linkEnd)"],
            ["has lost its '%' and its 's'", "(linkEnd)"],
        ])(
            "returns the plain text with no link when the end marker %s",
            (_, damagedEndMarker) => {
                // Arrange
                const getMessage = ({linkStart}) =>
                    `Unanswered. ${linkStart} Go to the field ` +
                    `${damagedEndMarker} and answer it.`;

                // Act
                const parts = getMessageParts(getMessage);

                // Assert
                expect(parts).toEqual({
                    before: "Unanswered. Go to the field and answer it.",
                    linkText: "",
                    after: "",
                });
            },
        );
    });
});
