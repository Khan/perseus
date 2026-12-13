import * as React from 'react';
import {View} from 'react-native';
import ButtonBase from './internal/ButtonBase';
import type {ButtonProps} from './types';

import {
    LabelLarge,
    LabelSmallBold,
    ButtonLarge,
    Spacing,
    DefaultTheme,
} from '../core';
// Perseus Native change: direct imports, not the '..' barrel (require cycle).
import Spinner from '../Spinner';
import {useTheme} from '../core/use-theme';
import Icon from '../Icon';

const Button = (props: ButtonProps): React.ReactElement => {
    const theme = useTheme();
    const calculateButtonStyles = () => {
        const kind: string = props.kind || ButtonBase.defaultProps.kind;

        const styleForKindFn = () => {
            switch (kind) {
                case 'primary':
                    return styles.buttonPrimary;
                case 'secondary':
                    return styles.buttonSecondary;
                case 'tertiary':
                    return styles.buttonTertiary;
                case 'inline':
                    return styles.buttonInline;
                default:
                    throw new Error(`Unknown button kind: ${kind}`);
            }
        };

        const styleForSizeFn = () => {
            switch (props.size) {
                case 'small':
                    return styles.buttonSharedSmall;
                case 'large':
                    return styles.buttonSharedLarge;
            }
        };

        const styleForKind = styleForKindFn();
        const styleForSize = kind === 'inline' ? {} : styleForSizeFn();

        return [styles.buttonShared, styleForKind, styleForSize];
    };

    const calculatePressedEffect = (
        isHighlighted: boolean,
    ): 'none' | 'underlined' | 'bold-border' | 'focus-ring' => {
        if (!isHighlighted) {
            return 'none';
        }

        switch (props.kind) {
            case 'primary':
                return 'focus-ring';
            case 'secondary':
                return 'bold-border';
            case 'tertiary':
            case 'inline':
                return 'underlined';
            default:
                return 'none';
        }
    };

    const renderLabel = (foregroundColor: string, isUnderlined: boolean) => {
        const size: string = props.size || 'default';
        const style = props.kind !== 'inline' && styles.nonInlineLabel;
        const title = props.title;
        const allowFontScaling =
            props.allowFontScaling != null ? props.allowFontScaling : true;

        const renderLabelForSize = () => {
            switch (size) {
                case 'default':
                    return (
                        <LabelLarge
                            textAlign="center"
                            color={foregroundColor}
                            allowFontScaling={allowFontScaling}
                        >
                            {title}
                        </LabelLarge>
                    );
                case 'large':
                    return (
                        <ButtonLarge
                            textAlign="center"
                            color={foregroundColor}
                            allowFontScaling={allowFontScaling}
                        >
                            {title}
                        </ButtonLarge>
                    );
                case 'small':
                    return (
                        <LabelSmallBold
                            textAlign="center"
                            color={foregroundColor}
                            allowFontScaling={allowFontScaling}
                        >
                            {title}
                        </LabelSmallBold>
                    );
                default:
                    throw new Error(`Unknown button size: ${size}`);
            }
        };

        const PressedEffectUnderlined = () => (
            <View
                style={[
                    {
                        backgroundColor: foregroundColor,
                    },
                    styles.pressedEffectUnderlined,
                ]}
            />
        );

        return (
            <View style={style}>
                {renderLabelForSize()}
                {isUnderlined && <PressedEffectUnderlined />}
            </View>
        );
    };

    const renderChildren = (
        backgroundColor: string,
        foregroundColor: string,
        borderColor: string,
        isHighlighted: boolean,
    ) => {
        const pressedEffect = calculatePressedEffect(isHighlighted);

        const renderInnerContent = () => {
            if (props.spinner) {
                return <Spinner size="small" color="light" />;
            }

            if (props.icon != null) {
                const name = props.icon.name;
                const position = props.icon.position
                    ? props.icon.position
                    : 'left';
                const spacing =
                    props.kind === 'inline'
                        ? Spacing.xxxSmall_4
                        : Spacing.xSmall_8;

                if (position === 'right') {
                    return (
                        <View style={styles.iconLabelContainer}>
                            {renderLabel(
                                foregroundColor,
                                pressedEffect === 'underlined',
                            )}
                            <Icon
                                icon={name}
                                color={foregroundColor}
                                style={{marginLeft: spacing}}
                            />
                        </View>
                    );
                } else {
                    return (
                        <View style={styles.iconLabelContainer}>
                            <Icon
                                icon={name}
                                color={foregroundColor}
                                style={{marginRight: spacing}}
                            />
                            {renderLabel(
                                foregroundColor,
                                pressedEffect === 'underlined',
                            )}
                        </View>
                    );
                }
            }

            return renderLabel(foregroundColor, pressedEffect === 'underlined');
        };

        const PressedEffectFocusRing = () => (
            <View
                style={[
                    {
                        borderColor: backgroundColor,
                        borderRadius: props.size === 'large' ? 8 : 6,
                    },
                    styles.pressedEffectFocusRing,
                ]}
            />
        );
        const PressedEffectBoldBorder = () => (
            <View
                style={[
                    {
                        borderColor: foregroundColor,
                        borderRadius: props.size === 'large' ? 6 : 4,
                    },
                    styles.pressedEffectBoldBorder,
                ]}
            />
        );

        return (
            <View
                style={[
                    calculateButtonStyles(),
                    props.style,
                    {
                        backgroundColor: backgroundColor,
                        borderColor: borderColor,
                    },
                ]}
            >
                {renderInnerContent()}
                {pressedEffect === 'focus-ring' && <PressedEffectFocusRing />}
                {pressedEffect === 'bold-border' && <PressedEffectBoldBorder />}
            </View>
        );
    };

    return (
        <ButtonBase
            theme={props.light ? DefaultTheme : theme}
            onPress={props.onPress}
            disabled={props.disabled || props.spinner}
            testID={props.testID}
            kind={props.kind}
            light={props.light}
            color={props.color}
            accessibilityLabel={props.accessibilityLabel}
            hitSlop={props.hitSlop}
            onLayout={props.onLayout}
            renderChildren={({
                backgroundColor,
                foregroundColor,
                borderColor,
                isHighlighted,
            }) =>
                renderChildren(
                    backgroundColor,
                    foregroundColor,
                    borderColor,
                    isHighlighted,
                )
            }
        />
    );
};

Button.defaultProps = {
    ...ButtonBase.defaultProps,
    size: 'default',
};

const styles = {
    buttonShared: {
        minHeight: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    },
    buttonSharedLarge: {
        minHeight: 56,
        borderRadius: 6,
        paddingHorizontal: Spacing.xLarge_32,
    },
    buttonSharedSmall: {
        minHeight: Spacing.xLarge_32,
    },
    buttonPrimary: {
        paddingHorizontal: Spacing.medium_16,
    },
    buttonSecondary: {
        paddingHorizontal: Spacing.medium_16,
        borderWidth: 1,
    },
    buttonTertiary: {
        paddingHorizontal: Spacing.medium_16,
    },
    buttonInline: {
        paddingHorizontal: 0,
        borderRadius: 0,
        height: 'auto', // Note (Lilli): I'm hoping this will just cause the height to wrap the label, but I'm not sure if it will cause
        // weirdness (i.e., growing too large) if the button's container's style properties are set a certain way. If you see your
        // inline button's height doing weird things, then fix this so that it's a hard-coded value like the heights of the other
        // button kinds. It should be set to the line-height of the label (so, 20 for regular button, 18 for small).
        minHeight: 0,
    },
    nonInlineLabel: {
        marginVertical: Spacing.xxSmall_6,
    },
    iconLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    pressedEffectFocusRing: {
        flex: 1,
        borderWidth: 2,
        position: 'absolute',
        top: -3,
        bottom: -3,
        left: -3,
        right: -3,
    },
    pressedEffectBoldBorder: {
        flex: 1,
        borderWidth: 2,
        position: 'absolute',
        top: -1,
        bottom: -1,
        left: -1,
        right: -1,
    },
    pressedEffectUnderlined: {
        flex: 1,
        height: 1,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
} as const;

export default Button;
