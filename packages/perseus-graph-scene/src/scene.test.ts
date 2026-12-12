import {gridLines, multiplesInRange, axes} from "./builders/grid";
import {plotOfX} from "./builders/plot";
import {arrowhead, line, point} from "./builders/shapes";
import {clipLine} from "./clip";
import {circleTargets, hitTest} from "./hit-test";
import {findNode, group} from "./scene";
import {lightTheme} from "./theme";
import {getViewBox, toGraph, toPixels} from "./viewport";

import type {Viewport} from "./viewport";

// A 10 by 10 graph from -5 to 5 on both axes, drawn at 400 by 200 pixels.
const viewport: Viewport = {
    range: [
        [-5, 5],
        [-5, 5],
    ],
    width: 400,
    height: 200,
};

describe("viewport", () => {
    it("maps graph units to pixels with the origin at (0, 0), y down", () => {
        // Arrange, Act
        const pixel = toPixels(viewport, [1, 2]);

        // Assert
        expect(pixel).toEqual([40, -40]);
    });

    it("maps pixels back to graph units", () => {
        // Arrange, Act
        const point = toGraph(viewport, [40, -40]);

        // Assert
        expect(point).toEqual([1, 2]);
    });

    it("puts the range's top-left corner at the view box's origin", () => {
        // Arrange, Act
        const box = getViewBox(viewport);

        // Assert
        expect(box).toEqual({x: -200, y: -100, width: 400, height: 200});
    });
});

describe("multiplesInRange", () => {
    it("returns exact multiples of the step, without float noise", () => {
        // Arrange, Act
        const values = multiplesInRange(-0.35, 0.35, 0.1);

        // Assert
        expect(values).toEqual([-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3]);
    });

    it("returns nothing for a step that isn't positive", () => {
        // Arrange, Act
        const values = multiplesInRange(-1, 1, 0);

        // Assert
        expect(values).toEqual([]);
    });
});

describe("clipLine", () => {
    const box = {x: 0, y: 0, width: 10, height: 10};

    it("keeps a segment that's inside", () => {
        // Arrange, Act
        const clipped = clipLine([1, 1], [2, 2], box);

        // Assert
        expect(clipped).toEqual([
            [1, 1],
            [2, 2],
        ]);
    });

    it("extends a ray past its second point to the edge", () => {
        // Arrange, Act
        const clipped = clipLine([1, 5], [2, 5], box, "end");

        // Assert
        expect(clipped).toEqual([
            [1, 5],
            [10, 5],
        ]);
    });

    it("extends a line both ways", () => {
        // Arrange, Act
        const clipped = clipLine([4, 5], [5, 5], box, "both");

        // Assert
        expect(clipped).toEqual([
            [0, 5],
            [10, 5],
        ]);
    });

    it("returns null for a segment outside", () => {
        // Arrange, Act
        const clipped = clipLine([20, 20], [30, 30], box);

        // Assert
        expect(clipped).toBeNull();
    });
});

describe("gridLines", () => {
    it("draws a line at each grid step across the range", () => {
        // Arrange, Act
        const grid = gridLines(viewport, {gridStep: [1, 5], theme: lightTheme});

        // Assert: 11 vertical lines (-5 to 5) and 3 horizontal (-5, 0, 5).
        expect(grid.children.map((c) => c.id)).toEqual([
            ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) => `grid-x-${x}`),
            "grid-y--5",
            "grid-y-0",
            "grid-y-5",
        ]);
    });
});

describe("axes", () => {
    it("draws the x axis from edge to edge at y = 0", () => {
        // Arrange, Act
        const scene = axes(viewport, {theme: lightTheme});

        // Assert
        expect(findNode(scene, "axis-x")).toMatchObject({
            from: [-200, 0],
            to: [200, 0],
        });
    });

    it("leaves out an axis that's out of range", () => {
        // Arrange
        const shifted: Viewport = {
            ...viewport,
            range: [
                [1, 5],
                [-5, 5],
            ],
        };

        // Act
        const scene = axes(shifted, {theme: lightTheme});

        // Assert
        expect(findNode(scene, "axis-y")).toBeNull();
    });
});

describe("line", () => {
    it("clips a whole line to just past the graph", () => {
        // Arrange, Act
        const node = line(viewport, "l", [0, 0], [1, 0], "line", {});

        // Assert: 10px past each edge.
        expect(node).toMatchObject({from: [-210, 0], to: [210, 0]});
    });
});

describe("plotOfX", () => {
    it("breaks the curve where the function isn't defined", () => {
        // Arrange, Act
        const node = plotOfX(
            viewport,
            "f",
            (x) => (Math.abs(x) < 0.1 ? NaN : 1 / x),
            {
                paint: {stroke: "black"},
                domain: [-1, 1],
            },
        );

        // Assert: the path starts over (a second M) across the gap at 0.
        expect(node.d.match(/M/g)).toHaveLength(2);
        // (-1, -1) is 40px left and 20px down.
        expect(node.d.slice(0, 7)).toBe("M-40 20");
    });

    it("samples a straight line sparsely and a bend densely", () => {
        // Arrange, Act
        const straight = plotOfX(viewport, "s", (x) => x, {paint: {}});
        const bent = plotOfX(viewport, "b", (x) => Math.sin(4 * x), {
            paint: {},
        });

        // Assert
        const count = (d: string) => d.split(/[ML]/).length;
        expect(count(bent.d)).toBeGreaterThan(count(straight.d));
    });
});

describe("arrowhead", () => {
    it("puts the chevron's tip at the point", () => {
        // Arrange, Act
        const node = arrowhead(viewport, "a", [5, 0], 0, {color: "black"});

        // Assert: Perseus's path tip, (0.75 * 1.4 - 1.5) = -0.45px from it.
        expect(node.d).toContain("199.55 0");
    });
});

describe("hitTest", () => {
    it("returns the nearest point within reach", () => {
        // Arrange
        const scene = group("points", [
            point(viewport, "p1", [0, 0], {color: "blue"}),
            point(viewport, "p2", [1, 0], {color: "blue"}),
        ]);
        const targets = circleTargets(scene, 22);

        // Act
        const hit = hitTest(targets, [30, 3]);

        // Assert
        expect(hit?.id).toBe("p2");
    });

    it("returns null when nothing is in reach", () => {
        // Arrange
        const scene = group("points", [
            point(viewport, "p1", [0, 0], {color: "blue"}),
        ]);

        // Act
        const hit = hitTest(circleTargets(scene, 22), [100, 100]);

        // Assert
        expect(hit).toBeNull();
    });
});
