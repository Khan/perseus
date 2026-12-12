import * as React from "react";
import {StyleSheet, View} from "react-native";

import {strings} from "../../strings";

import {VideoFrame} from "./video-frame";
import {getVideoUrl} from "./video-url";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusVideoWidgetOptions} from "@khanacademy/perseus-core";

/**
 * The video widget: an embedded player, 16:9 and the width of the
 * content. It isn't scored.
 *
 * The web shows a link to the video's transcript under it, using the
 * host's `useVideo` dependency to look the video up. Perseus Native has no
 * host dependencies yet, so there's no link.
 */
function Video({
    widgetId,
    options,
}: NativeWidgetProps<PerseusVideoWidgetOptions>) {
    if (!options.location) {
        return null;
    }
    return (
        <View style={styles.frame} testID={`video-${widgetId}`}>
            <VideoFrame
                url={getVideoUrl(options.location)}
                title={strings.videoWrapper}
            />
        </View>
    );
}

export const videoWidget: NativeWidget<PerseusVideoWidgetOptions> = {
    type: "video",
    component: Video,
};

const styles = StyleSheet.create({
    frame: {
        width: "100%",
        aspectRatio: 16 / 9,
        backgroundColor: "#000",
        marginVertical: 8,
    },
});
