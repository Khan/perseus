import {
    generateDropdownOptions,
    generateDropdownWidget,
    generateGradedGroupOptions,
    generateGradedGroupWidget,
    generateNumericInputAnswer,
    generateNumericInputOptions,
    generateNumericInputWidget,
    generateTestPerseusRenderer,
    type PerseusArticle,
    type PerseusNumericInputSimplify,
    type PerseusRenderer,
    type PerseusWidgetsMap,
} from "@khanacademy/perseus-core";
import {describe, beforeEach, it} from "@rstest/core";
import {act, screen, waitFor, within} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";

import {renderArticle} from "../../__testutils__/render-article";
import {renderQuestion} from "../../__testutils__/render-question";

import {
    question1,
    groupedRadioRationaleQuestion,
    gradedGroupWithDropdownQuestion,
} from "./graded-group.testdata";

import type {UserEvent} from "@testing-library/user-event";

const checkAnswer = async (
    userEvent: ReturnType<(typeof userEventLib)["setup"]>,
) => {
    // NOTE(jeremy): The only route to check the answer
    // is to use the "Check" button that is embedded _inside_ the widget.
    await userEvent.click(await screen.findByRole("button", {name: "Check"}));
};

// The group has two status regions: the answer bar's result (shown for all
// states: correct, incorrect, invalid) and the live region for answer
// rationales (only shown in correct and incorrect states).
// Pick out the one showing `text`.
const getStatusWithText = (text: string) => {
    const status = screen
        .getAllByRole("status")
        .find((region) => within(region).queryByText(text));
    if (!status) {
        throw new Error(`No status region contains "${text}"`);
    }
    return status;
};

describe("graded-group", () => {
    let userEvent: UserEvent;

    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });

        // Suppress message from Link component: "Warning: A future version of
        // React will block javascript: URLs as a security precaution. Use
        // event handlers instead if you can. If you need to generate unsafe
        // HTML try using dangerouslySetInnerHTML instead. React was passed
        // "javascript:void(0)""
        rs.spyOn(console, "error").mockImplementation(() => {});
    });

    it.each([true, false])("should snapshot", (isMobile: boolean) => {
        // Arrange and Act
        const {container} = renderQuestion(question1, {
            apiOptions: {
                isMobile,
            },
        });

        // Assert
        expect(container).toMatchSnapshot(
            `initial render (mobile: ${isMobile.toString()})`,
        );
    });

    it("should send analytics event when widget is rendered", () => {
        // Arrange
        const onAnalyticsEventSpy = rs.fn();
        const dependencies = {
            analytics: {onAnalyticsEvent: onAnalyticsEventSpy},
        };

        // Act
        renderQuestion(question1, {dependencies});

        // Assert
        expect(onAnalyticsEventSpy).toHaveBeenCalledWith({
            type: "perseus:widget:rendered:ti",
            payload: {
                widgetSubType: "null",
                widgetType: "graded-group",
                widgetId: "graded-group 1",
            },
        });
    });

    it("renders the answer area extras for the group", () => {
        // Arrange
        const renderExtras = rs.fn(() => "Calculator");
        const question = generateTestPerseusRenderer({
            content: "[[☃ graded-group 1]]",
            widgets: {
                "graded-group 1": generateGradedGroupWidget({
                    options: generateGradedGroupOptions({
                        answerArea: {
                            calculator: true,
                            periodicTable: false,
                            periodicTableWithKey: false,
                            financialCalculatorMonthlyPayment: false,
                            financialCalculatorTotalAmount: false,
                            financialCalculatorTimeToPayOff: false,
                        },
                    }),
                }),
            },
        });

        // Act
        renderQuestion(question, {apiOptions: {renderExtras}});

        // Assert
        expect(screen.getByText("Calculator")).toBeInTheDocument();
        expect(renderExtras).toHaveBeenCalledWith(
            expect.objectContaining({calculator: true}),
            "graded-group 1",
        );
    });

    it("does not render answer area extras when the group has no answer area", () => {
        // Arrange
        const renderExtras = rs.fn(() => "Calculator");

        // Act
        renderQuestion(question1, {apiOptions: {renderExtras}});

        // Assert
        expect(renderExtras).not.toHaveBeenCalled();
    });

    it("should be able to be answered correctly", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        // Answer correctly
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Correct answer"));
        await checkAnswer(userEvent);

        // Assert
        expect(screen.getByText("Correct!")).toBeVisible();
        expect(screen.queryByText("Keep trying")).not.toBeInTheDocument();
    });

    it("removes the Check button once the answer is correct", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        // Answer correctly
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Correct answer"));
        await checkAnswer(userEvent);

        // Assert - the group is locked down so a correct answer can't be
        // edited into looking wrong.
        expect(
            screen.queryByRole("button", {name: "Check"}),
        ).not.toBeInTheDocument();
    });

    it("disables the nested widgets once the answer is correct", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        await userEvent.click(screen.getByRole("combobox"));
        await userEvent.click(screen.getByText("Correct answer"));
        await checkAnswer(userEvent);

        // Assert
        expect(screen.getByRole("combobox")).toHaveAttribute(
            "aria-disabled",
            "true",
        );
    });

    it("should be able to be answered incorrectly", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        // Answer incorrectly
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Incorrect answer"));
        await checkAnswer(userEvent);

        // Assert
        expect(screen.queryByText("Correct!")).not.toBeInTheDocument();
        expect(screen.getByText("Keep trying")).toBeVisible();
        expect(screen.getByRole("button", {name: "Check"})).toBeVisible();
    });

    it("moves focus to the result when the answer is correct", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        // Answer correctly
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Correct answer"));
        await checkAnswer(userEvent);

        // Assert - focus moves on the next frame, after the answer bar
        // has updated.
        await waitFor(() =>
            expect(getStatusWithText("Correct!")).toHaveFocus(),
        );
    });

    it("moves focus to the result when the answer is incorrect", async () => {
        // Arrange
        renderQuestion(gradedGroupWithDropdownQuestion);

        // Act
        // Answer incorrectly
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Incorrect answer"));
        await checkAnswer(userEvent);

        // Assert - focus moves on the next frame, after the answer bar
        // has updated.
        await waitFor(() =>
            expect(getStatusWithText("Keep trying")).toHaveFocus(),
        );
    });

    it("moves focus back to the result when the answer is checked again without being changed", async () => {
        // Arrange
        // Answer incorrectly and check, which moves focus to the result.
        renderQuestion(gradedGroupWithDropdownQuestion);
        const dropdown = screen.getByRole("combobox");
        await userEvent.click(dropdown);
        await userEvent.click(screen.getByText("Incorrect answer"));
        await checkAnswer(userEvent);

        // Act
        // Check the same answer again. The result is unchanged, so focus is
        // the only thing that can announce it a second time.
        await checkAnswer(userEvent);

        // Assert - focus moves on the next frame, after the answer bar
        // has updated.
        await waitFor(() =>
            expect(getStatusWithText("Keep trying")).toHaveFocus(),
        );
    });

    it("shows why the answer could not be graded in the answer bar", async () => {
        // Arrange - only one of the four rows is categorized, which is an
        // invalid state.
        renderQuestion(question1);
        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[1],
        );

        // Act
        await checkAnswer(userEvent);

        // Assert
        expect(screen.getByRole("status")).toHaveTextContent(
            "We couldn't check your answer. Select an answer for every row.",
        );
    });

    it("should display an error if not fully answered", async () => {
        // Arrange
        renderQuestion(question1);

        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[1],
        );

        // Act
        await checkAnswer(userEvent);

        // Assert
        expect(
            screen.getByText(
                "We couldn't check your answer. Select an answer for every row.",
            ),
        ).toBeVisible();
    });

    it("keeps the Check button enabled after an invalid answer is submitted", async () => {
        // Arrange - only two of the four rows are categorized
        renderQuestion(question1);
        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[0],
        );
        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[1],
        );

        // Act
        await checkAnswer(userEvent);

        // Assert - the banner says what's missing, so the learner has to be
        // able to fix it and check again.
        expect(screen.getByRole("button", {name: "Check"})).toHaveAttribute(
            "aria-disabled",
            "false",
        );
    });

    it("clears the ungradable message when the answer changes", async () => {
        // Arrange
        renderQuestion(question1);
        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[0],
        );
        await checkAnswer(userEvent);

        // Act
        await userEvent.click(
            screen.getAllByRole("button", {name: "False"})[1],
        );

        // Assert
        expect(
            screen.queryByText(/We couldn't check your answer/),
        ).not.toBeInTheDocument();
    });

    it("expands the hint when Explain is clicked", async () => {
        // Arrange
        renderQuestion(question1);

        // Act
        await userEvent.click(screen.getByRole("button", {name: "Explain"}));
        act(() => rs.runOnlyPendingTimers());

        // Assert
        expect(
            screen.getByRole("button", {name: "Hide explanation"}),
        ).toHaveAttribute("aria-expanded", "true");
    });

    it("collapses the hint when Hide explanation is clicked", async () => {
        // Arrange
        renderQuestion(question1);
        await userEvent.click(screen.getByRole("button", {name: "Explain"}));
        act(() => rs.runOnlyPendingTimers());

        // Act
        await userEvent.click(
            screen.getByRole("button", {name: "Hide explanation"}),
        );

        // Assert
        expect(screen.getByRole("button", {name: "Explain"})).toHaveAttribute(
            "aria-expanded",
            "false",
        );
    });

    it("should show rationales when answer is correct", async () => {
        // Arrange
        renderQuestion(groupedRadioRationaleQuestion);

        // Select the correct answer: "$8$" (index 2)
        await userEvent.click(screen.getByRole("button", {name: /(Choice C)/}));

        // Act
        await checkAnswer(userEvent);

        // Assert
        expect(screen.getByText("Correct!")).toBeVisible();
        // Verify the rationale for the correct answer is shown
        expect(screen.getByText("This is the correct answer.")).toBeVisible();
    });

    it("should render TeX in the answer message", async () => {
        // Arrange
        const texMessage = "The answer is $x = 5$";
        const question = generateTestPerseusRenderer({
            content: "[[☃ graded-group 1]]",
            widgets: {
                "graded-group 1": generateGradedGroupWidget({
                    options: generateGradedGroupOptions({
                        content: "Enter 5: [[☃ numeric-input 1]]",
                        widgets: {
                            "numeric-input 1": generateNumericInputWidget({
                                options: {
                                    answers: [
                                        generateNumericInputAnswer({
                                            value: 5,
                                            status: "correct",
                                            message: texMessage,
                                        }),
                                    ],
                                    labelText: "",
                                    size: "normal",
                                    coefficient: false,
                                    textAlign: "left",
                                },
                            }),
                        },
                        images: {},
                    }),
                }),
            },
        });
        renderQuestion(question);
        const input = screen.getByRole("textbox");
        await userEvent.type(input, "5");

        // Act
        await checkAnswer(userEvent);

        // Assert
        expect(screen.queryByText(texMessage)).not.toBeInTheDocument();
        expect(screen.getByText("x = 5")).toBeInTheDocument();
    });

    it("should not show rationales when answer is incorrect", async () => {
        // Arrange
        renderQuestion(groupedRadioRationaleQuestion);

        // Select an incorrect answer: "$-8$" (index 1)
        await userEvent.click(screen.getByRole("button", {name: /(Choice B)/}));

        // Act
        await checkAnswer(userEvent);

        // Assert
        expect(screen.getByText("Keep trying")).toBeVisible();
        // Verify that rationales are not shown
        expect(
            screen.queryByText("This is not the correct answer."),
        ).not.toBeInTheDocument();
    });
    describe("when the answer can't be checked", () => {
        const unreadableAnswer = "abc";
        const unreadableAnswerErrorText =
            "We could not understand your answer. Please check your answer " +
            "for extra text or symbols.";

        const unsimplifiedHalf = "2/4";

        function generateGroupQuestion(
            content: string,
            widgets: PerseusWidgetsMap,
        ): PerseusRenderer {
            return generateTestPerseusRenderer({
                content: "[[☃ graded-group 1]]",
                widgets: {
                    "graded-group 1": generateGradedGroupWidget({
                        options: generateGradedGroupOptions({content, widgets}),
                    }),
                },
            });
        }

        function generateNumericInputExpecting(
            value: number,
            simplify: PerseusNumericInputSimplify = "optional",
        ) {
            return generateNumericInputWidget({
                options: generateNumericInputOptions({
                    answers: [
                        generateNumericInputAnswer({
                            value,
                            status: "correct",
                            simplify,
                        }),
                    ],
                }),
            });
        }

        it("shows an 'unanswered' message when a widget is left empty", async () => {
            // Arrange
            const question = generateGroupQuestion("[[☃ numeric-input 1]]", {
                "numeric-input 1": generateNumericInputExpecting(5),
            });
            renderQuestion(question);

            // Act
            await checkAnswer(userEvent);

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "The field was unanswered. Go to the field and answer it, " +
                    "then try again.",
            );
        });

        it("shows the error's text, then a follow-up sentence, when one widget has an invalid answer", async () => {
            // Arrange
            const question = generateGroupQuestion("[[☃ numeric-input 1]]", {
                "numeric-input 1": generateNumericInputExpecting(5),
            });
            renderQuestion(question);
            await userEvent.type(screen.getByRole("textbox"), unreadableAnswer);

            // Act
            await checkAnswer(userEvent);

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                `We couldn't check your answer. ${unreadableAnswerErrorText} ` +
                    "Go to the field and re-enter your answer, then try " +
                    "again.",
            );
        });

        it("shows the error's text, then a follow-up sentence, when two widgets have the same error", async () => {
            // Arrange
            const question = generateGroupQuestion(
                "[[☃ numeric-input 1]] [[☃ numeric-input 2]]",
                {
                    "numeric-input 1": generateNumericInputExpecting(5),
                    "numeric-input 2": generateNumericInputExpecting(5),
                },
            );
            renderQuestion(question);
            const [firstInput, secondInput] = screen.getAllByRole("textbox");
            await userEvent.type(firstInput, unreadableAnswer);
            await userEvent.type(secondInput, unreadableAnswer);

            // Act
            await checkAnswer(userEvent);

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                `We couldn't check your answer. ${unreadableAnswerErrorText} ` +
                    "Go to the first field and re-enter your answers, then " +
                    "try again.",
            );
        });

        it("shows an 'invalid' message, with NO error text, when two widgets have different errors", async () => {
            // Arrange
            const question = generateGroupQuestion(
                "[[☃ numeric-input 1]] [[☃ numeric-input 2]]",
                {
                    "numeric-input 1": generateNumericInputExpecting(5),
                    "numeric-input 2": generateNumericInputExpecting(
                        0.5,
                        "required",
                    ),
                },
            );
            renderQuestion(question);
            const [firstInput, secondInput] = screen.getAllByRole("textbox");
            await userEvent.type(firstInput, unreadableAnswer);
            await userEvent.type(secondInput, unsimplifiedHalf);

            // Act
            await checkAnswer(userEvent);

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "All of the fields have invalid answers. Go to the first " +
                    "field and re-enter your answers, then try again.",
            );
        });

        it("moves focus to the widget that needs attention when the message's link is activated", async () => {
            // Arrange
            const question = generateGroupQuestion(
                "[[☃ numeric-input 1]] [[☃ numeric-input 2]]",
                {
                    "numeric-input 1": generateNumericInputExpecting(5),
                    "numeric-input 2": generateNumericInputExpecting(5),
                },
            );
            renderQuestion(question);
            // The second input is left empty.
            const [firstInput, secondInput] = screen.getAllByRole("textbox");
            await userEvent.type(firstInput, "5");
            await checkAnswer(userEvent);

            // Act
            await userEvent.click(
                screen.getByRole("button", {
                    name: "Go to the unanswered field",
                }),
            );

            // Assert
            expect(secondInput).toHaveFocus();
        });

        it("moves focus to the first widget in the content's order, NOT the order of the widget definitions", async () => {
            // Arrange
            // The content shows "numeric-input 2" first. The widget
            // definitions list "numeric-input 1" first.
            const question = generateGroupQuestion(
                "[[☃ numeric-input 2]] [[☃ numeric-input 1]]",
                {
                    "numeric-input 1": generateNumericInputExpecting(5),
                    "numeric-input 2": generateNumericInputExpecting(5),
                },
            );
            renderQuestion(question);
            const firstInputInContent = screen.getAllByRole("textbox")[0];
            // Both inputs are left empty.
            await checkAnswer(userEvent);

            // Act
            await userEvent.click(
                screen.getByRole("button", {name: "Go to the first field"}),
            );

            // Assert
            expect(firstInputInContent).toHaveFocus();
        });
    });

    /**
     * GradedGroup and GradedGroupSet are only for articles,
     * so we'll test them in that environment
     */
    describe("in ArticleRenderer", () => {
        function generateArticle(): PerseusArticle {
            return [
                {
                    content: "[[☃ graded-group 1]]",
                    widgets: {
                        "graded-group 1": generateGradedGroupWidget({
                            options: {
                                title: "Test title",
                                content: "[[☃ dropdown 1]]",
                                widgets: {
                                    "dropdown 1": generateDropdownWidget({
                                        options: generateDropdownOptions({
                                            choices: [
                                                {
                                                    content: "Wrong answer",
                                                    correct: false,
                                                },
                                                {
                                                    content: "Right answer",
                                                    correct: true,
                                                },
                                            ],
                                            placeholder: "Choose an answer",
                                        }),
                                    }),
                                },
                                images: {},
                            },
                        }),
                    },
                    images: {},
                },
            ];
        }

        it("can be answered correctly", async () => {
            renderArticle(generateArticle());

            // select an option
            const dropdown = screen.getByRole("combobox");
            await userEvent.click(dropdown);
            await userEvent.click(screen.getByText("Right answer"));

            // make sure the option was selected properly
            expect(dropdown).toHaveTextContent("Right answer");

            await checkAnswer(userEvent);

            // this shows that the question was scored as expected
            expect(screen.getByText("Correct!")).toBeInTheDocument();
        });

        it("can be answered incorrectly", async () => {
            renderArticle(generateArticle());

            // select an option
            const dropdown = screen.getByRole("combobox");
            await userEvent.click(dropdown);
            await userEvent.click(screen.getByText("Wrong answer"));

            // make sure the option was selected properly
            expect(dropdown).toHaveTextContent("Wrong answer");

            await checkAnswer(userEvent);

            // this shows that the question was scored as expected
            expect(screen.getByText("Keep trying")).toBeInTheDocument();
        });
    });
});
