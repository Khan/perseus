import * as React from "react";
import {WebView} from "react-native-webview";

/** Plays an embedded video page, in a web view. */
export function VideoFrame({url, title}: {url: string; title: string}) {
    return (
        <WebView
            source={{uri: url}}
            accessibilityLabel={title}
            allowsFullscreenVideo
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={false}
            style={{flex: 1}}
        />
    );
}
