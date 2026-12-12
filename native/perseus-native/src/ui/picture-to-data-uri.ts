import {Skia} from "@shopify/react-native-skia";

import type {SkPicture} from "@shopify/react-native-skia";

/** A rectangle, in a picture's coordinates. */
type Bounds = {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
};

/**
 * Draws a picture on the CPU into a PNG. Skia.Surface.Make is a raster
 * surface, so it uses none of the browser's WebGL contexts.
 */
export function pictureToDataUri(
    picture: SkPicture,
    bounds: Bounds,
    scale: number,
): string | null {
    const surface = Skia.Surface.Make(
        Math.max(1, Math.ceil(bounds.width * scale)),
        Math.max(1, Math.ceil(bounds.height * scale)),
    );
    if (!surface) {
        return null;
    }
    const canvas = surface.getCanvas();
    canvas.scale(scale, scale);
    canvas.translate(-bounds.x, -bounds.y);
    canvas.drawPicture(picture);
    surface.flush();
    const image = surface.makeImageSnapshot();
    const base64 = image.encodeToBase64();
    image.dispose();
    surface.dispose();
    return `data:image/png;base64,${base64}`;
}
