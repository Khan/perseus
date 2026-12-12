import * as React from "react";

/**
 * Plays an embedded video page in an iframe, as web Perseus does, since
 * react-native-webview has no web version.
 */
export function VideoFrame({url, title}: {url: string; title: string}) {
    return (
        <iframe
            title={title}
            src={url}
            sandbox="allow-same-origin allow-scripts"
            allow="autoplay"
            allowFullScreen
            style={{border: 0, width: "100%", height: "100%"}}
        />
    );
}
