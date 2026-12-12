import {drawScene} from "@math-blocks/react-native";
import {Canvas} from "@shopify/react-native-skia";
import * as React from "react";

import type {TypesetMath} from "./typeset";

export type MathDrawingProps = {
    readonly math: TypesetMath;
    readonly color: string;
    /** Identifies the drawing for caching: the TeX, size and style. */
    readonly cacheKey: string;
};

/**
 * Draws typeset math in a Skia canvas. Phones have no limit on the number
 * of canvases; the web build draws to images instead (math-drawing.web.tsx).
 */
export function MathDrawing({math, color}: MathDrawingProps) {
    return (
        <Canvas style={{width: math.width, height: math.height}}>
            {drawScene(math.scene, {color})}
        </Canvas>
    );
}
