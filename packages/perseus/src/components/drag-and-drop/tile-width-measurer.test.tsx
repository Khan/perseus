import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";
import * as React from "react";

import * as Dependencies from "../../dependencies";
import {testDependencies} from "../../testing/test-dependencies";

import {stubTileMeasurement} from "./__testutils__/stub-tile-measurement";
import TileWidthMeasurer from "./tile-width-measurer";

import type {PerseusAnswerTile} from "@khanacademy/perseus-core";

const tiles: Array<PerseusAnswerTile> = [
    {id: "tile-1", content: "Banana", label: "Banana"},
    {id: "tile-2", content: "Kiwi", label: "Kiwi"},
];

describe("TileWidthMeasurer", () => {
    beforeEach(() => {
        // Each tile copy renders its content through a Renderer, which
        // reads Perseus's dependencies. These tests render the measurer
        // directly (not through renderQuestion) so nothing else sets
        // them up.
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    // TODO(PER-4814): Consider moving to Playwright or Chromatic
    it("reports the column's width, rounded up", () => {
        // Arrange
        const {reportTileWidth} = stubTileMeasurement();
        const onWidthChange = rs.fn();
        render(
            <TileWidthMeasurer tiles={tiles} onWidthChange={onWidthChange} />,
        );

        // Act
        reportTileWidth(120.4);

        // Assert
        expect(onWidthChange).toHaveBeenLastCalledWith(121);
    });

    // TODO(PER-4814): Consider moving to Playwright or Chromatic
    it("reports undefined while the tiles are hidden", () => {
        // Arrange
        const {reportTileWidth} = stubTileMeasurement();
        const onWidthChange = rs.fn();
        render(
            <TileWidthMeasurer tiles={tiles} onWidthChange={onWidthChange} />,
        );

        // Act
        // A column inside a hidden container (e.g. `display: none`)
        // measures 0 wide.
        reportTileWidth(0);

        // Assert
        // TileWidthMeasurer calls `onWidthChange` with `undefined` when it
        // measures 0 wide, since 0 means the tiles are hidden, not that
        // they have no width.
        expect(onWidthChange).toHaveBeenLastCalledWith(undefined);
    });

    // TODO(PER-4814): Consider moving to Playwright or Chromatic
    it("reports the new width when the column resizes", () => {
        // Arrange
        const {reportTileWidth} = stubTileMeasurement();
        const onWidthChange = rs.fn();
        render(
            <TileWidthMeasurer tiles={tiles} onWidthChange={onWidthChange} />,
        );
        reportTileWidth(50);

        // Act
        reportTileWidth(200);

        // Assert
        expect(onWidthChange).toHaveBeenLastCalledWith(200);
    });

    it("reports to the latest callback after a re-render", () => {
        // Arrange
        const {reportTileWidth} = stubTileMeasurement();
        const firstCallback = rs.fn();
        const latestCallback = rs.fn();
        const {rerender} = render(
            <TileWidthMeasurer tiles={tiles} onWidthChange={firstCallback} />,
        );
        rerender(
            <TileWidthMeasurer tiles={tiles} onWidthChange={latestCallback} />,
        );

        // Act
        reportTileWidth(80);

        // Assert
        expect(latestCallback).toHaveBeenCalledWith(80);
        expect(firstCallback).not.toHaveBeenCalled();
    });

    it("stops observing when it unmounts", () => {
        // Arrange
        const {isObserving} = stubTileMeasurement();
        const {unmount} = render(
            <TileWidthMeasurer tiles={tiles} onWidthChange={rs.fn()} />,
        );

        // Act
        unmount();

        // Assert
        expect(isObserving()).toBe(false);
    });

    it("hides the tile copies' menu buttons from assistive tech", () => {
        // Arrange, Act
        render(<TileWidthMeasurer tiles={tiles} onWidthChange={rs.fn()} />);

        // Assert
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});
