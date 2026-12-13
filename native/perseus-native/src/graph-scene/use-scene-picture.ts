import {useFontData} from "@math-blocks/react-common";
import * as React from "react";

import {useTextFonts} from "../ui/text-fonts";
import {usePerseusTheme} from "../ui/theme";

import {resolveSceneColors} from "./resolve-colors";
import {recordScene} from "./scene-skia";

import type {Rect, SceneNode} from "@khanacademy/perseus-graph-scene";
import type {SkPicture} from "@shopify/react-native-skia";

/**
 * A scene recorded as a picture, recorded again when the scene or the area
 * changes. A replaced picture is disposed of a frame later, once the canvas
 * has stopped drawing it.
 */
export function useScenePicture(scene: SceneNode, bounds: Rect): SkPicture {
    const fontData = useFontData("Graph");
    const textFonts = useTextFonts();
    const {mathColors, cssVariables} = usePerseusTheme();
    const {x, y, width, height} = bounds;
    const picture = React.useMemo(
        () =>
            recordScene(
                resolveSceneColors(scene, cssVariables),
                {x, y, width, height},
                {fontData, textFonts, mathColors},
            ),
        [
            scene,
            x,
            y,
            width,
            height,
            fontData,
            textFonts,
            mathColors,
            cssVariables,
        ],
    );
    React.useEffect(
        () => () => {
            requestAnimationFrame(() => picture.dispose());
        },
        [picture],
    );
    return picture;
}
