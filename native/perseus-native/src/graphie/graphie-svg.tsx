import {Canvas, ImageSVG, Skia} from "@shopify/react-native-skia";
import * as React from "react";

type Props = {
    readonly svg: string;
    readonly url: string;
    readonly width: number;
    readonly height: number;
};

/**
 * A graphie's background, drawn by Skia's SVG module. It covers a subset
 * of SVG, which is enough for graphies, whose text is in their labels.
 */
export function GraphieSvg({svg, width, height}: Props) {
    const dom = React.useMemo(() => Skia.SVG.MakeFromString(svg), [svg]);
    if (dom == null) {
        return null;
    }
    return (
        <Canvas style={{width, height}}>
            <ImageSVG svg={dom} x={0} y={0} width={width} height={height} />
        </Canvas>
    );
}
