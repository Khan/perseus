import {SpeechRuleEngine} from "@khanacademy/mathjax-renderer";
import {
    generateSorterOptions,
    getSorterMaxHorizontalCards,
    generateSorterWidget,
    generateTestPerseusItem,
    generateTestPerseusRenderer,
    SORTER_MAX_CARDS,
    SORTER_TIMELINE_MAX_CARDS,
    splitPerseusItem,
} from "@khanacademy/perseus-core";
import {scoreQuestion} from "@khanacademy/perseus-score";
import {isInaccessible, screen, within} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";

import {renderQuestion} from "../../__testutils__/render-question";

import {generateTimelineQuestion} from "./sorter.testdata";

import type {PerseusRenderer, SorterLegend} from "@khanacademy/perseus-core";
import type {UserEvent} from "@testing-library/user-event";

function generateSorterQuestion(
    correct: string[],
    layout: "horizontal" | "vertical" = "horizontal",
): PerseusRenderer {
    return generateTestPerseusRenderer({
        content: "[[☃ sorter 1]]",
        widgets: {
            "sorter 1": generateSorterWidget({
                options: generateSorterOptions({correct, layout}),
            }),
        },
    });
}

function generateSorterQuestionWithLegend(
    legend: SorterLegend,
    layout: "horizontal" | "vertical" = "horizontal",
    correct: string[] = ["Apple", "Banana"],
): PerseusRenderer {
    const options = generateSorterOptions({correct, layout, legend});
    return generateTestPerseusRenderer({
        content: "[[☃ sorter 1]]",
        widgets: {"sorter 1": generateSorterWidget({options})},
    });
}

const legend: SorterLegend = {
    startCap: "arrow",
    endCap: "bar",
    startLabel: "Lowest",
    endLabel: "Highest",
    ariaLabel: "Interest rates, from lowest to highest",
    position: "below",
};

function getChoiceBank(): HTMLElement {
    return screen.getByRole("list", {name: "Choices"});
}

function getBlankList(): HTMLElement {
    const [blankList] = screen.getAllByRole("list");
    return blankList;
}

async function moveTileToBlank(
    user: UserEvent,
    tile: string,
    blankNumber: number,
) {
    await user.click(screen.getByRole("button", {name: tile}));
    await user.click(
        screen.getByRole("menuitem", {name: `Move to Blank ${blankNumber}`}),
    );
}

async function moveFirstBankTileToBlank(
    user: UserEvent,
    tile: string,
    blankNumber: number,
) {
    const [bankTile] = within(getChoiceBank()).getAllByRole("button", {
        name: tile,
    });
    await user.click(bankTile);
    await user.click(
        screen.getByRole("menuitem", {name: `Move to Blank ${blankNumber}`}),
    );
}

async function clearBlank(user: UserEvent, tile: string, blankNumber: number) {
    await user.click(screen.getByRole("button", {name: tile}));
    await user.click(
        screen.getByRole("menuitem", {name: `Clear from Blank ${blankNumber}`}),
    );
}

describe("new sorter widget", () => {
    let userEvent: UserEvent;
    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });
    });

    describe("rendering", () => {
        it("renders every card in the choice bank", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(["Apple", "Banana", "Cherry"]),
            );

            // Assert
            const bank = within(getChoiceBank());
            expect(bank.getByRole("button", {name: "Apple"})).toBeVisible();
            expect(bank.getByRole("button", {name: "Banana"})).toBeVisible();
            expect(bank.getByRole("button", {name: "Cherry"})).toBeVisible();
        });

        describe("handling TeX with a SpeechRuleEngine", () => {
            beforeEach(() => {
                const spokenTex: Record<string, string> = {
                    "x^2": "x squared",
                    "\\frac{1}{2}": "one half",
                };
                rs.spyOn(SpeechRuleEngine, "setup").mockResolvedValue({
                    texToSpeech: (tex: string) => spokenTex[tex],
                });
            });

            it("labels TeX cards' menu buttons with spoken math", async () => {
                // Arrange, Act
                renderQuestion(
                    generateSorterQuestion(["$x^2$", "$\\frac{1}{2}$"]),
                );

                // Assert
                const bank = within(getChoiceBank());
                expect(
                    await bank.findByRole("button", {name: "x squared"}),
                ).toBeVisible();
                expect(
                    bank.getByRole("button", {name: "one half"}),
                ).toBeVisible();
            });

            it("labels mixed text and TeX cards' menu buttons with the text and spoken math", async () => {
                // Arrange, Act
                renderQuestion(
                    generateSorterQuestion([
                        "Area is $x^2$",
                        "Half is $\\frac{1}{2}$ cup",
                    ]),
                );

                // Assert
                const bank = within(getChoiceBank());
                expect(
                    await bank.findByRole("button", {
                        name: "Area is x squared",
                    }),
                ).toBeVisible();
                expect(
                    bank.getByRole("button", {name: "Half is one half cup"}),
                ).toBeVisible();
            });
        });

        it("renders an empty blank for each card", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(["Apple", "Banana", "Cherry"]),
            );

            // Assert
            const blanks = within(getBlankList()).getAllByRole("listitem");
            expect(blanks).toHaveLength(3);
            blanks.forEach((blank) =>
                expect(
                    within(blank).queryByRole("button"),
                ).not.toBeInTheDocument(),
            );
        });

        it("reports itself as rendered to analytics", () => {
            // Arrange
            const onAnalyticsEvent = rs.fn();

            // Act
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]), {
                dependencies: {analytics: {onAnalyticsEvent}},
            });

            // Assert
            expect(onAnalyticsEvent).toHaveBeenCalledWith({
                type: "perseus:widget:rendered:ti",
                payload: {
                    widgetSubType: "null",
                    widgetType: "sorter",
                    widgetId: "sorter 1",
                },
            });
        });

        it("restores placed cards from a changed user input", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]), {
                initialUserInput: {
                    "sorter 1": {options: ["Banana", "Apple"], changed: true},
                },
            });

            // Assert
            const blanks = within(getBlankList()).getAllByRole("listitem");
            expect(
                within(blanks[0]).getByRole("button", {name: "Banana"}),
            ).toBeVisible();
            expect(
                within(blanks[1]).getByRole("button", {name: "Apple"}),
            ).toBeVisible();
        });
    });

    describe("layout", () => {
        it("lays out the blanks horizontally when the layout is horizontal", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(["Apple", "Banana"], "horizontal"),
            );

            // Assert
            expect(getBlankList()).not.toHaveClass("vertical");
        });

        it("lays out the blanks vertically when the layout is vertical", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(["Apple", "Banana"], "vertical"),
            );

            // Assert
            expect(getBlankList()).toHaveClass("vertical");
        });

        it("keeps a horizontal sorter horizontal at exactly the maximum number of cards", () => {
            // Arrange
            const correct = Array.from(
                {length: getSorterMaxHorizontalCards("scale")},
                (_, index) => `Card ${index}`,
            );

            // Act
            renderQuestion(generateSorterQuestion(correct, "horizontal"));

            // Assert
            expect(getBlankList()).not.toHaveClass("vertical");
        });

        it("lays out a horizontal sorter vertically when it has more cards than the maximum", () => {
            // Arrange
            const correct = Array.from(
                {length: getSorterMaxHorizontalCards("scale") + 1},
                (_, index) => `Card ${index}`,
            );

            // Act
            renderQuestion(generateSorterQuestion(correct, "horizontal"));

            // Assert
            expect(getBlankList()).toHaveClass("vertical");
        });

        it("renders a horizontal legend bar when the layout is horizontal", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestionWithLegend(legend, "horizontal"),
            );

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "horizontal",
            );
        });

        it("renders a vertical legend bar when the layout is vertical", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestionWithLegend(legend, "vertical"),
            );

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "vertical",
            );
        });

        it("renders a vertical legend bar when a horizontal sorter has more cards than the maximum", () => {
            // Arrange
            const correct = Array.from(
                {length: getSorterMaxHorizontalCards("scale") + 1},
                (_, index) => `Card ${index}`,
            );

            // Act
            renderQuestion(
                generateSorterQuestionWithLegend(legend, "horizontal", correct),
            );

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "vertical",
            );
        });
    });

    describe("interaction", () => {
        it("moves a card from the choice bank into the chosen blank", async () => {
            // Arrange
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]));

            // Act
            await moveTileToBlank(userEvent, "Apple", 2);

            // Assert
            const blanks = within(getBlankList()).getAllByRole("listitem");
            expect(
                within(blanks[1]).getByRole("button", {name: "Apple"}),
            ).toBeVisible();
            expect(
                within(getChoiceBank()).queryByRole("button", {name: "Apple"}),
            ).not.toBeInTheDocument();
        });

        it("returns the displaced card to the choice bank when a blank is reused", async () => {
            // Arrange
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]));
            await moveTileToBlank(userEvent, "Apple", 1);

            // Act
            await moveTileToBlank(userEvent, "Banana", 1);

            // Assert
            expect(
                within(getChoiceBank()).getByRole("button", {name: "Apple"}),
            ).toBeVisible();
        });

        it("returns a placed card to the choice bank when it is cleared", async () => {
            // Arrange
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]));
            await moveTileToBlank(userEvent, "Apple", 1);

            // Act
            await clearBlank(userEvent, "Apple", 1);

            // Assert
            expect(
                within(getChoiceBank()).getByRole("button", {name: "Apple"}),
            ).toBeVisible();
        });

        // There shouldn't be content that has duplicate cards but there's also no limitation
        // against having duplicate cards; this test makes sure things don't break when
        // content creators aren't following best practices
        it("keeps a duplicate card in the choice bank when its twin is placed", async () => {
            // Arrange
            renderQuestion(
                generateSorterQuestion(["Apple", "Apple", "Banana"]),
            );

            // Act
            await moveFirstBankTileToBlank(userEvent, "Apple", 1);

            // Assert
            expect(
                within(getChoiceBank()).getAllByRole("button", {name: "Apple"}),
            ).toHaveLength(1);
        });

        it("tracks an interaction when a card is moved", async () => {
            // Arrange
            const trackInteraction = rs.fn();
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]), {
                apiOptions: {trackInteraction},
            });

            // Act
            await moveTileToBlank(userEvent, "Apple", 1);

            // Assert
            expect(trackInteraction).toHaveBeenCalledWith({
                type: "sorter",
                id: "sorter 1",
            });
        });
    });

    describe("legend", () => {
        it("names the list of blanks with the legend's aria label", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestionWithLegend(legend));

            // Assert
            expect(
                screen.getByRole("list", {
                    name: "Interest rates, from lowest to highest",
                }),
            ).toBeInTheDocument();
        });

        it("renders the legend labels", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestionWithLegend(legend));

            // Assert
            expect(screen.getByText("Lowest")).toBeInTheDocument();
            expect(screen.getByText("Highest")).toBeInTheDocument();
        });

        it("hides the legend labels from assistive technology", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestionWithLegend(legend));

            // Assert
            expect(isInaccessible(screen.getByText("Lowest"))).toBe(true);
            expect(isInaccessible(screen.getByText("Highest"))).toBe(true);
        });

        it("renders the legend caps", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestionWithLegend(legend));

            // Assert
            expect(screen.getByTestId("legend-bar-start-cap")).toHaveAttribute(
                "data-cap",
                "arrow",
            );
            expect(screen.getByTestId("legend-bar-end-cap")).toHaveAttribute(
                "data-cap",
                "bar",
            );
        });

        it("renders the legend labels in the vertical layout", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestionWithLegend(legend, "vertical"),
            );

            // Assert
            expect(screen.getByText("Lowest")).toBeInTheDocument();
            expect(screen.getByText("Highest")).toBeInTheDocument();
        });

        it("places the legend labels after the blanks when the position is below", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestionWithLegend(legend));

            // Assert
            expect(
                getBlankList().compareDocumentPosition(
                    screen.getByText("Lowest"),
                ),
            ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
        });

        it("places the legend labels before the blanks when the position is above", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestionWithLegend({
                    ...legend,
                    position: "above",
                }),
            );

            // Assert
            expect(
                getBlankList().compareDocumentPosition(
                    screen.getByText("Lowest"),
                ),
            ).toBe(Node.DOCUMENT_POSITION_PRECEDING);
        });

        it("renders no legend bar or labels when the options have no legend", () => {
            // Arrange, Act
            renderQuestion(generateSorterQuestion(["Apple", "Banana"]));

            // Assert
            expect(screen.queryByTestId("legend-bar")).not.toBeInTheDocument();
            expect(screen.queryByText("Lowest")).not.toBeInTheDocument();
        });
    });

    describe("timeline", () => {
        it("names the list of blanks with the legend's aria label", () => {
            // Arrange, Act
            renderQuestion(
                generateTimelineQuestion(3, {
                    legend: {ariaLabel: "Stages, from spring to autumn"},
                }),
            );

            // Assert
            expect(
                screen.getByRole("list", {
                    name: "Stages, from spring to autumn",
                }),
            ).toBeInTheDocument();
        });

        it("renders the blanks in blank order", async () => {
            // Arrange
            renderQuestion(generateTimelineQuestion(3));

            // Act
            await moveTileToBlank(userEvent, "Shoot sprouts", 1);
            await moveTileToBlank(userEvent, "Seed is planted", 3);

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            expect(items).toHaveLength(3);
            expect(
                within(items[0]).getByRole("button", {
                    name: "Shoot sprouts",
                }),
            ).toBeVisible();
            expect(
                within(items[2]).getByRole("button", {
                    name: "Seed is planted",
                }),
            ).toBeVisible();
        });

        it("places every blank above the line when the legend is below", () => {
            // Arrange, Act
            renderQuestion(
                generateTimelineQuestion(4, {legend: {position: "below"}}),
            );

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            items.forEach((item) => expect(item).toHaveClass("above"));
        });

        it("places every blank below the line when the legend is above", () => {
            // Arrange, Act
            renderQuestion(
                generateTimelineQuestion(4, {legend: {position: "above"}}),
            );

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            items.forEach((item) => expect(item).toHaveClass("below"));
        });

        it("renders the legend labels", () => {
            // Arrange, Act
            renderQuestion(
                generateTimelineQuestion(3, {
                    legend: {startLabel: "Spring", endLabel: "Autumn"},
                }),
            );

            // Assert
            expect(screen.getByText("Spring")).toBeInTheDocument();
            expect(screen.getByText("Autumn")).toBeInTheDocument();
        });

        it("renders a horizontal legend bar", () => {
            // Arrange, Act
            renderQuestion(generateTimelineQuestion(3));

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "horizontal",
            );
        });

        it.each([5, 6, 7])(
            "alternates %i staggered blanks above and below the line",
            (count) => {
                // Arrange, Act
                renderQuestion(generateTimelineQuestion(count));

                // Assert
                const items = within(getBlankList()).getAllByRole("listitem");
                items.forEach((item, index) => {
                    const blankNumber = index + 1;
                    expect(item).toHaveClass(
                        blankNumber % 2 === 1 ? "above" : "below",
                    );
                });
            },
        );

        it("renders staggered blanks in blank order", async () => {
            // Arrange
            renderQuestion(generateTimelineQuestion(5));

            // Act
            await moveTileToBlank(userEvent, "Flower blooms", 1);
            await moveTileToBlank(userEvent, "Seed is planted", 2);

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            expect(items).toHaveLength(5);
            expect(
                within(items[0]).getByRole("button", {
                    name: "Flower blooms",
                }),
            ).toBeVisible();
            expect(
                within(items[1]).getByRole("button", {
                    name: "Seed is planted",
                }),
            ).toBeVisible();
        });

        it("ignores the legend position when the blanks are staggered", () => {
            // Arrange, Act
            renderQuestion(
                generateTimelineQuestion(5, {legend: {position: "above"}}),
            );

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            expect(items[0]).toHaveClass("above");
            expect(items[1]).toHaveClass("below");
        });

        it("renders a vertical legend bar when the timeline layout is vertical", () => {
            // Arrange, Act
            renderQuestion(generateTimelineQuestion(3, {layout: "vertical"}));

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "vertical",
            );
        });

        it("renders a vertical legend bar when a horizontal timeline has more cards than the maximum", () => {
            // Arrange
            const correct = Array.from(
                {length: SORTER_TIMELINE_MAX_CARDS + 1},
                (_, index) => `Card ${index}`,
            );

            // Act
            renderQuestion(generateTimelineQuestion(correct.length, {correct}));

            // Assert
            expect(screen.getByTestId("legend-bar")).toHaveAttribute(
                "data-orientation",
                "vertical",
            );
        });

        it("renders the timeline layout, not the scale layout, when vertical", () => {
            // Arrange, Act
            renderQuestion(generateTimelineQuestion(3, {layout: "vertical"}));

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            items.forEach((item) => {
                expect(item).toHaveClass("item");
                expect(item).not.toHaveClass("blankItem");
            });
        });

        it("renders vertical blanks in blank order", async () => {
            // Arrange
            renderQuestion(generateTimelineQuestion(3, {layout: "vertical"}));

            // Act
            await moveTileToBlank(userEvent, "Shoot sprouts", 1);
            await moveTileToBlank(userEvent, "Seed is planted", 3);

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            expect(items).toHaveLength(3);
            expect(
                within(items[0]).getByRole("button", {
                    name: "Shoot sprouts",
                }),
            ).toBeVisible();
            expect(
                within(items[2]).getByRole("button", {
                    name: "Seed is planted",
                }),
            ).toBeVisible();
        });

        it("renders the scale layout when the timeline has no legend", () => {
            // Arrange
            const options = generateSorterOptions({
                variant: "timeline",
                layout: "horizontal",
                correct: ["Apple", "Banana", "Cherry"],
                legend: undefined,
            });

            // Act
            renderQuestion(
                generateTestPerseusRenderer({
                    content: "[[☃ sorter 1]]",
                    widgets: {"sorter 1": generateSorterWidget({options})},
                }),
            );

            // Assert
            const items = within(getBlankList()).getAllByRole("listitem");
            items.forEach((item) => {
                expect(item).not.toHaveClass("above");
                expect(item).toHaveClass("blankItem");
            });
        });
    });

    describe("user input", () => {
        it("starts with the input marked unchanged", () => {
            // Arrange, Act
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Banana"]),
            );

            // Assert
            expect(renderer.getUserInputMap()["sorter 1"].changed).toBe(false);
        });

        it("keeps the input unchanged while a blank is empty", async () => {
            // Arrange
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Banana", "Cherry"]),
            );

            // Act
            await moveTileToBlank(userEvent, "Apple", 1);
            await moveTileToBlank(userEvent, "Banana", 2);

            // Assert
            expect(renderer.getUserInputMap()["sorter 1"].changed).toBe(false);
        });

        it("reports the cards in blank order and marks the input changed when every blank is filled", async () => {
            // Arrange
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Banana"]),
            );

            // Act
            await moveTileToBlank(userEvent, "Banana", 1);
            await moveTileToBlank(userEvent, "Apple", 2);

            // Assert
            expect(renderer.getUserInputMap()["sorter 1"]).toEqual({
                options: ["Banana", "Apple"],
                changed: true,
            });
        });

        // There shouldn't be content that has duplicate cards but there's also no limitation
        // against having duplicate cards; this test makes sure things don't break when
        // content creators aren't following best practices
        it("marks the input changed when every blank is filled with duplicate cards", async () => {
            // Arrange
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Apple", "Banana"]),
            );

            // Act
            await moveFirstBankTileToBlank(userEvent, "Apple", 1);
            await moveFirstBankTileToBlank(userEvent, "Banana", 2);
            await moveFirstBankTileToBlank(userEvent, "Apple", 3);

            // Assert
            expect(renderer.getUserInputMap()["sorter 1"]).toEqual({
                options: ["Apple", "Banana", "Apple"],
                changed: true,
            });
        });

        it("marks the input unchanged and keeps the last full order when a blank is cleared", async () => {
            // Arrange
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Banana"]),
            );
            await moveTileToBlank(userEvent, "Banana", 1);
            await moveTileToBlank(userEvent, "Apple", 2);

            // Act
            await clearBlank(userEvent, "Apple", 2);

            // Assert
            expect(renderer.getUserInputMap()["sorter 1"]).toEqual({
                options: ["Banana", "Apple"],
                changed: false,
            });
        });

        it("describes the learner's current card order in the prompt JSON", async () => {
            // Arrange
            const {renderer} = renderQuestion(
                generateSorterQuestion(["Apple", "Banana"]),
            );

            // Act
            await moveTileToBlank(userEvent, "Apple", 1);
            await moveTileToBlank(userEvent, "Banana", 2);

            // Assert
            expect(renderer.findWidgets("sorter 1")[0].getPromptJSON()).toEqual(
                {
                    type: "sorter",
                    userInput: {values: ["Apple", "Banana"], changed: true},
                },
            );
        });
    });

    describe("scoring", () => {
        const correct = ["Apple", "Banana", "Cherry"];
        const answerfulItem = generateTestPerseusItem({
            question: generateSorterQuestion(correct),
        });
        const answerlessItem = splitPerseusItem(answerfulItem);

        describe.each([
            ["answerful", answerfulItem],
            ["answerless", answerlessItem],
        ])("given %s data", (_, {question}) => {
            it("is initially scored 'invalid'", () => {
                // Arrange
                const {renderer} = renderQuestion(question);

                // Act
                const score = scoreQuestion(
                    answerfulItem.question,
                    renderer.getUserInputMap(),
                    "en",
                );

                // Assert
                expect(score).toHaveInvalidInput();
            });

            it("is scored 'invalid' while a blank is empty", async () => {
                // Arrange
                const {renderer} = renderQuestion(question);
                await moveTileToBlank(userEvent, "Apple", 1);
                await moveTileToBlank(userEvent, "Banana", 2);

                // Act
                const score = scoreQuestion(
                    answerfulItem.question,
                    renderer.getUserInputMap(),
                    "en",
                );

                // Assert
                expect(score).toHaveInvalidInput();
            });

            it("can be answered correctly", async () => {
                // Arrange
                const {renderer} = renderQuestion(question);
                await moveTileToBlank(userEvent, "Apple", 1);
                await moveTileToBlank(userEvent, "Banana", 2);
                await moveTileToBlank(userEvent, "Cherry", 3);

                // Act
                const score = scoreQuestion(
                    answerfulItem.question,
                    renderer.getUserInputMap(),
                    "en",
                );

                // Assert
                expect(score).toHaveBeenAnsweredCorrectly();
            });

            it("can be answered incorrectly", async () => {
                // Arrange
                const {renderer} = renderQuestion(question);
                await moveTileToBlank(userEvent, "Cherry", 1);
                await moveTileToBlank(userEvent, "Banana", 2);
                await moveTileToBlank(userEvent, "Apple", 3);

                // Act
                const score = scoreQuestion(
                    answerfulItem.question,
                    renderer.getUserInputMap(),
                    "en",
                );

                // Assert
                expect(score).toHaveBeenAnsweredIncorrectly();
            });
        });

        it("scores two identical cards correctly in either blank", async () => {
            // Arrange
            const question = generateSorterQuestion(["Apple", "Apple"]);

            // Act
            const first = renderQuestion(question);
            await moveFirstBankTileToBlank(userEvent, "Apple", 1);
            await moveFirstBankTileToBlank(userEvent, "Apple", 2);
            const inOrderScore = scoreQuestion(
                question,
                first.renderer.getUserInputMap(),
                "en",
            );
            first.unmount();

            const second = renderQuestion(question);
            await moveFirstBankTileToBlank(userEvent, "Apple", 2);
            await moveFirstBankTileToBlank(userEvent, "Apple", 1);
            const reversedScore = scoreQuestion(
                question,
                second.renderer.getUserInputMap(),
                "en",
            );

            // Assert
            expect(inOrderScore).toHaveBeenAnsweredCorrectly();
            expect(reversedScore).toHaveBeenAnsweredCorrectly();
        });
    });

    describe("legacy sorters with too many cards", () => {
        const unsupportedWidgetText =
            "Sorry, this part of the question is no longer available. 😅 Don't worry, you won't be graded on this part. Keep going!";

        function generateCards(cardCount: number): string[] {
            return Array.from(
                {length: cardCount},
                (_, index) => `card ${index}`,
            );
        }

        it("renders the unsupported-widget notice above the card limit", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(generateCards(SORTER_MAX_CARDS + 1)),
            );

            // Assert
            expect(screen.getByText(unsupportedWidgetText)).toBeInTheDocument();
        });

        it("does not render the unsupported-widget notice at the card limit", () => {
            // Arrange, Act
            renderQuestion(
                generateSorterQuestion(generateCards(SORTER_MAX_CARDS)),
            );

            // Assert
            expect(
                screen.queryByText(unsupportedWidgetText),
            ).not.toBeInTheDocument();
        });

        it("dispatches unsupported widget analytics event when above the card limit", () => {
            // Arrange
            const onAnalyticsEventSpy = rs.fn();
            const dependencies = {
                analytics: {onAnalyticsEvent: onAnalyticsEventSpy},
            };

            // Act
            renderQuestion(
                generateSorterQuestion(generateCards(SORTER_MAX_CARDS + 1)),
                {dependencies},
            );

            // Assert
            expect(onAnalyticsEventSpy).toHaveBeenCalledWith({
                type: "perseus:widget:unsupported",
                payload: {
                    widgetType: "sorter",
                    widgetSubType: "null",
                    widgetId: "sorter 1",
                    reason: "exceeds-card-limit",
                },
            });
        });
    });
});
