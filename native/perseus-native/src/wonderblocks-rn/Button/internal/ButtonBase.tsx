import * as React from 'react';
import {View, TouchableWithoutFeedback, Insets} from 'react-native';

// TODO(hannah): Make sure we really want to be using Color directly here.
import {_Color as Color, Theme} from '../../core/color';
import {wonderColorMixer} from '../../core/internal/color-utils';
import {buttonTint, CommonProps, ButtonColor, ButtonKind} from '../types';

type RenderChildrenCallback = (arg1: {
    backgroundColor: string;
    foregroundColor: string;
    borderColor: string;
    isHighlighted: boolean;
}) => React.ReactNode;

type Props = CommonProps & {
    theme: Theme;
    renderChildren: RenderChildrenCallback;
};

type State = {
    isHighlighted: boolean;
    measurements: {
        width: number;
        height: number;
    } | null;
};

/**
 * DO NOT USE THIS DIRECTLY!
 * This is an abstract base button component to be used for building other
 * Wonder Blocks button components.
 *
 * - Manages figuring out the foreground and background color depending on it's
 *   state (highlighted, disabled, etc)
 * - Manages highlight state based on user interaction
 * - Properly implements accessibility features for a button
 * -
 */
class ButtonBase extends React.Component<Props, State> {
    static defaultProps: {
        color: ButtonColor;
        disabled: boolean;
        kind: ButtonKind;
        light: boolean;
    } = {
        kind: 'primary',
        color: 'default',
        light: false,
        disabled: false,
    };

    state: State = {
        isHighlighted: false,
        measurements: null,
    };

    chooseColor(normal: string, highlighted: string, disabled: string): string {
        if (this.props.disabled) {
            return disabled;
        } else {
            return this.state.isHighlighted ? highlighted : normal;
        }
    }

    calculateBackgroundColor(): string {
        const tint = buttonTint(
            this.props.theme,
            this.props.color || ButtonBase.defaultProps.color,
        );
        const kind = this.props.kind || ButtonBase.defaultProps.kind;

        switch (kind) {
            case 'primary':
                if (this.props.light) {
                    return this.chooseColor(
                        buttonColorCalculator.white,
                        buttonColorCalculator.whiteXTinted(tint),
                        buttonColorCalculator.whiteXXTinted(tint),
                    );
                } else {
                    return this.chooseColor(
                        tint,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }

            case 'secondary':
                if (this.props.light) {
                    return this.chooseColor(
                        'transparent',
                        buttonColorCalculator.tintDarkOnTint(tint),
                        'transparent',
                    );
                } else {
                    return this.chooseColor(
                        'transparent',
                        buttonColorCalculator.tintDarkOnWhite(tint),
                        'transparent',
                    );
                }

            case 'tertiary':
            case 'inline':
                return 'transparent';

            default:
                throw new Error(`Unknown button kind: ${kind}`);
        }
    }

    calculateTextColor(): string {
        const tint = buttonTint(
            this.props.theme,
            this.props.color || ButtonBase.defaultProps.color,
        );
        const kind = this.props.kind || ButtonBase.defaultProps.kind;

        switch (kind) {
            case 'primary':
                if (this.props.light) {
                    const tint = buttonTint(
                        this.props.theme,
                        this.props.color || ButtonBase.defaultProps.color,
                    );
                    return this.chooseColor(
                        tint,
                        buttonColorCalculator.tintDark(tint),
                        tint,
                    );
                } else {
                    return buttonColorCalculator.white;
                }

            case 'secondary':
                if (this.props.light) {
                    return this.chooseColor(
                        buttonColorCalculator.white,
                        buttonColorCalculator.whiteXTinted(tint),
                        buttonColorCalculator.whiteXXTinted(tint),
                    );
                } else {
                    return this.chooseColor(
                        tint,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }

            case 'tertiary':
            case 'inline':
                if (this.props.light) {
                    return this.chooseColor(
                        buttonColorCalculator.white,
                        buttonColorCalculator.whiteXTinted(tint),
                        buttonColorCalculator.whiteXXTinted(tint),
                    );
                } else {
                    return this.chooseColor(
                        tint,
                        buttonColorCalculator.tintDark(tint),
                        buttonColorCalculator.lightGray,
                    );
                }

            default:
                throw new Error(`Unknown button kind: ${kind}`);
        }
    }

    calculateBorderColor(): string {
        const tint = buttonTint(
            this.props.theme,
            this.props.color || ButtonBase.defaultProps.color,
        );
        const kind = this.props.kind || ButtonBase.defaultProps.kind;

        switch (kind) {
            case 'primary':
                return 'transparent';

            case 'secondary':
                if (this.props.light) {
                    return this.chooseColor(
                        this.calculateTextColor(),
                        buttonColorCalculator.tintDark(tint),
                        this.calculateTextColor(),
                    );
                } else {
                    return this.chooseColor(
                        buttonColorCalculator.lightGray,
                        this.calculateTextColor(),
                        this.calculateTextColor(),
                    );
                }

            case 'tertiary':
            case 'inline':
                return 'transparent';

            default:
                throw new Error(`Unknown button kind: ${kind}`);
        }
    }

    calculateHitSlop(): Insets | undefined {
        // 44 is the recommended minimum-touch-target size from Apple.
        const touchTargetSize = 44;
        let horizontalAdd = 0;
        let verticalAdd = 0;

        if (this.state.measurements) {
            if (this.state.measurements.height < touchTargetSize) {
                verticalAdd =
                    (touchTargetSize - this.state.measurements.height) / 2;
            }

            if (this.state.measurements.width < touchTargetSize) {
                horizontalAdd =
                    (touchTargetSize - this.state.measurements.width) / 2;
            }

            return {
                top: verticalAdd,
                left: horizontalAdd,
                right: horizontalAdd,
                bottom: verticalAdd,
            };
        }

        return;
    }

    render(): React.ReactNode {
        return (
            <TouchableWithoutFeedback
                onLayout={(eventArgs) => {
                    if (this.props.onLayout) {
                        this.props.onLayout(eventArgs);
                    }

                    const {nativeEvent} = eventArgs;
                    this.setState({
                        measurements: {
                            width: nativeEvent.layout.width,
                            height: nativeEvent.layout.height,
                        },
                    });
                }}
                onPressIn={() => this.setState({isHighlighted: true})}
                onPressOut={() => this.setState({isHighlighted: false})}
                onPress={this.props.onPress}
                disabled={this.props.disabled}
                testID={this.props.testID}
                accessible={true}
                accessibilityLabel={this.props.accessibilityLabel}
                accessibilityRole={'button'}
                hitSlop={
                    this.props.hitSlop
                        ? this.props.hitSlop
                        : this.calculateHitSlop()
                }
            >
                <View accessibilityLiveRegion={'polite' /*Android*/}>
                    {this.props.renderChildren({
                        backgroundColor: this.calculateBackgroundColor(),
                        foregroundColor: this.calculateTextColor(),
                        borderColor: this.calculateBorderColor(),
                        isHighlighted: this.state.isHighlighted,
                    })}
                </View>
            </TouchableWithoutFeedback>
        );
    }
}

// NOTE (bryan): These named-calculations are from the Zeplin button color spec.
export const buttonColorCalculator = {
    white: Color.white,

    offBlack: Color.offBlack,
    darkGray: wonderColorMixer.whiteWithTint(Color.offBlack, 0.64) as string,
    lightGray: wonderColorMixer.whiteWithTint(Color.offBlack, 0.32) as string,

    whiteTinted(tintHex: string): string {
        return wonderColorMixer.whiteWithTint(tintHex, 0.16);
    },
    whiteXTinted(tintHex: string): string {
        return wonderColorMixer.whiteWithTint(tintHex, 0.32);
    },
    whiteXXTinted(tintHex: string): string {
        return wonderColorMixer.whiteWithTint(tintHex, 0.64);
    },

    tintLight(tintHex: string): string {
        return wonderColorMixer.tintWithWhite(tintHex, 0.16);
    },
    tintXLight(tintHex: string): string {
        return wonderColorMixer.tintWithWhite(tintHex, 0.32);
    },
    tintDark(tintHex: string): string {
        return wonderColorMixer.tintWithOffBlack(tintHex, 0.32);
    },

    tintDarkOnTint(tintHex: string): string {
        return wonderColorMixer.mix(
            tintHex,
            buttonColorCalculator.tintDark(tintHex),
            0.32,
        );
    },
    tintDarkOnWhite(tintHex: string): string {
        return wonderColorMixer.mix(
            Color.white,
            buttonColorCalculator.tintDark(tintHex),
            0.16,
        );
    },
} as const;

export default ButtonBase;
