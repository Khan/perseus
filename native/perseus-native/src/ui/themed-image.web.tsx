import * as React from "react";
import {Image, StyleSheet, View} from "react-native";

import {DARK_IMAGE_CSS_FILTER, invertsInDarkMode} from "./dark-images";
import {boxStyle} from "./image-style";
import {usePerseusTheme} from "./theme";

import type {ThemedImageProps} from "./themed-image";

/**
 * An image from a URL that's inverted in dark mode as web Perseus inverts
 * it, with the browser's own CSS filter.
 */
export function ThemedImage({url, alt, style}: ThemedImageProps) {
    const {scheme} = usePerseusTheme();
    if (scheme === "dark" && invertsInDarkMode(url)) {
        // react-native-web puts an Image's filter on both its box and the
        // picture in it, which would invert it twice, so the filter goes
        // on a box around it.
        return (
            <View style={[boxStyle(style), {filter: DARK_IMAGE_CSS_FILTER}]}>
                <Image
                    source={{uri: url}}
                    alt={alt}
                    accessibilityLabel={alt}
                    style={StyleSheet.absoluteFill}
                    resizeMode="contain"
                />
            </View>
        );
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
