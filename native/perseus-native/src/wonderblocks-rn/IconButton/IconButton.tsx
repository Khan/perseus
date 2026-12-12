import * as React from 'react';
import {Insets, TouchableWithoutFeedback, View} from 'react-native';
import {buttonColorCalculator} from '../Button/internal/ButtonBase';
import Icon, {IconName} from '../Icon';

import {ButtonColor, buttonTint} from '../Button/types';
import {_sizeForIcon} from '../Icon/internal/icon-util';
import {_defaultAccessibilityLabelForIcon} from '../Icon/icon-assets';
import {useTheme} from '../core/use-theme';
import {DefaultTheme} from '../core';

export type IconButtonKind = 'primary' | 'secondary' | 'tertiary';

// MUSTDO (Lilli, MOB-1931, post-BTS-WBDC): Maybe combine these with CommonProps?
type Props = {
    icon: IconName;
    ignoreDarkMode?: boolean;
    // The tint color for the IconButton
    color?: ButtonColor | 'control';
    // defaults to 'primary'
    kind?: IconButtonKind;
    // use `true` when the button is presented over a dark/colored background
    light?: boolean;
    accessibilityLabel?: string;
    testID?: string;
    onPress?: () => void;
    style?: React.JSX.LibraryManagedAttributes<
        typeof View,
        React.ComponentProps<typeof View>
    >['style'];
    // The amount of extra hit-slop to apply around the button.
    // If none is provided, the default implementation adds padding for a 44-pt touch target.
    // (44pts is considered the minimum touch-target size in Apple's HIG)
    hitSlop?: Insets;
    disabled?: boolean;
};

// TODO (bryan, MOB-2012): Can we extend ButtonBase here, instead of React.Component?
const IconButton = ({
    kind = 'primary',
    color = 'default',
    light = false,
    disabled = false,
    icon,
    accessibilityLabel,
    hitSlop,
    onPress,
    style,
    testID,
    ignoreDarkMode,
}: Props) => {
    const [isHighlighted, setIsHighlighted] = React.useState(false);
    let theme = useTheme();
    if (ignoreDarkMode) {
        theme = DefaultTheme;
    }

    const chooseColor = (
        normal: string,
        highlighted: string,
        disabledColor: string,
    ): string => {
        if (disabled) {
            return disabledColor;
        } else {
            return isHighlighted ? highlighted : normal;
        }
    };

    const calculateTintColor = (): string => {
        const tint =
            color === 'control'
                ? theme.controls.controlSecondary
                : buttonTint(theme, color);

        switch (kind) {
            case 'primary':
                if (light) {
                    return chooseColor(
                        buttonColorCalculator.white,
                        buttonColorCalculator.whiteXTinted(tint),
                        buttonColorCalculator.tintXLight(tint),
                    );
                } else {
                    return chooseColor(
                        tint,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }
            case 'secondary':
                if (light) {
                    throw new Error(
                        `IconButton.secondary not supported on dark backgrounds`,
                    );
                } else {
                    return chooseColor(
                        buttonColorCalculator.offBlack,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }
            case 'tertiary':
                if (light) {
                    throw new Error(
                        `IconButton.tertiary not supported on dark backgrounds`,
                    );
                } else {
                    return chooseColor(
                        buttonColorCalculator.darkGray,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }
            default:
                throw new Error(`Unknown IconButton kind: ${kind}`);
        }
    };

    // TODO (Lilli, MOB-2012): If we use ButtonBase, then we don't have to do this twice! :-)
    const calculateDefaultHitSlop = (): Insets => {
        // 44 is the recommended minimum-touch-target size from Apple.
        const touchTargetSize = 44;
        const imageSize = _sizeForIcon(icon);

        // NOTE (bryan): Divided by two, because we pad left-and-right sides!
        const paddingHorizontal = (touchTargetSize - imageSize.width) / 2;
        const paddingVertical = (touchTargetSize - imageSize.height) / 2;

        return {
            top: paddingVertical,
            left: paddingHorizontal,
            right: paddingHorizontal,
            bottom: paddingVertical,
        };
    };

    return (
        <TouchableWithoutFeedback
            onPressIn={() => setIsHighlighted(true)}
            onPressOut={() => setIsHighlighted(false)}
            onPress={onPress}
            disabled={disabled}
            testID={testID}
            accessibilityLabel={
                accessibilityLabel || _defaultAccessibilityLabelForIcon(icon)
            }
            accessibilityRole={'button'}
            hitSlop={hitSlop || calculateDefaultHitSlop()}
        >
            <View style={style}>
                <Icon icon={icon} color={calculateTintColor()} />
            </View>
        </TouchableWithoutFeedback>
    );
};

export default IconButton;
