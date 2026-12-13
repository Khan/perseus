import * as React from "react";
import {View} from "react-native";

import {Graphie} from "../../graphie/graphie";
import {isGraphieUrl} from "../../graphie/graphie-data";
import {ThemedImage} from "../../ui/themed-image";

import {MAX_GRAPH_SIZE} from "./graph-layout";

import type {PerseusImageBackground} from "@khanacademy/perseus-core";

type Props = {
    readonly image: PerseusImageBackground | undefined;
    /** How wide the graph is drawn, in pixels. */
    readonly graphWidth: number;
};

/**
 * An image behind the graph, as the web's `LegacyGrid` draws it: at its
 * size for the web's 400px graph, scaled with the graph, from the graph's
 * bottom left corner. Graphies come with their labels.
 */
export function GraphBackgroundImage({image, graphWidth}: Props) {
    const url = image?.url;
    if (url == null || url === "" || image?.width == null) {
        return null;
    }
    const scale = graphWidth / MAX_GRAPH_SIZE;
    const size = {
        width: image.width * scale,
        height: (image.height ?? image.width) * scale,
    };
    return (
        <View
            style={{position: "absolute", left: 0, bottom: 0, ...size}}
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
            testID="graph-background-image"
        >
            {isGraphieUrl(url) ? (
                <Graphie url={url} size={size} />
            ) : (
                <ThemedImage url={url} style={size} />
            )}
        </View>
    );
}
