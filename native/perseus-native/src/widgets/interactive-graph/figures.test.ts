import {initializeGraphState} from "@khanacademy/perseus-graph-logic";
import {lightTheme} from "@khanacademy/perseus-graph-scene";

import {
    buildFigures,
    canAddPoints,
    distanceToSegment,
    grabHandle,
    isInsidePolygon,
} from "./figures";

import type {GraphLayout} from "./graph-layout";
import type {PerseusGraphType} from "@khanacademy/perseus-core";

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

function figures(graph: PerseusGraphType) {
    const state = initializeGraphState({
        graph,
        range: layout.range,
        step: layout.tickStep,
        snapStep: layout.snapStep,
    });
    return {
        state,
        ...buildFigures(state, layout, {
            theme: lightTheme,
            activeHandle: null,
            disabled: false,
        }),
    };
}

describe("distanceToSegment", () => {
    it("measures to the nearest point on the segment, ends included", () => {
        // Arrange, Act, Assert
        expect(distanceToSegment([5, 3], [0, 0], [10, 0])).toBe(3);
        expect(distanceToSegment([13, 4], [0, 0], [10, 0])).toBe(5);
    });
});

describe("isInsidePolygon", () => {
    it("tells inside from outside", () => {
        // Arrange
        const square: Array<[number, number]> = [
            [0, 0],
            [10, 0],
            [10, 10],
            [0, 10],
        ];

        // Act, Assert
        expect(isInsidePolygon([5, 5], square)).toBe(true);
        expect(isInsidePolygon([15, 5], square)).toBe(false);
    });
});

describe("grabHandle", () => {
    it("grabs a segment's endpoint before the segment under it", () => {
        // Arrange
        const {handles} = figures({
            type: "segment",
            coords: [
                [
                    [-5, 0],
                    [5, 0],
                ],
            ],
        });

        // Act
        const handle = grabHandle(handles, [48, 0]);

        // Assert
        expect(handle?.id).toBe("segment-0-point-1");
    });

    it("grabs the segment between its endpoints", () => {
        // Arrange
        const {handles} = figures({
            type: "segment",
            coords: [
                [
                    [-5, 0],
                    [5, 0],
                ],
            ],
        });

        // Act
        const handle = grabHandle(handles, [0, 3]);

        // Assert
        expect(handle?.id).toBe("segment-0");
    });

    it("grabs a polygon by its inside", () => {
        // Arrange
        const {handles} = figures({
            type: "polygon",
            numSides: 3,
            coords: [
                [-8, -8],
                [8, -8],
                [0, 8],
            ],
        });

        // Act
        const handle = grabHandle(handles, [0, 20]);

        // Assert
        expect(handle?.id).toBe("polygon");
    });

    it("grabs nothing far from every handle", () => {
        // Arrange
        const {handles} = figures({type: "point", coords: [[0, 0]]});

        // Act, Assert
        expect(grabHandle(handles, [80, 80])).toBeNull();
    });
});

describe("canAddPoints", () => {
    it("lets an unlimited point graph take more points", () => {
        // Arrange, Act
        const {state} = figures({type: "point", numPoints: "unlimited"});

        // Assert
        expect(canAddPoints(state)).toBe(true);
    });

    it("doesn't add points to a graph with a set number", () => {
        // Arrange, Act
        const {state} = figures({type: "point", numPoints: 2});

        // Assert
        expect(canAddPoints(state)).toBe(false);
    });
});
