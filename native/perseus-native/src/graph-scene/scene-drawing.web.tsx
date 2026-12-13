import {getViewBox} from "@khanacademy/perseus-graph-scene";
import * as React from "react";
import {Image, PixelRatio, View} from "react-native";

import {pictureToDataUri} from "../ui/picture-to-data-uri";

import {useScenePicture} from "./use-scene-picture";

import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

type Props = {
    readonly scene: SceneNode;
    readonly viewport: Viewport;
    readonly overflow?: number;
    readonly testID?: string;
};

/**
 * A scene on the web: drawn by Skia on the CPU, at the screen's pixel
 * ratio, into one image. Each Skia canvas on the web takes one of the
 * browser's few WebGL contexts (math-blocks #1510), so none is used.
 */
export function SceneDrawing({scene, viewport, overflow = 0, testID}: Props) {
    const box = getViewBox(viewport);
    const bounds = {
        x: box.x - overflow,
        y: box.y - overflow,
        width: box.width + overflow * 2,
        height: box.height + overflow * 2,
    };
    const picture = useScenePicture(scene, bounds);
    const scale = PixelRatio.get();
    const {x, y, width, height} = bounds;
    const uri = React.useMemo(
        () => pictureToDataUri(picture, {x, y, width, height}, scale),
        [picture, x, y, width, height, scale],
    );
    return (
        <View style={{width: viewport.width, height: viewport.height}}>
            {uri == null ? null : (
                <Image
                    source={{uri}}
                    style={{
                        position: "absolute",
                        left: -overflow,
                        top: -overflow,
                        width: bounds.width,
                        height: bounds.height,
                    }}
                    testID={testID ?? "graph-scene"}
                />
            )}
        </View>
    );
}
