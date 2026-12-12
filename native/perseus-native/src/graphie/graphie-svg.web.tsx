import * as React from "react";
import {Image} from "react-native";

type Props = {
    readonly svg: string;
    readonly url: string;
    readonly width: number;
    readonly height: number;
};

/**
 * A graphie's background on the web, drawn by the browser from the SVG's
 * URL. A Skia canvas would take one of the page's few WebGL contexts.
 */
export function GraphieSvg({url, width, height}: Props) {
    return <Image source={{uri: url}} style={{width, height}} />;
}
