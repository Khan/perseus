import Clickable from "@khanacademy/wonder-blocks-clickable";
import {View} from "@khanacademy/wonder-blocks-core";
import {border, font, semanticColor} from "@khanacademy/wonder-blocks-tokens";
import {StyleSheet} from "aphrodite";
import * as React from "react";

import ButtonAsset from "./button-assets";

import type {KeyConfig, ClickKeyCallback} from "../../types";
import type {StyleType} from "@khanacademy/wonder-blocks-core";

export type KeypadButtonProps = {
    // 0 indexed [x, y] position in keypad CSS grid
    coord: readonly [number, number];
    keyConfig: KeyConfig;
    onClickKey: ClickKeyCallback;
    // Apply action button styles
    action?: boolean;
    // Apply secondary button styles
    secondary?: boolean;
    style?: StyleType;
};

export const KeypadButton = ({
    coord,
    keyConfig,
    onClickKey,
    style,
    secondary,
    action,
}: KeypadButtonProps): React.ReactElement => {
    // TODO(LEMS-4261): `action` is never passed by any caller — this branch
    // is currently unreachable. Revisit when/if the prop is wired up.
    const tintColor = secondary
        ? semanticColor.core.background.base.subtle
        : action
          ? semanticColor.core.background.neutral.subtle
          : undefined;

    return (
        <View
            style={[
                {
                    gridColumn: coord[0] + 1,
                    gridRow: coord[1] + 1,
                },
                style,
            ]}
            // Unfortunately the CDOT and TIMES buttons are identical in the DOM
            // apart from the ICON SVG, so we need to use testId.
            testId={keyConfig.id}
        >
            <Clickable
                onClick={(e) => onClickKey(keyConfig.id, e)}
                onMouseDown={(e) =>
                    // Prevent the default behavior of forcing the focus to the
                    // button when it is clicked. This way, the focus can
                    // remain on the input field-- for mouse only. The focus
                    // should still shift for keyboard nav.
                    // (The focus shift happens on mouse down, not on click.)
                    e.preventDefault()
                }
                style={styles.clickable}
                aria-label={keyConfig.ariaLabel}
            >
                {({hovered, focused, pressed}) => {
                    return (
                        <View style={[styles.outerBoxBase]}>
                            <View
                                style={[
                                    styles.base,
                                    tintColor != null
                                        ? {background: tintColor}
                                        : undefined,
                                    hovered && styles.hovered,
                                    focused && styles.focused,
                                    pressed && styles.pressed,
                                ]}
                            >
                                <ButtonAsset id={keyConfig.id} />
                            </View>
                        </View>
                    );
                }}
            </Clickable>
        </View>
    );
};

const styles = StyleSheet.create({
    base: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: `0px 1px 0px ${semanticColor.core.shadow.chonky.neutral.subtle}`,
        boxSizing: "border-box",
        background: semanticColor.core.background.base.default,
        borderRadius: 4,
        border: `${border.width.medium} solid transparent`,
        outline: `${border.width.medium} solid transparent`,
        flex: 1,
        minBlockSize: 42,
        minInlineSize: 42,
        padding: 1,
        fontFamily: font.family.sans,
    },
    hovered: {
        borderColor: semanticColor.focus.inner,
        outlineColor: semanticColor.focus.outer,
        padding: 1,
        boxShadow: "none",
    },
    focused: {
        borderColor: semanticColor.focus.inner,
        outlineColor: semanticColor.focus.outer,
        padding: 0,
        boxShadow: "none",
    },
    pressed: {
        border: `${border.width.medium} solid ${semanticColor.core.border.instructive.strong}`,
        padding: 0,
        background: semanticColor.core.background.instructive.subtle,
        boxShadow: "none",
    },
    outerBoxBase: {
        padding: 1,
        height: "100%",
        width: "100%",
        boxSizing: "border-box",
        borderRadius: 7,
        border: `${border.width.medium} solid transparent`,
    },
    clickable: {
        width: "100%",
        height: "100%",
        boxSizing: "border-box",

        ":focus": {
            outline: `none`,
        },
    },
});
