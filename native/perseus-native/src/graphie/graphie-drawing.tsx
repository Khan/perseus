import {
    Canvas,
    Group,
    ImageSVG,
    Picture,
    Skia,
} from "@shopify/react-native-skia";
import * as React from "react";
import {View} from "react-native";

import type {GraphieLabels} from "./graphie-labels";

type Props = {
    readonly svg: string;
    readonly url: string;
    readonly width: number;
    readonly height: number;
    /** The labels, drawn over the SVG. */
    readonly labels: GraphieLabels | null;
};

/**
 * A graphie in one Skia canvas: its background, drawn by Skia's SVG
 * module, with its labels on top. The SVG module covers a subset of SVG,
 * which is enough for graphies, whose text is in their labels.
 *
 * The view is the SVG's size; the canvas grows past it where labels stick
 * out, as they can on the web.
 */
export function GraphieDrawing({svg, width, height, labels}: Props) {
    const dom = React.useMemo(() => Skia.SVG.MakeFromString(svg), [svg]);
    const bounds = labels?.bounds ?? {x: 0, y: 0, width, height};
    return (
        <View style={{width, height}}>
            <Canvas
                style={{
                    position: "absolute",
                    left: bounds.x,
                    top: bounds.y,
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
                    {dom == null ? null : (
                        <ImageSVG
                            svg={dom}
                            x={0}
                            y={0}
                            width={width}
                            height={height}
                        />
                    )}
                    {labels == null ? null : (
                        <Picture picture={labels.picture} />
                    )}
                </Group>
            </Canvas>
        </View>
    );
}
