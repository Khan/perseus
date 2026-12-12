import {
    ellipse,
    group,
    line,
    point,
    polygon,
} from "@khanacademy/perseus-graph-scene";
import {Skia} from "@shopify/react-native-skia";

import {drawNode, recordScene} from "./scene-skia";

import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

// 200px square, 10px to a unit, with the origin in the middle.
const viewport: Viewport = {
    range: [
        [-10, 10],
        [-10, 10],
    ],
    width: 200,
    height: 200,
};

const noFonts = {fontData: null, textFonts: null};

type Pixel = [r: number, g: number, b: number, a: number];

/**
 * Draws a scene, with CanvasKit, on a raster surface the viewport's size,
 * and returns a function that reads the pixel at a point in the graph.
 */
function rasterize(scene: SceneNode): (at: [number, number]) => Pixel {
    const surface = Skia.Surface.Make(viewport.width, viewport.height);
    if (surface == null) {
        throw new Error("Couldn't make a surface");
    }
    const canvas = surface.getCanvas();
    canvas.translate(viewport.width / 2, viewport.height / 2);
    drawNode(canvas, scene, noFonts);
    surface.flush();
    const pixels = surface.makeImageSnapshot().readPixels();
    if (pixels == null) {
        throw new Error("Couldn't read the pixels");
    }
    return ([x, y]) => {
        const px = Math.floor(x * 10 + viewport.width / 2);
        const py = Math.floor(-y * 10 + viewport.height / 2);
        const i = (py * viewport.width + px) * 4;
        return [pixels[i], pixels[i + 1], pixels[i + 2], pixels[i + 3]];
    };
}

const RED = "#ff0000";
const BLUE = "#0000ff";

describe("drawNode", () => {
    it("fills a point and leaves the rest clear", () => {
        // Arrange, Act
        const at = rasterize(point(viewport, "p", [2, 3], {color: RED}));

        // Assert
        expect(at([2, 3])).toEqual([255, 0, 0, 255]);
        expect(at([5, 5])).toEqual([0, 0, 0, 0]);
    });

    it("fills a polygon with its fill opacity", () => {
        // Arrange, Act
        const at = rasterize(
            polygon(
                viewport,
                "poly",
                [
                    [-5, -5],
                    [5, -5],
                    [5, 5],
                    [-5, 5],
                ],
                {fill: BLUE, fillOpacity: 0.5},
            ),
        );

        // Assert
        expect(at([0, 0])[3]).toBeCloseTo(128, -1);
    });

    it("leaves a shape unfilled when its fill is none", () => {
        // Arrange, Act
        const at = rasterize(
            ellipse(viewport, "e", [0, 0], [5, 5], {
                stroke: RED,
                strokeWidth: 2,
                fill: "none",
            }),
        );

        // Assert
        expect(at([0, 0])).toEqual([0, 0, 0, 0]);
        expect(at([5, 0])[0]).toBe(255);
    });

    it("leaves gaps in a dashed line", () => {
        // Arrange: dashes 10px on, 10px off, from x = -10.
        const dashed = line(viewport, "l", [-10, 0], [10, 0], "segment", {
            stroke: RED,
            strokeWidth: 4,
            dash: [10, 10],
        });
        if (dashed == null) {
            throw new Error("The line is in the graph");
        }

        // Act
        const at = rasterize(dashed);

        // Assert
        expect(at([-9.5, 0])[3]).toBe(255);
        expect(at([-8.5, 0])[3]).toBe(0);
        expect(at([-7.5, 0])[3]).toBe(255);
    });

    it("turns an ellipse counterclockwise by a positive angle", () => {
        // Arrange, Act: a long ellipse turned 45°, so it lies along y = x.
        const at = rasterize(
            ellipse(viewport, "e", [0, 0], [6, 1], {fill: RED}, Math.PI / 4),
        );

        // Assert
        expect(at([3, 3])[3]).toBe(255);
        expect(at([-3, 3])[3]).toBe(0);
    });

    it("fades a group's children together, as SVG does", () => {
        // Arrange, Act: two overlapping squares in a half-faded group.
        const square = (id: string, x: number) =>
            polygon(
                viewport,
                id,
                [
                    [x, -2],
                    [x + 4, -2],
                    [x + 4, 2],
                    [x, 2],
                ],
                {fill: BLUE},
            );
        const at = rasterize(
            group("g", [square("a", -3), square("b", -1)], {opacity: 0.5}),
        );

        // Assert: where they overlap is no darker than where they don't.
        expect(at([0, 0])).toEqual(at([-2.5, 0]));
    });

    it("clips a group's children to its clip rectangle", () => {
        // Arrange, Act: a big point, clipped to the graph's right half.
        const at = rasterize(
            group(
                "g",
                [
                    {
                        kind: "circle",
                        id: "c",
                        center: [0, 0],
                        radius: 50,
                        paint: {fill: RED},
                    },
                ],
                {clip: {x: 0, y: -100, width: 100, height: 200}},
            ),
        );

        // Assert
        expect(at([2, 0])[3]).toBe(255);
        expect(at([-2, 0])[3]).toBe(0);
    });
});

describe("recordScene", () => {
    it("records a picture that draws the scene", () => {
        // Arrange
        const picture = recordScene(
            point(viewport, "p", [0, 0], {color: RED}),
            {x: -100, y: -100, width: 200, height: 200},
            noFonts,
        );
        const surface = Skia.Surface.Make(200, 200);
        const canvas = surface?.getCanvas();

        // Act
        canvas?.translate(100, 100);
        canvas?.drawPicture(picture);
        surface?.flush();

        // Assert
        const pixels = surface?.makeImageSnapshot().readPixels(100, 100, {
            width: 1,
            height: 1,
            alphaType: 3,
            colorType: 4,
        });
        expect(Array.from(pixels ?? [])).toEqual([255, 0, 0, 255]);
    });
});
