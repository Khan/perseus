import {getViewBox} from "@khanacademy/perseus-graph-scene";
import {Canvas, Group, Picture} from "@shopify/react-native-skia";
import * as React from "react";
import {View} from "react-native";

import {useScenePicture} from "./use-scene-picture";

import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

type Props = {
    readonly scene: SceneNode;
    readonly viewport: Viewport;
    /**
     * How far past the graph, in pixels, the drawing reaches, for labels
     * and arrows that stick out of the range. Default 0.
     */
    readonly overflow?: number;
    readonly testID?: string;
};

/**
 * A scene in one Skia canvas, the viewport's size, with the graph's range
 * filling it. The canvas reaches `overflow` past the view on each side.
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
    return (
        <View style={{width: viewport.width, height: viewport.height}}>
            <Canvas
                testID={testID}
                style={{
                    position: "absolute",
                    left: -overflow,
                    top: -overflow,
                    width: bounds.width,
                    height: bounds.height,
                }}
            >
                <Group
                    transform={[
                        {translateX: -bounds.x},
                        {translateY: -bounds.y},
                    ]}
                >
                    <Picture picture={picture} />
                </Group>
            </Canvas>
        </View>
    );
}
