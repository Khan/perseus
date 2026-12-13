import {findNode, walk} from "@khanacademy/perseus-graph-scene";

import {lightTheme} from "../../ui/theme";

import {axisLabelTex, buildBackground} from "./background";

import type {GraphLayout} from "./graph-layout";

const layout: GraphLayout = {
    viewport: {
        range: [
            [-10, 10],
            [-10, 10],
        ],
        width: 400,
        height: 400,
    },
    range: [
        [-10, 10],
        [-10, 10],
    ],
    tickStep: [1, 1],
    gridStep: [1, 1],
    snapStep: [0.5, 0.5],
    markings: "graph",
    showAxisArrows: {xMin: true, xMax: true, yMin: true, yMax: true},
    showAxisTicks: {x: true, y: true},
    labels: ["$x$", "$y$"],
    labelLocation: "onAxis",
};

function ids(markings: GraphLayout["markings"]): Array<string> {
    return [
        ...walk(buildBackground({...layout, markings}, lightTheme.graph)),
    ].map((node) => node.id);
}

describe("buildBackground", () => {
    it("draws the grid, axes, ticks, arrows and labels for 'graph'", () => {
        // Arrange, Act
        const drawn = ids("graph");

        // Assert
        expect(drawn).toEqual(
            expect.arrayContaining([
                "grid",
                "border",
                "axis-x",
                "x-tick-1",
                "arrow-y-max",
                "x-axis-label",
            ]),
        );
    });

    it("draws only the grid and border for 'grid'", () => {
        // Arrange, Act
        const drawn = ids("grid");

        // Assert
        expect(drawn).toContain("grid");
        expect(drawn).not.toContain("axis-x");
        expect(drawn).not.toContain("x-tick-1");
    });

    it("draws nothing for 'none'", () => {
        // Arrange, Act, Assert
        expect(ids("none")).toEqual(["background"]);
    });

    it("leaves out the -1 label on the y axis, as the web does", () => {
        // Arrange, Act
        const scene = buildBackground(layout, lightTheme.graph);

        // Assert
        expect(findNode(scene, "y-tick--1")).not.toBeNull();
        expect(findNode(scene, "y-tick-label--1")).toBeNull();
    });
});

describe("axisLabelTex", () => {
    it("keeps TeX in dollar signs and makes the rest text", () => {
        // Arrange, Act, Assert
        expect(axisLabelTex("$x$ (cm)")).toBe("x\\text{ (cm)}");
    });
});
