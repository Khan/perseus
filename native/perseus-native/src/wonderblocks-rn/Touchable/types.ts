import * as React from 'react';
import {GestureResponderEvent, StyleProp, ViewStyle} from 'react-native';

export type RenderChildCallback = (props: {
    isHighlighted: boolean;
}) => React.ReactNode;

export type TouchHighlightShape =
    | 'square'
    | 'rounded'
    | 'rounded-top'
    | 'rounded-bottom';

export type TouchHighlightCornerSize = // default, 4 px rounded corner if TouchHighlightShape is 'rounded-*'
    'small' | 'large'; // 8 px rounded corner if TouchHighlightShape is 'rounded-*'

export type Props = {
    onPress?: ((evt: GestureResponderEvent) => void) | null;
    accessibilityLabel?: string;
    renderChildren: RenderChildCallback;
    touchHighlightShape?: TouchHighlightShape;
    touchHighlightCornerSize?: TouchHighlightCornerSize;
    noFlex?: boolean;
    active?: boolean;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    testID?: string;
};
