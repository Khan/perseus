import * as React from "react";
import {Image, StyleSheet, Text, View} from "react-native";

import {Graphie} from "../graphie/graphie";
import {isGraphieUrl} from "../graphie/graphie-data";
import {colors} from "../ui/theme";

import type {ImageSizes} from "./types";

type Props = {
    readonly url: string;
    readonly alt?: string;
    readonly title?: string;
    readonly sizes: ImageSizes;
};

/**
 * An image in content, at its natural size but never wider than its
 * container, as web Perseus's responsive images are.
 *
 * Graphies (`web+graphie://` URLs) are an SVG with labels; see `Graphie`.
 */
export function ContentImage({url, alt, title, sizes}: Props) {
    const known: {width: number; height: number} | undefined = sizes[url];
    const [measured, setMeasured] = React.useState<{
        width: number;
        height: number;
    } | null>(null);
    const isGraphie = isGraphieUrl(url);

    React.useEffect(() => {
        if (known != null || isGraphie) {
            return;
        }
        let cancelled = false;
        Image.getSize(
            url,
            (width, height) => {
                if (!cancelled) {
                    setMeasured({width, height});
                }
            },
            () => {},
        );
        return () => {
            cancelled = true;
        };
    }, [url, known, isGraphie]);

    const size = known ?? measured;
    const style =
        size != null
            ? {
                  width: size.width,
                  maxWidth: "100%" as const,
                  aspectRatio: size.width / size.height,
              }
            : styles.unknownSize;

    if (isGraphie) {
        return <Graphie url={url} alt={alt} size={known} />;
    }
    return (
        <View style={styles.container}>
            <Image
                source={{uri: url}}
                alt={alt}
                accessibilityLabel={alt}
                style={style}
                resizeMode="contain"
            />
            {title ? <Text style={styles.title}>{title}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {alignItems: "flex-start", maxWidth: "100%"},
    unknownSize: {width: "100%", aspectRatio: 4 / 3},
    title: {color: colors.subtle, fontSize: 14, marginTop: 4},
});
