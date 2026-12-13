import {initializeGraphState} from "@khanacademy/perseus-graph-logic";
import {lightTheme} from "@khanacademy/perseus-graph-scene";

import {polygonAngles, polygonAngleText} from "./polygon-angles";

import type {PolygonGraphState} from "@khanacademy/perseus-graph-logic";
import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

const range: [[number, number], [number, number]] = [
    [-10, 10],
    [-10, 10],
];
const viewport: Viewport = {
    range,
    width: 200,
    height: 200,
};

function polygon(
    coords: Array<[number, number]>,
    showAngles: boolean,
): PolygonGraphState {
    const state = initializeGraphState({
        graph: {type: "polygon", numSides: coords.length, coords, showAngles},
        range,
        step: [1, 1],
        snapStep: [1, 1],
    });
    if (state.type !== "polygon") {
        throw new Error("expected a polygon");
    }
    return state;
}

function ids(nodes: ReadonlyArray<SceneNode>): Array<string> {
    return nodes.map((node) => node.id);
}

function labels(nodes: ReadonlyArray<SceneNode>): Array<string> {
    return nodes.flatMap((node) => (node.kind === "text" ? [node.text] : []));
}

describe("polygonAngles", () => {
    it("marks only right angles when the graph hides angles", () => {
        // Arrange
        const state = polygon(
            [
                [0, 0],
                [4, 0],
                [0, 3],
            ],
            false,
        );

        // Act
        const nodes = polygonAngles(state, viewport, lightTheme);

        // Assert
        expect(ids(nodes)).toEqual(["polygon-angle-0-right-angle"]);
    });

    it("draws an arc and a measure at every vertex when showing angles", () => {
        // Arrange
        const state = polygon(
            [
                [0, 0],
                [4, 0],
                [0, 4],
            ],
            true,
        );

        // Act
        const nodes = polygonAngles(state, viewport, lightTheme);

        // Assert
        expect(ids(nodes)).toEqual([
            "polygon-angle-0-right-angle",
            "polygon-angle-0-label",
            "polygon-angle-1-arc",
            "polygon-angle-1-label",
            "polygon-angle-2-arc",
            "polygon-angle-2-label",
        ]);
        expect(labels(nodes)).toEqual(["90°", "45°", "45°"]);
    });

    it("measures a concave vertex's reflex angle", () => {
        // Arrange: an arrowhead, dented in at (0, 2).
        const state = polygon(
            [
                [0, 0],
                [4, 4],
                [0, 2],
                [-4, 4],
            ],
            true,
        );

        // Act
        const nodes = polygonAngles(state, viewport, lightTheme);

        // Assert
        const total = labels(nodes)
            .map((text) => parseFloat(text.replace("≈ ", "")))
            .reduce((sum, n) => sum + n, 0);
        expect(total).toBeCloseTo(360, 0);
        expect(labels(nodes)[2]).toBe("≈ 233.1°");
    });
});

describe("polygonAngleText", () => {
    it("rounds to whole degrees when snapping to angles", () => {
        // Arrange, Act, Assert
        expect(polygonAngleText(36.87, "angles")).toBe("37°");
    });

    it("rounds to tenths, marked approximate, otherwise", () => {
        // Arrange, Act, Assert
        expect(polygonAngleText(36.87, "grid")).toBe("≈ 36.9°");
        expect(polygonAngleText(90.0001, "grid")).toBe("90°");
    });
});
