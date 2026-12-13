import {toPixels} from "@khanacademy/perseus-graph-scene";

import {
    initialProtractor,
    protractorAngle,
    protractorTarget,
    turnProtractor,
} from "./protractor";

import type {GraphLayout} from "./graph-layout";

// 400px across, -10 to 10: 20px a unit, at the protractor's full size.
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
    snapStep: [1, 1],
    markings: "graph",
    showAxisArrows: {xMin: true, xMax: true, yMin: true, yMax: true},
    showAxisTicks: {x: true, y: true},
    labels: ["$x$", "$y$"],
    labelLocation: "onAxis",
};

describe("protractor", () => {
    it("starts centered, a quarter of the way up, and level", () => {
        // Arrange, Act
        const protractor = initialProtractor(layout);

        // Assert
        expect(protractor.center).toEqual([0, -5]);
        expect(protractorAngle(protractor)).toBe(0);
    });

    it("is turned by its handle at its left end", () => {
        // Arrange
        const protractor = initialProtractor(layout);
        const center = toPixels(layout.viewport, protractor.center);

        // Act
        const target = protractorTarget(protractor, layout, [
            center[0] - 190,
            center[1] - 15,
        ]);

        // Assert
        expect(target).toBe("rotate");
    });

    it("is moved by its middle, and not from outside its half disc", () => {
        // Arrange
        const protractor = initialProtractor(layout);
        const center = toPixels(layout.viewport, protractor.center);

        // Act, Assert
        expect(
            protractorTarget(protractor, layout, [center[0], center[1] - 100]),
        ).toBe("move");
        expect(
            protractorTarget(protractor, layout, [center[0], center[1] + 50]),
        ).toBeNull();
    });

    it("turns as far as its handle is dragged around its center", () => {
        // Arrange
        const protractor = initialProtractor(layout);

        // Act: drag the handle from the left end up to the top.
        const turned = turnProtractor(protractor, layout, [201, -186]);

        // Assert
        expect(protractorAngle(turned)).toBeCloseTo(86, 0);
    });
});
