import {
    Canvas,
    ColorMatrix,
    Image as SkiaImage,
    useImage,
} from "@shopify/react-native-skia";
import * as React from "react";
import {Image, StyleSheet, View} from "react-native";

import {DARK_IMAGE_COLOR_MATRIX, invertsInDarkMode} from "./dark-images";
import {boxStyle} from "./image-style";
import {usePerseusTheme} from "./theme";

import type {ImageStyle, StyleProp} from "react-native";

export type ThemedImageProps = {
    readonly url: string;
    readonly alt?: string;
    readonly style?: StyleProp<ImageStyle>;
};

/**
 * An image from a URL, fitted into its box, that's inverted in dark mode
 * as web Perseus inverts it (see `invertsInDarkMode`).
 *
 * React Native's `filter` style can't turn hues on iOS, so an inverted
 * image is drawn by Skia with a colour matrix instead.
 */
export function ThemedImage({url, alt, style}: ThemedImageProps) {
    const {scheme} = usePerseusTheme();
    if (scheme === "dark" && invertsInDarkMode(url)) {
        return <InvertedImage url={url} alt={alt} style={style} />;
    }
    return (
        <Image
            source={{uri: url}}
            alt={alt}
            accessibilityLabel={alt}
            style={style}
            resizeMode="contain"
        />
    );
}

function InvertedImage({url, alt, style}: ThemedImageProps) {
    const image = useImage(url);
    const [size, setSize] = React.useState<{
        width: number;
        height: number;
    } | null>(null);
    return (
        <View
            style={boxStyle(style)}
            role="img"
            aria-label={alt}
            onLayout={(e) => {
                const {width, height} = e.nativeEvent.layout;
                setSize({width, height});
            }}
        >
            {image == null || size == null ? null : (
                <Canvas style={StyleSheet.absoluteFill}>
                    <SkiaImage
                        image={image}
                        x={0}
                        y={0}
                        width={size.width}
                        height={size.height}
                        fit="contain"
                    >
                        <ColorMatrix matrix={[...DARK_IMAGE_COLOR_MATRIX]} />
                    </SkiaImage>
                </Canvas>
            )}
        </View>
    );
}
