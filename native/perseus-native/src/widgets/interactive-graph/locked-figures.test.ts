import {
    generateIGLockedFunction,
    generateIGLockedLabel,
    generateIGLockedLine,
    generateIGLockedPoint,
    lockedFigureColors,
} from "@khanacademy/perseus-core";
import {findNode} from "@khanacademy/perseus-graph-scene";

import {BACKGROUND_COLOR} from "../../ui/theme";

import {buildLockedFigures} from "./locked-figures";

import type {GraphLayout} from "./graph-layout";

// 200px across, -10 to 10: 10px a unit, with (0, 0) at scene pixel (0, 0).
const layout: GraphLayout = {
    viewport: {
        range: [
            [-10, 10],
            [-10, 10],
        ],
        width: 200,
        height: 200,
    },
    range: [
        [-10, 10],
        [-10, 10],
    ],
    tickStep: [1, 1],
    gridStep: [1, 1],
    snapStep: [1, 1],
    markings: "graph",
    showAxisArrows: {xMin: true, xMax: true, yMin: true, yMax: true},
    showAxisTicks: {x: true, y: true},
    labels: ["$x$", "$y$"],
    labelLocation: "onAxis",
};

describe("buildLockedFigures", () => {
    it("draws an unfilled point in the background color inside its colored ring", () => {
        // Arrange, Act
        const scene = buildLockedFigures(
            [
                generateIGLockedPoint({
                    coord: [1, 2],
                    color: "red",
                    filled: false,
                }),
            ],
            layout,
        );

        // Assert
        expect(findNode(scene, "locked-0")).toMatchObject({
            kind: "circle",
            center: [10, -20],
            paint: {
                fill: BACKGROUND_COLOR,
                stroke: lockedFigureColors.red,
            },
        });
    });

    it("leaves points unclipped and clips other figures to the graph", () => {
        // Arrange, Act
        const scene = buildLockedFigures(
            [
                generateIGLockedPoint({coord: [10, 10]}),
                generateIGLockedLine({kind: "segment"}),
            ],
            layout,
        );

        // Assert
        expect(
            scene.children.map((run) =>
                run.kind === "group" ? run.clip : run.kind,
            ),
        ).toEqual([
            undefined,
            {x: -100, y: -100, width: 200, height: 200},
            // The labels.
            undefined,
        ]);
    });

    it("dashes a dashed line more widely when it's thicker", () => {
        // Arrange, Act
        const scene = buildLockedFigures(
            [
                generateIGLockedLine({
                    kind: "segment",
                    lineStyle: "dashed",
                    weight: "thick",
                }),
            ],
            layout,
        );

        // Assert
        expect(findNode(scene, "locked-0-line")).toMatchObject({
            paint: {strokeWidth: 4, dash: [16, 12]},
        });
    });

    it("plots a locked function", () => {
        // Arrange, Act
        const scene = buildLockedFigures(
            [generateIGLockedFunction({equation: "x^2"})],
            layout,
        );

        // Assert
        expect(findNode(scene, "locked-0")).toMatchObject({kind: "path"});
    });

    it("draws a label's text as math from its top left corner", () => {
        // Arrange, Act
        const scene = buildLockedFigures(
            [
                generateIGLockedLabel({
                    text: "area $A$",
                    coord: [2, 3],
                    size: "large",
                }),
            ],
            layout,
        );

        // Assert
        expect(findNode(scene, "locked-0-label-0")).toMatchObject({
            kind: "math",
            tex: "\\text{area }A",
            position: [20, -30],
            fontSize: 20,
            anchor: "start",
            baseline: "top",
        });
    });
});
