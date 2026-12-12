import * as React from "react";
import {Image, StyleSheet, Text, View} from "react-native";

import {colors} from "../ui/theme";

import type {ImageSizes} from "./types";

const GRAPHIE_PREFIX = "web+graphie://";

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
 * Graphies (`web+graphie://` URLs) are an SVG with math labels, which need
 * math-blocks #1519 to #1522 to draw, so they show as a placeholder of the
 * right size for now.
 */
export function ContentImage({url, alt, title, sizes}: Props) {
    const known: {width: number; height: number} | undefined = sizes[url];
    const [measured, setMeasured] = React.useState<{
        width: number;
        height: number;
    } | null>(null);
    const isGraphie = url.startsWith(GRAPHIE_PREFIX);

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
        return (
            <View
                role="img"
                aria-label={alt}
                style={[style, styles.graphie]}
                testID="graphie-placeholder"
            >
                <Text style={styles.graphieText}>
                    {`Graphie: ${alt || "no alt text"}`}
                </Text>
            </View>
        );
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
    graphie: {
        backgroundColor: colors.offWhite,
        borderColor: colors.faintBorder,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 8,
    },
    graphieText: {color: colors.subtle, fontSize: 13, textAlign: "center"},
    title: {color: colors.subtle, fontSize: 14, marginTop: 4},
});
