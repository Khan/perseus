import {
    actions,
    initializeGraphState,
    interactiveGraphReducer,
    mafsStateToInteractiveGraph,
} from "@khanacademy/perseus-graph-logic";

import type {PerseusGraphType} from "@khanacademy/perseus-core";

// perseus-graph-logic is the web widget's own reducer and state, moved out
// of its React code. This checks it loads and runs here, outside a browser.
describe("perseus-graph-logic in Perseus Native", () => {
    it("moves a point on a point graph and reports the user input", () => {
        // Arrange
        const graph: PerseusGraphType = {
            type: "point",
            numPoints: 1,
            coords: [[0, 0]],
        };
        const state = initializeGraphState({
            graph,
            range: [
                [-4, 4],
                [-4, 4],
            ],
            step: [1, 1],
            snapStep: [0.5, 0.5],
        });

        // Act
        const moved = interactiveGraphReducer(
            state,
            actions.pointGraph.movePoint(0, [1.2, -2.9]),
        );

        // Assert
        expect(mafsStateToInteractiveGraph(moved, graph)).toEqual({
            type: "point",
            numPoints: 1,
            coords: [[1, -3]],
        });
    });
});
