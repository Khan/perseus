import {beforeEach, describe, it} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import {PerseusI18nContextProvider} from "../../components/i18n-context";
import {setDependencies} from "../../dependencies";
import {ApiOptions} from "../../perseus-api";
import {mockStrings} from "../../strings";
import {testDependencies} from "../../testing/test-dependencies";

import GradedGroupAnswerBar from "./graded-group-answer-bar";

import type {InvalidMessageContent} from "./graded-group-answer-bar";
import type {MessageKeyAndTarget} from "./invalid-state-message";
import type {PerseusStrings} from "../../strings";
import type {UserEvent} from "@testing-library/user-event";

// A message whose link goes to a widget that can take focus. Its text is
// "The field was unanswered. Go to the field and answer it, then try again."
// and its link text is "Go to the field".
const messageWithFocusableTarget: MessageKeyAndTarget = {
    messageKey: "unansweredFieldSole",
    targetWidgetId: "numeric-input 1",
    canFocusTarget: true,
};

// The same message, for a widget that can't take focus.
const messageWithUnfocusableTarget: MessageKeyAndTarget = {
    ...messageWithFocusableTarget,
    canFocusTarget: false,
};

// The sentence shown after the explanation of an error code. Its text is
// "Go to the field and re-enter your answer, then try again."
const followUpMessage: MessageKeyAndTarget = {
    messageKey: "followUpFieldSole",
    targetWidgetId: "numeric-input 1",
    canFocusTarget: true,
};

type RenderOptions = {
    onFocusWidget?: (widgetId: string) => void;
    // Replaces the strings the answer bar reads its messages from.
    strings?: PerseusStrings;
};

/**
 * Renders the answer bar in its "invalid" state, which is the state that
 * shows the invalid message.
 */
function renderInvalidAnswerBar(
    invalidMessageContent: InvalidMessageContent | null,
    {onFocusWidget = () => {}, strings = mockStrings}: RenderOptions = {},
) {
    // The `Renderer` that shows an error code's text reads these.
    setDependencies(testDependencies);

    return render(
        <PerseusI18nContextProvider strings={strings} locale="en">
            <GradedGroupAnswerBar
                answerBarState="invalid"
                apiOptions={ApiOptions.defaults}
                invalidMessageContent={invalidMessageContent}
                onCheckAnswer={() => {}}
                onFocusWidget={onFocusWidget}
            />
        </PerseusI18nContextProvider>,
    );
}

describe("GradedGroupAnswerBar", () => {
    let userEvent: UserEvent;

    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });
    });

    describe("invalid message text", () => {
        it("renders the message's link and surrounding text as one sentence", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithFocusableTarget,
            });

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "The field was unanswered. Go to the field and answer it, " +
                    "then try again.",
            );
        });

        it("renders the error code's text before the message, separated by a space", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: "We couldn't check your answer. Add a percent.",
                messageKeyAndTarget: followUpMessage,
            });

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "We couldn't check your answer. Add a percent. Go to the " +
                    "field and re-enter your answer, then try again.",
            );
        });

        it("renders only the error code's text when there is no message", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: "We couldn't check your answer. Add a percent.",
                messageKeyAndTarget: null,
            });

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "We couldn't check your answer. Add a percent.",
            );
        });

        it("renders the generic text when there is no error code text and no message", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: null,
            });

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "We couldn't check your answer.",
            );
        });

        it("renders no text when it is given no invalid message content", () => {
            // Arrange, Act
            renderInvalidAnswerBar(null);

            // Assert
            expect(screen.getByRole("status")).toBeEmptyDOMElement();
        });
    });

    describe("invalid message link", () => {
        it("renders the link text as a button", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithFocusableTarget,
            });

            // Assert
            expect(
                screen.getByRole("button", {name: "Go to the field"}),
            ).toBeInTheDocument();
        });

        it("renders the message with NO button when the target can't take focus", () => {
            // Arrange, Act
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithUnfocusableTarget,
            });

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "The field was unanswered. Go to the field and answer it, " +
                    "then try again.",
            );
            expect(
                screen.queryByRole("button", {name: "Go to the field"}),
            ).not.toBeInTheDocument();
        });

        it("renders the message with NO button when its string has no link markers", () => {
            // Arrange
            const stringsWithNoLinkMarkers: PerseusStrings = {
                ...mockStrings,
                unansweredFieldSole: () => "The field was unanswered.",
            };

            // Act
            renderInvalidAnswerBar(
                {
                    errorCodeText: null,
                    messageKeyAndTarget: messageWithFocusableTarget,
                },
                {strings: stringsWithNoLinkMarkers},
            );

            // Assert
            expect(screen.getByRole("status").textContent).toBe(
                "The field was unanswered.",
            );
            // The "Check" button is the only button.
            expect(screen.getAllByRole("button")).toHaveLength(1);
        });

        it("does NOT change the page's URL when the button is clicked", async () => {
            // Arrange
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithFocusableTarget,
            });
            window.history.replaceState(null, "", "/");
            const urlBeforeClick = window.location.href;

            // Act
            await userEvent.click(
                screen.getByRole("button", {name: "Go to the field"}),
            );

            // Assert
            expect(window.location.href).toBe(urlBeforeClick);
        });

        it("calls onFocusWidget with the target widget's ID when the button is clicked", async () => {
            // Arrange
            const onFocusWidget = rs.fn();
            renderInvalidAnswerBar(
                {
                    errorCodeText: null,
                    messageKeyAndTarget: messageWithFocusableTarget,
                },
                {onFocusWidget},
            );

            // Act
            await userEvent.click(
                screen.getByRole("button", {name: "Go to the field"}),
            );

            // Assert
            expect(onFocusWidget).toHaveBeenCalledExactlyOnceWith(
                "numeric-input 1",
            );
        });

        it("calls onFocusWidget with the target widget's ID when Enter key is pressed on the button", async () => {
            // Arrange
            const onFocusWidget = rs.fn();
            renderInvalidAnswerBar(
                {
                    errorCodeText: null,
                    messageKeyAndTarget: messageWithFocusableTarget,
                },
                {onFocusWidget},
            );
            act(() =>
                screen.getByRole("button", {name: "Go to the field"}).focus(),
            );

            // Act
            await userEvent.keyboard("{Enter}");

            // Assert
            expect(onFocusWidget).toHaveBeenCalledExactlyOnceWith(
                "numeric-input 1",
            );
        });

        it("calls onFocusWidget with the target widget's ID when Space key is pressed on the button", async () => {
            // Arrange
            const onFocusWidget = rs.fn();
            renderInvalidAnswerBar(
                {
                    errorCodeText: null,
                    messageKeyAndTarget: messageWithFocusableTarget,
                },
                {onFocusWidget},
            );
            act(() =>
                screen.getByRole("button", {name: "Go to the field"}).focus(),
            );

            // Act
            await userEvent.keyboard(" ");

            // Assert
            expect(onFocusWidget).toHaveBeenCalledExactlyOnceWith(
                "numeric-input 1",
            );
        });

        it("does NOT call onFocusWidget when another key is pressed on the button", async () => {
            // Arrange
            const onFocusWidget = rs.fn();
            renderInvalidAnswerBar(
                {
                    errorCodeText: null,
                    messageKeyAndTarget: messageWithFocusableTarget,
                },
                {onFocusWidget},
            );
            act(() =>
                screen.getByRole("button", {name: "Go to the field"}).focus(),
            );

            // Act
            await userEvent.keyboard("a");

            // Assert
            expect(onFocusWidget).not.toHaveBeenCalled();
        });

        it("prevents the default action (page scrolling) when pressing Space key on the button", () => {
            // Arrange
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithFocusableTarget,
            });
            const button = screen.getByRole("button", {
                name: "Go to the field",
            });

            // Act
            // `fireEvent` returns false when the event's default action was
            // prevented. `userEvent` doesn't report that.
            // eslint-disable-next-line testing-library/prefer-user-event
            const wasDefaultAllowed = fireEvent.keyDown(button, {key: " "});

            // Assert
            expect(wasDefaultAllowed).toBe(false);
        });

        it("does NOT prevent the default action of pressing another key on the button", () => {
            // Arrange
            renderInvalidAnswerBar({
                errorCodeText: null,
                messageKeyAndTarget: messageWithFocusableTarget,
            });
            const button = screen.getByRole("button", {
                name: "Go to the field",
            });

            // Act
            // eslint-disable-next-line testing-library/prefer-user-event
            const wasDefaultAllowed = fireEvent.keyDown(button, {key: "a"});

            // Assert
            expect(wasDefaultAllowed).toBe(true);
        });
    });
});
