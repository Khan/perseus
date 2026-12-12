import * as React from 'react';
import {TouchableWithoutFeedback, View} from 'react-native';

import {Spacing} from '../core';
import type {Props} from './types';
import {useTheme} from '../core/use-theme';
import {Theme} from '../core/color';

const backgroundColor = (
    theme: Theme,
    props: Props,
    isHighlighted: boolean,
): string => {
    if (props.disabled) {
        return theme.clear;
    }

    if (props.active) {
        return isHighlighted
            ? theme.controls.touchableActivePressed
            : theme.controls.touchableActive;
    }
    return isHighlighted ? theme.controls.touchablePressed : theme.clear;
};

const touchHighlightShape = (
    props: Props,
): {
    borderRadius?: number;
    borderTopLeftRadius?: number;
    borderBottomLeftRadius?: number;
    borderBottomRightRadius?: number;
    borderTopRightRadius?: number;
} => {
    const cornerSize =
        props.touchHighlightCornerSize === 'large'
            ? Spacing.borderRadiusLarge_8
            : Spacing.borderRadiusSmall_4;

    switch (props.touchHighlightShape) {
        case 'rounded':
            return {borderRadius: cornerSize};
        case 'rounded-top':
            return {
                borderTopLeftRadius: cornerSize,
                borderTopRightRadius: cornerSize,
            };
        case 'rounded-bottom':
            return {
                borderBottomLeftRadius: cornerSize,
                borderBottomRightRadius: cornerSize,
            };
    }

    return {};
};

const Touchable = (props: Props) => {
    const [isHighlighted, setIsHighlighted] = React.useState(false);

    const shape = touchHighlightShape(props);
    const theme = useTheme();

    const content = (
        <View
            style={[
                !props.noFlex && {flex: 1},
                shape,
                // The default background goes BEFORE `props.style` so callers
                // can override it (e.g. a filled/prominent cell with a blue
                // background). Previously this object was last and silently won
                // over any `style.backgroundColor`.
                {
                    backgroundColor: theme.chrome.backgroundPrimary,
                },
                props.style,
            ]}
        >
            <View
                style={[
                    {
                        backgroundColor: backgroundColor(
                            theme,
                            props,
                            isHighlighted,
                        ),
                    },
                    !props.noFlex && {flex: 1},
                    shape,
                ]}
            >
                {props.renderChildren({isHighlighted: isHighlighted})}
            </View>
        </View>
    );

    return props.onPress ? (
        <TouchableWithoutFeedback
            onPressIn={() => setIsHighlighted(true)}
            onPressOut={() => setIsHighlighted(false)}
            onPress={props.onPress}
            disabled={props.disabled}
            accessibilityRole={'button'}
            accessibilityLabel={props.accessibilityLabel}
            accessible={true}
            testID={props.testID}
        >
            {content}
        </TouchableWithoutFeedback>
    ) : (
        <View accessibilityLabel={props.accessibilityLabel}>{content}</View>
    );
};

export default Touchable;
