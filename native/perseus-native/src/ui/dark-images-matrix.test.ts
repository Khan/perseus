import {Skia} from "@shopify/react-native-skia";

import {DARK_IMAGE_COLOR_MATRIX} from "./dark-images";

/** Draws one pixel of `color` through the matrix and reads it back. */
function filtered(color: string): Array<number> {
    const surface = Skia.Surface.Make(1, 1);
    if (surface == null) {
        throw new Error("No surface");
    }
    const paint = Skia.Paint();
    paint.setColor(Skia.Color(color));
    paint.setColorFilter(
        Skia.ColorFilter.MakeMatrix([...DARK_IMAGE_COLOR_MATRIX]),
    );
    surface.getCanvas().drawRect(Skia.XYWHRect(0, 0, 1, 1), paint);
    const pixels = surface.makeImageSnapshot().readPixels();
    return Array.from(pixels ?? []).slice(0, 4);
}

describe("DARK_IMAGE_COLOR_MATRIX", () => {
    it.each([
        ["white", "#ffffff", [0, 0, 0, 255]],
        ["black", "#000000", [255, 255, 255, 255]],
        // What Chrome draws for these with the CSS filter.
        ["blue", "#1865f2", [134, 250, 255, 255]],
        ["red", "#d92916", [255, 213, 184, 255]],
    ])("turns %s as web Perseus's CSS filter does", (_, color, expected) => {
        // Arrange, Act
        const [r, g, b, a] = filtered(color);

        // Assert
        expect(
            Math.max(...[r, g, b, a].map((v, i) => Math.abs(v - expected[i]))),
        ).toBeLessThanOrEqual(3);
    });
});
