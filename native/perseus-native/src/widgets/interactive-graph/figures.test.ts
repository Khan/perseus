import {initializeGraphState} from "@khanacademy/perseus-graph-logic";
import {findNode, lightTheme} from "@khanacademy/perseus-graph-scene";

import {distanceToSegment, isInsidePolygon} from "./figure-parts";
import {buildFigures, canAddPoints, grabHandle} from "./figures";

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

describe("buildFigures", () => {
    it("draws a ray's arrowhead at its far end only", () => {
        // Arrange, Act
        const {scene} = figures({
            type: "ray",
            coords: [
                [0, 0],
                [5, 0],
            ],
        });

        // Assert
        expect(findNode(scene, "ray-arrow-end")).not.toBeNull();
        expect(findNode(scene, "ray-arrow-start")).toBeNull();
    });

    it("gives each line of a linear system its own handles, in the web's reading order", () => {
        // Arrange, Act
        const {handles} = figures({type: "linear-system"});

        // Assert
        expect(handles.map((h) => h.id)).toEqual([
            "line-0-point-0",
            "line-0",
            "line-0-point-1",
            "line-1-point-0",
            "line-1",
            "line-1-point-1",
        ]);
    });

    it("grabs a circle by its inside", () => {
        // Arrange
        const {handles} = figures({
            type: "circle",
            center: [0, 0],
            radius: 5,
        });

        // Act
        const handle = grabHandle(handles, [20, 20]);

        // Assert
        expect(handle?.id).toBe("circle");
    });

    it("moves a circle's radius point past the center", () => {
        // Arrange
        const {handles} = figures({
            type: "circle",
            center: [0, 0],
            radius: 1,
        });

        // Act
        const radiusPoint = handles.find((h) => h.id === "circle-radius-point");

        // Assert
        expect(radiusPoint?.keyboardMoves?.left).toEqual([-1, 0]);
    });

    it("grabs a vector's tip before its body", () => {
        // Arrange
        const {handles} = figures({
            type: "vector",
            coords: [
                [0, 0],
                [5, 0],
            ],
        });

        // Act
        const handle = grabHandle(handles, [48, 0]);

        // Assert
        expect(handle?.id).toBe("vector-tip");
    });

    it("shows an angle's measure when the graph shows angles", () => {
        // Arrange, Act
        const {scene} = figures({
            type: "angle",
            showAngles: true,
            coords: [
                [5, 0],
                [0, 0],
                [0, 5],
            ],
        });

        // Assert: a right angle is drawn as a square.
        expect(findNode(scene, "angle-measure")).toMatchObject({text: "90°"});
        expect(findNode(scene, "angle-right-angle")).not.toBeNull();
    });
});

describe("buildFigures for function graphs", () => {
    it("draws a quadratic through its three points", () => {
        // Arrange, Act
        const {scene, handles} = figures({
            type: "quadratic",
            coords: [
                [-5, 5],
                [0, -5],
                [5, 5],
            ],
        });

        // Assert
        expect(findNode(scene, "quadratic")).toMatchObject({kind: "path"});
        expect(handles.map((h) => h.id)).toEqual([
            "control-point-0",
            "control-point-1",
            "control-point-2",
        ]);
    });

    it("draws a tangent's asymptotes where it has them", () => {
        // Arrange, Act: tan(x) has asymptotes at ±π/2, ±3π/2 and ±5π/2
        // between -10 and 10.
        const {scene} = figures({
            type: "tangent",
            coords: [
                [0, 0],
                [Math.PI / 4, 1],
            ],
        });

        // Assert
        expect(findNode(scene, "tangent-asymptote-5")).not.toBeNull();
        expect(findNode(scene, "tangent-asymptote-6")).toBeNull();
    });

    it("moves an exponential's asymptote past a point in its way", () => {
        // Arrange: the asymptote is at y = -1, below a point at (0, 0)
        // where its handle would land.
        const {handles} = figures({
            type: "exponential",
            coords: [
                [0, 0],
                [2, 4],
            ],
            asymptote: -1,
        });

        // Act
        const asymptote = handles.find((h) => h.id === "asymptote");

        // Assert
        expect(asymptote?.keyboardMoves?.up).toEqual([0, 1]);
    });
});
