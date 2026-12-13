import {StyleSheet} from "react-native";

import type {ImageStyle, StyleProp, ViewStyle} from "react-native";

/** An image's style without the properties only images have. */
export function boxStyle(style: StyleProp<ImageStyle>): ViewStyle {
    const {
        resizeMode: _resizeMode,
        tintColor: _tintColor,
        overlayColor: _overlayColor,
        objectFit: _objectFit,
        ...rest
    } = StyleSheet.flatten(style) ?? {};
    return rest;
}
