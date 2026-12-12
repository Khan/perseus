import {drawScene} from "@math-blocks/react-native";
import {drawAsPicture, Skia} from "@shopify/react-native-skia";
import * as React from "react";
import {Image, PixelRatio, View} from "react-native";

import type {MathDrawingProps} from "./math-drawing";
import type {TypesetMath} from "./typeset";

export type {MathDrawingProps};

/**
 * Data URIs of math drawn so far, by cache key and pixel ratio, or the
 * drawing in progress.
 */
const images = new Map<string, string | Promise<string>>();
const MAX_IMAGES = 1000;

async function drawToDataUri(
    math: TypesetMath,
    color: string,
    scale: number,
): Promise<string> {
    const picture = await drawAsPicture(
        drawScene(math.scene, {color}),
        Skia.XYWHRect(0, 0, math.width, math.height),
    );
    // Skia.Surface.Make is a raster surface, drawn by the CPU, so it uses
    // none of the browser's WebGL contexts.
    const surface = Skia.Surface.Make(
        Math.max(1, Math.ceil(math.width * scale)),
        Math.max(1, Math.ceil(math.height * scale)),
    );
    if (!surface) {
        throw new Error("Couldn't make a surface to draw math on");
    }
    const canvas = surface.getCanvas();
    canvas.scale(scale, scale);
    canvas.drawPicture(picture);
    surface.flush();
    const image = surface.makeImageSnapshot();
    const base64 = image.encodeToBase64();
    image.dispose();
    surface.dispose();
    picture.dispose();
    return `data:image/png;base64,${base64}`;
}

function getImage(
    key: string,
    math: TypesetMath,
    color: string,
    scale: number,
): string | Promise<string> {
    const existing = images.get(key);
    if (existing != null) {
        return existing;
    }
    if (images.size >= MAX_IMAGES) {
        images.clear();
    }
    const promise = drawToDataUri(math, color, scale).then((uri) => {
        images.set(key, uri);
        return uri;
    });
    images.set(key, promise);
    return promise;
}

/**
 * Draws typeset math as an image on the web.
 *
 * Each Skia canvas on the web is a WebGL context, and browsers keep only
 * about 16 of them (math-blocks #1510), but a page of content can have far
 * more math than that. So static math is drawn on the CPU into a PNG, at
 * the screen's pixel ratio, and shown with an image. The box is the math's
 * size from the start, so nothing moves when the image arrives.
 */
export function MathDrawing({math, color, cacheKey}: MathDrawingProps) {
    const scale = PixelRatio.get();
    const key = `${cacheKey}|${color}|${scale}`;
    const initial = images.get(key);
    const [uri, setUri] = React.useState<string | null>(
        typeof initial === "string" ? initial : null,
    );

    React.useEffect(() => {
        let cancelled = false;
        const image = getImage(key, math, color, scale);
        if (typeof image === "string") {
            setUri(image);
        } else {
            image.then(
                (value) => {
                    if (!cancelled) {
                        setUri(value);
                    }
                },
                () => {},
            );
        }
        return () => {
            cancelled = true;
        };
    }, [key, math, color, scale]);

    const size = {width: math.width, height: math.height};
    if (uri == null) {
        return <View style={size} />;
    }
    return <Image source={{uri}} style={size} aria-hidden />;
}
