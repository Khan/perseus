import {ComponentProps} from 'react';
import type {IconName} from '../Icon';
import {LayoutChangeEvent, StyleProp, View, ViewStyle} from 'react-native';
import {Theme} from '../core/color';

export type ButtonKind = 'primary' | 'secondary' | 'tertiary' | 'inline';
export type ButtonColor = 'default' | 'destructive';
export type ButtonSize = 'default' | 'small' | 'large';
export type ButtonIconPosition = 'left' | 'right';
export type ButtonIcon = {
    /**
     * See Icons for list of names.
     **/
    name: IconName;
    /**
     * Left or right of text? Defaults to left.
     */
    position?: ButtonIconPosition;
};

export type CommonProps = {
    onPress?: () => void;
    accessibilityLabel?: string;
    testID?: string;
    kind?: ButtonKind;
    color?: ButtonColor;
    // use `true` when button is over a dark/colored background
    light?: boolean;
    disabled?: boolean;
    // The amount of extra hit-slop to apply around the button.
    // If none is provided, the default implementation adds padding for a 44-pt touch target.
    // (44pts is considered the minimum touch-target size in Apple's HIG)
    hitSlop?: ComponentProps<typeof View>['hitSlop'];
    // use this to change the layout, e.g. margin/padding/width etc
    style?: StyleProp<ViewStyle>;
    /**
     * If we want to calculate the measurements after the button was laid-out, if
     * say, we want to change the hitslop dynamically and we don't know the button
     * height when switching to wordier languages.
     */
    onLayout?: (event: LayoutChangeEvent) => unknown | null | undefined;
    /// Whether the button's font should scale with the user's a11y preferences.
    /// You usually don't need this prop, but in some cases (eg nav bar buttons)
    /// we don't want fonts to scale.
    allowFontScaling?: boolean;
};

export type ButtonProps = CommonProps & {
    title?: string;
    size?: ButtonSize;
    icon?: ButtonIcon | null;
    spinner?: boolean;
};

export const buttonTint = (theme: Theme, color: ButtonColor) =>
    color === 'default'
        ? theme.controls.controlPrimary
        : theme.controls.controlDestructive;
