import * as React from "react";
import {View} from "react-native";

import type {StyleProp, ViewStyle} from "react-native";

type Props = {
    /** The natural size; the box is never wider than this. */
    readonly size: {readonly width: number; readonly height: number} | null;
    readonly style?: StyleProp<ViewStyle>;
    readonly children?: React.ReactNode;
    readonly testID?: string;
    readonly role?: "img";
    readonly "aria-label"?: string;
};

/**
 * A box at a natural size that shrinks to fit narrower containers,
 * keeping its aspect ratio, as a responsive image does on the web. With no
 * size yet, it's the container's width and 4:3.
 *
 * Yoga works out the height from `aspectRatio` before `maxWidth` narrows
 * the box, so a box with a width, a `maxWidth` and an `aspectRatio` is as
 * tall as it would be unshrunk. Here the outer view has the width and the
 * `maxWidth`, and the inner one fills it with the `aspectRatio`, which
 * Yoga then works out from the narrowed width.
 */
export function FittedBox({size, style, children, ...rest}: Props) {
    if (size == null || !(size.width > 0) || !(size.height > 0)) {
        return (
            <View style={[UNKNOWN_SIZE, style]} {...rest}>
                {children}
            </View>
        );
    }
    return (
        <View style={{width: size.width, maxWidth: "100%"}}>
            <View
                style={[
                    {width: "100%", aspectRatio: size.width / size.height},
                    style,
                ]}
                {...rest}
            >
                {children}
            </View>
        </View>
    );
}

const UNKNOWN_SIZE: ViewStyle = {width: "100%", aspectRatio: 4 / 3};
