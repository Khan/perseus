import * as React from "react";
import {Image, PixelRatio, View} from "react-native";

import {DARK_IMAGE_CSS_FILTER} from "../ui/dark-images";
import {pictureToDataUri} from "../ui/picture-to-data-uri";

import type {GraphieLabels} from "./graphie-labels";

type Props = {
    readonly svg: string;
    readonly url: string;
    readonly width: number;
    readonly height: number;
    readonly labels: GraphieLabels | null;
    readonly invert: boolean;
};

/**
 * A graphie on the web. Each Skia canvas on the web takes one of the
 * browser's few WebGL contexts (math-blocks #1510), and CanvasKit's SVG
 * support only wraps the browser's. So the browser draws the SVG from its
 * URL, and the labels, drawn by Skia on the CPU at the screen's pixel
 * ratio, go over it as one image. The image grows past the SVG where
 * labels stick out.
 */
export function GraphieDrawing({url, width, height, labels, invert}: Props) {
    const scale = PixelRatio.get();
    const uri = React.useMemo(
        () =>
            labels == null
                ? null
                : pictureToDataUri(labels.picture, labels.bounds, scale),
        [labels, scale],
    );
    const size = {width, height};
    return (
        <View style={size}>
            {/* react-native-web would put an Image's filter on its picture
                too, inverting it twice, so it goes on a box around it. */}
            <View
                style={[size, invert ? {filter: DARK_IMAGE_CSS_FILTER} : null]}
            >
                <Image source={{uri: url}} style={size} />
            </View>
            {uri == null ? null : (
                <Image
                    source={{uri}}
                    style={{
                        position: "absolute",
                        left: labels?.bounds.x,
                        top: labels?.bounds.y,
                        width: labels?.bounds.width,
                        height: labels?.bounds.height,
                    }}
                    testID="graphie-labels"
                />
            )}
        </View>
    );
}
