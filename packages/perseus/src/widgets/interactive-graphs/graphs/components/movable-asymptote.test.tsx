import {render, screen} from "@testing-library/react";
import * as React from "react";

import {GraphView} from "../../graph-scene/index";
import * as UseDraggableModule from "../use-draggable";

import {MovableAsymptote} from "./movable-asymptote";

import type {MockInstance} from "@rstest/core";

const defaultProps = {
    // eslint-disable-next-line no-restricted-syntax
    start: [-100, 0] as [number, number],
    // eslint-disable-next-line no-restricted-syntax
    end: [100, 0] as [number, number],
    // eslint-disable-next-line no-restricted-syntax
    mid: [0, 0] as [number, number],
    // eslint-disable-next-line no-restricted-syntax
    point: [-10, 0] as [number, number],
    onMove: rs.fn(),
    orientation: "horizontal" as const,
    ariaLabel:
        "Horizontal asymptote at y equals 0. Use up and down arrow keys to move.",
};

describe("MovableAsymptote", () => {
    let useDraggable: MockInstance;

    beforeEach(() => {
        useDraggable = rs
            .spyOn(UseDraggableModule, "useDraggable")
            .mockReturnValue({dragging: false});
    });

    it("renders with the correct aria-label", () => {
        // Arrange, Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote {...defaultProps} />
            </GraphView>,
        );

        // Assert
        expect(
            screen.getByRole("button", {name: defaultProps.ariaLabel}),
        ).toBeInTheDocument();
    });

    it("renders with data-testid on the root group", () => {
        // Arrange, Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote {...defaultProps} />
            </GraphView>,
        );

        // Assert
        expect(screen.getByTestId("movable-asymptote")).toBeInTheDocument();
    });

    it("adds movable-dragging class to the visible line when dragging", () => {
        // Arrange
        useDraggable.mockReturnValue({dragging: true});

        // Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote {...defaultProps} />
            </GraphView>,
        );

        // Assert
        expect(screen.getByTestId("movable-asymptote__line")).toHaveClass(
            "movable-dragging",
        );
    });

    it("does not add movable-dragging class when not dragging", () => {
        // Arrange, Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote {...defaultProps} />
            </GraphView>,
        );

        // Assert
        expect(screen.getByTestId("movable-asymptote__line")).not.toHaveClass(
            "movable-dragging",
        );
    });

    it("focuses the asymptote group when a drag starts so focus leaves any previously-focused element", () => {
        // Arrange — simulate a touch drag in progress (matches mobile, where
        // the group does not receive focus naturally from touch input).
        useDraggable.mockReturnValue({dragging: true});

        // Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote {...defaultProps} />
            </GraphView>,
        );

        // Assert
        expect(screen.getByTestId("movable-asymptote")).toHaveFocus();
    });

    it("renders the same structure for vertical orientation", () => {
        // Arrange, Act
        render(
            <GraphView width={200} height={200}>
                <MovableAsymptote
                    {...defaultProps}
                    start={[0, -100]}
                    end={[0, 100]}
                    orientation="vertical"
                    ariaLabel="Vertical asymptote at x equals 0."
                />
            </GraphView>,
        );

        // Assert — same interactive structure regardless of orientation
        expect(
            screen.getByRole("button", {
                name: "Vertical asymptote at x equals 0.",
            }),
        ).toBeInTheDocument();
        expect(
            screen.getByTestId("movable-asymptote__line"),
        ).toBeInTheDocument();
    });
});
