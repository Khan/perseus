import {
    generateRadioChoice,
    generateRadioOptions,
} from "@khanacademy/perseus-core";
import {describe, expect, it, beforeEach, afterEach, rs} from "@rstest/core";
import {act, render, screen} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import * as Dependencies from "../../../dependencies";
import {ApiOptions} from "../../../perseus-api";
import {testDependencies} from "../../../testing/test-dependencies";
import {containerSizeClass} from "../../../util/sizing-utils";
import Radio from "../radio-widget";

import type {WidgetProps} from "../../../types";
import type {RadioChoiceWithMetadata, RadioProps} from "../radio-widget";
import type {
    PerseusRadioWidgetOptions,
    PerseusRadioUserInput,
} from "@khanacademy/perseus-core";
import type {LinterContextProps} from "@khanacademy/perseus-linter";

const baseOptions = generateRadioOptions({
    numCorrect: 1,
    choices: [
        generateRadioChoice("A", {id: "choice-1"}),
        generateRadioChoice("B", {id: "choice-2", correct: true}),
    ],
});

const baseChoices: RadioChoiceWithMetadata[] = baseOptions.choices.map(
    (choice, index) => ({
        ...choice,
        originalIndex: index,
    }),
);

const baseChoiceStates = [
    {
        selected: false,
    },
    {
        selected: false,
    },
];

const baseLinterContext: LinterContextProps = {
    contentType: "radio",
    highlightLint: false,
    stack: [],
};

const getBaseOptions = (overrides?: Partial<RadioProps>): RadioProps => ({
    numCorrect: baseOptions.numCorrect ?? 0,
    hasNoneOfTheAbove: baseOptions.hasNoneOfTheAbove,
    multipleSelect: baseOptions.multipleSelect,
    countChoices: baseOptions.countChoices,
    deselectEnabled: baseOptions.deselectEnabled,
    choices: baseChoices,
    choiceStates: baseChoiceStates,
    randomize: false,
    ...overrides,
});

const getBaseProps = (
    overrides?: Partial<
        WidgetProps<
            RadioProps,
            PerseusRadioUserInput,
            PerseusRadioWidgetOptions
        >
    >,
): WidgetProps<
    RadioProps,
    PerseusRadioUserInput,
    PerseusRadioWidgetOptions
> => ({
    options: getBaseOptions(),
    trackInteraction: rs.fn(),
    widgetId: "radio-1",
    widgetIndex: 0,
    alignment: null,
    static: false,
    problemNum: 0,
    apiOptions: ApiOptions.defaults,
    onFocus: rs.fn(),
    onBlur: rs.fn(),
    findWidgets: () => [],
    reviewMode: false,
    isScorable: false,
    showSolutions: "none",
    handleUserInput: rs.fn(),
    userInput: {selectedChoiceIds: []},
    linterContext: baseLinterContext,
    containerSizeClass: containerSizeClass.MEDIUM,
    ...overrides,
});

describe("Radio widget", () => {
    let userEvent: ReturnType<typeof userEventLib.setup>;

    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    it("calls handleUserInput with the selected choice ID when a choice is clicked", async () => {
        // Arrange
        const handleUserInput = rs.fn();
        const props = getBaseProps({handleUserInput});

        // Act
        render(<Radio {...props} />);
        const buttons = screen.getAllByRole("button");
        await userEvent.click(buttons[1]);

        // Assert
        expect(handleUserInput).toHaveBeenCalledWith({
            selectedChoiceIds: ["choice-2"],
        });
    });

    // This tests a production bug where widget state can become misaligned during
    // content updates or partial state restoration, causing the choiceStates array
    // to have a different length than the choices array
    it("handles mismatched choiceStates and choices array lengths without crashing", async () => {
        // Arrange
        const handleUserInput = rs.fn();
        const props = getBaseProps({
            handleUserInput,
            // Only 1 state for 2 choices
            options: getBaseOptions({
                choiceStates: baseChoiceStates.slice(0, 1),
            }),
        });
        render(<Radio {...props} />);

        // Act & Assert - First click (choice with existing state)
        const buttons = screen.getAllByRole("button");
        await expect(userEvent.click(buttons[0])).resolves.not.toThrow();

        expect(handleUserInput).toHaveBeenCalledWith({
            selectedChoiceIds: ["choice-1"],
        });

        // Reset for next assertion
        handleUserInput.mockClear();

        // Act & Assert - Second click (choice without state)
        // This should work without throwing even though there's no choiceState for index 1
        await expect(userEvent.click(buttons[1])).resolves.not.toThrow();

        // In single-select mode, clicking button 2 deselects button 1 and selects button 2
        expect(handleUserInput).toHaveBeenCalledWith({
            selectedChoiceIds: ["choice-2"],
        });
    });
});

describe("required state", () => {
    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    it("labels the choices as required when scorable and interactive", () => {
        // Arrange, Act
        render(<Radio {...getBaseProps({isScorable: true})} />);

        // Assert
        expect(screen.getByRole("list", {name: /required/i})).toBeTruthy();
    });

    it("does not label the choices as required when not scorable", () => {
        // Arrange, Act
        render(<Radio {...getBaseProps({isScorable: false})} />);

        // Assert
        expect(screen.queryByRole("list", {name: /required/i})).toBeNull();
    });

    it("does not label the choices as required in review mode", () => {
        // Arrange, Act
        render(
            <Radio {...getBaseProps({isScorable: true, reviewMode: true})} />,
        );

        // Assert
        expect(screen.queryByRole("list", {name: /required/i})).toBeNull();
    });

    it("does not label the choices as required when static", () => {
        // Arrange, Act
        render(<Radio {...getBaseProps({isScorable: true, static: true})} />);

        // Assert
        expect(screen.queryByRole("list", {name: /required/i})).toBeNull();
    });

    it("does not label the choices as required when read-only", () => {
        // Arrange, Act
        render(
            <Radio
                {...getBaseProps({
                    isScorable: true,
                    apiOptions: {...ApiOptions.defaults, readOnly: true},
                })}
            />,
        );

        // Assert
        expect(screen.queryByRole("list", {name: /required/i})).toBeNull();
    });
});

describe("focus", () => {
    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    it("moves focus to the first choice's button", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        render(<Radio ref={radioRef} {...getBaseProps()} />);
        const [firstChoiceButton] = screen.getAllByRole("button");

        // Act
        act(() => {
            radioRef.current?.focus();
        });

        // Assert
        expect(firstChoiceButton).toHaveFocus();
    });

    it("returns true when it successfully moves focus to the first choice's button", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        render(<Radio ref={radioRef} {...getBaseProps()} />);

        // Act
        let didFocus: boolean | undefined;
        act(() => {
            didFocus = radioRef.current?.focus();
        });

        // Assert
        expect(didFocus).toBe(true);
    });

    it("does NOT move focus when the widget is static", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        render(<Radio ref={radioRef} {...getBaseProps({static: true})} />);
        const [firstChoiceButton] = screen.getAllByRole("button");

        // Act
        act(() => {
            radioRef.current?.focus();
        });

        // Assert
        expect(firstChoiceButton).not.toHaveFocus();
    });

    it("returns false when the widget is static", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        render(<Radio ref={radioRef} {...getBaseProps({static: true})} />);

        // Act
        let didFocus: boolean | undefined;
        act(() => {
            didFocus = radioRef.current?.focus();
        });

        // Assert
        expect(didFocus).toBe(false);
    });

    it("does NOT move focus when the widget is read-only", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        const readOnlyApiOptions = {...ApiOptions.defaults, readOnly: true};
        render(
            <Radio
                ref={radioRef}
                {...getBaseProps({apiOptions: readOnlyApiOptions})}
            />,
        );
        const [firstChoiceButton] = screen.getAllByRole("button");

        // Act
        act(() => {
            radioRef.current?.focus();
        });

        // Assert
        expect(firstChoiceButton).not.toHaveFocus();
    });

    it("returns false when the widget is read-only", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        const readOnlyApiOptions = {...ApiOptions.defaults, readOnly: true};
        render(
            <Radio
                ref={radioRef}
                {...getBaseProps({apiOptions: readOnlyApiOptions})}
            />,
        );

        // Act
        let didFocus: boolean | undefined;
        act(() => {
            didFocus = radioRef.current?.focus();
        });

        // Assert
        expect(didFocus).toBe(false);
    });

    it("returns false when the widget has no choices", () => {
        // Arrange
        const radioRef = React.createRef<Radio>();
        const optionsWithNoChoices = getBaseOptions({
            choices: [],
            choiceStates: [],
        });
        render(
            <Radio
                ref={radioRef}
                {...getBaseProps({options: optionsWithNoChoices})}
            />,
        );

        // Act
        let didFocus: boolean | undefined;
        act(() => {
            didFocus = radioRef.current?.focus();
        });

        // Assert
        expect(didFocus).toBe(false);
    });
});
