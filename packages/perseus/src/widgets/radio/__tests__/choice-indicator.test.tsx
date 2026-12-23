import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {describe, it} from "@rstest/core";
import {act, render, screen} from "@testing-library/react";
import * as React from "react";

import Indicator from "../choice-indicator";

import type {IndicatorContent} from "../choice-indicator";
import type {MockInstance, Mock} from "@rstest/core";

const indicatorContent: IndicatorContent = {
    visible: "A",
    screenReader: "Choice A",
};

describe("Radio widget choice indicator", () => {
    let iconMock: MockInstance;
    let mockClickHandler: Mock;
    let buttonRef: React.Ref<HTMLButtonElement>;

    beforeEach(() => {
        // @ts-expect-error TS2769: No overload matches this call.
        iconMock = rs.spyOn(PhosphorIcon, "render");
        mockClickHandler = rs.fn();
        buttonRef = React.createRef<HTMLButtonElement>();
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    describe("content", () => {
        it(`renders WITHOUT any icons when indicator is checked and NOT in review mode`, async () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={indicatorContent}
                    updateChecked={mockClickHandler}
                />,
            );
            expect(iconMock).toHaveBeenCalledTimes(0);
            expect(screen.getByRole("button").innerHTML).toBe("<span>A</span>");
        });

        it(`renders WITHOUT any icons when indicator is checked and review mode is NOT valid`, async () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={indicatorContent}
                    showCorrectness={undefined}
                    updateChecked={mockClickHandler}
                />,
            );
            expect(iconMock).toHaveBeenCalledTimes(0);
            expect(screen.getByRole("button").innerHTML).toBe("<span>A</span>");
        });

        it.each(["correct", "wrong"] as const)(
            "renders WITHOUT any icons when in review mode (%s) and indicator is NOT checked",
            async (correctness) => {
                render(
                    <Indicator
                        buttonRef={buttonRef}
                        checked={false}
                        shape="circle"
                        content={indicatorContent}
                        showCorrectness={correctness}
                        updateChecked={mockClickHandler}
                    />,
                );
                expect(iconMock).toHaveBeenCalledTimes(0);
                expect(screen.getByRole("button").innerHTML).toBe(
                    "<span>A</span>",
                );
            },
        );

        it(`renders with a CHECKMARK icon when in review mode and is CORRECT (and indicator is checked)`, async () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={indicatorContent}
                    showCorrectness="correct"
                    updateChecked={mockClickHandler}
                />,
            );
            expect(iconMock).toHaveBeenCalledTimes(1);
            expect(iconMock.mock.calls[0][0].icon).toBe("check-bold.svg");
            const buttonIcon = screen
                .getByRole("button")
                // eslint-disable-next-line testing-library/no-node-access
                .querySelector(".icon");
            expect(buttonIcon).toBeInTheDocument();
        });

        it(`renders with a MINUS-CIRCLE icon when in review mode and is WRONG (and indicator is checked)`, async () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={indicatorContent}
                    showCorrectness="wrong"
                    updateChecked={mockClickHandler}
                />,
            );
            expect(iconMock).toHaveBeenCalledTimes(1);
            expect(iconMock.mock.calls[0][0].icon).toBe(
                "minus-circle-bold.svg",
            );
            const buttonIcon = screen
                .getByRole("button")
                // eslint-disable-next-line testing-library/no-node-access
                .querySelector(".icon");
            expect(buttonIcon).toBeInTheDocument();
        });

        it("only includes the aria label when no other aria information is provided", () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={indicatorContent}
                    showCorrectness="wrong"
                    updateChecked={mockClickHandler}
                />,
            );
            const indicator = screen.getByRole("button");
            expect(indicator).toHaveAttribute("aria-label", "Choice A");
            expect(indicator).not.toHaveAttribute("aria-labelledby");
            expect(indicator).not.toHaveAttribute("aria-describedby");
        });

        it("names itself from its aria-label and the given labelledBy element", () => {
            // Arrange
            const contentWithLabel: IndicatorContent = {
                ...indicatorContent,
                labelledBy: "choice-content",
            };

            // Act
            render(
                <>
                    <span id="choice-content">Ten apples</span>
                    <Indicator
                        buttonRef={buttonRef}
                        checked={true}
                        shape="circle"
                        content={contentWithLabel}
                        showCorrectness="wrong"
                        updateChecked={mockClickHandler}
                    />
                </>,
            );

            // Assert
            const indicator = screen.getByRole("button");
            expect(indicator).toHaveAccessibleName("Choice A Ten apples");
            expect(indicator).not.toHaveAttribute("aria-describedby");
        });

        it("also includes any aria-describedby information when provided", () => {
            const contentWithLabel: IndicatorContent = {
                ...indicatorContent,
                describedBy: ":zot:",
            };
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={true}
                    shape="circle"
                    content={contentWithLabel}
                    showCorrectness="wrong"
                    updateChecked={mockClickHandler}
                />,
            );
            const indicator = screen.getByRole("button");
            expect(indicator).toHaveAttribute("aria-label", "Choice A");
            expect(indicator).not.toHaveAttribute("aria-labelledby");
            expect(indicator).toHaveAttribute("aria-describedby", ":zot:");
        });
    });

    describe("styling options", () => {
        it.each(["circle", "square"] as const)("renders as a %s", (shape) => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={false}
                    shape={shape}
                    content={indicatorContent}
                    updateChecked={mockClickHandler}
                />,
            );
            const classes = Array.from(screen.getByRole("button").classList);
            expect(classes).toContain(`${shape}-shape`);
        });
    });

    describe("click handling", () => {
        it("executes the supplied click handler when NOT in review mode", () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={false}
                    shape="circle"
                    content={indicatorContent}
                    updateChecked={mockClickHandler}
                />,
            );
            act(() => {
                screen.getByRole("button").click();
            });
            expect(mockClickHandler).toHaveBeenCalledTimes(1);
        });

        it("does NOT execute the supplied click handler when in review mode", () => {
            render(
                <Indicator
                    buttonRef={buttonRef}
                    checked={false}
                    shape="circle"
                    content={indicatorContent}
                    showCorrectness="correct"
                    updateChecked={mockClickHandler}
                />,
            );
            act(() => {
                screen.getByRole("button").click();
            });
            expect(mockClickHandler).toHaveBeenCalledTimes(0);
        });

        it.each<any>`
            checked  | expected
            ${true}  | ${false}
            ${false} | ${true}
        `(
            "passes '$expected' to the click handler when 'checked' attribute is '$checked'",
            (args) => {
                // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                const {checked, expected} = args as {
                    checked: boolean;
                    expected: boolean;
                };
                render(
                    <Indicator
                        buttonRef={buttonRef}
                        checked={checked}
                        shape="circle"
                        content={indicatorContent}
                        updateChecked={mockClickHandler}
                    />,
                );
                act(() => {
                    screen.getByRole("button").click();
                });
                expect(mockClickHandler).toHaveBeenCalledWith(expected);
            },
        );
    });
});
