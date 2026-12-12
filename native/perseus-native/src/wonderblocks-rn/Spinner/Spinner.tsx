import * as React from 'react';
import {Animated, Easing} from 'react-native';

type Size =
    /** Large: 96px */
    | 'large'
    /** Medium: 48px */
    | 'medium'
    /** Small: 24px */
    | 'small'
    /** Extra small: 16px */
    | 'xsmall';

const sizes: Partial<Record<Size, number>> = {
    xsmall: 16,
    small: 24,
    medium: 48,
    large: 96,
};

type Props = {
    color?: 'dark' | 'light';
    size?: Size;
};

const rotate = (rotation: Animated.Value) => {
    return Animated.sequence([
        Animated.timing(rotation, {
            // Spin 100 times before restarting
            toValue: 100,
            // 1100ms per rotation
            duration: 1100 * 100,
            // $FlowFixMe[method-unbinding]
            easing: Easing.linear,
            // Native drives 100 spins in a row without needing to talk to JS,
            // so the spinner will continue smoothly regardless of whether the
            // JS thread is busy.
            useNativeDriver: true,
            // Setting this to false makes it clear that other components
            // (specifically our SectionList in `ResultsList.js`) shouldn't
            // wait for this animation to finish before doing potentially
            // costly work.
            isInteraction: false,
        }),
        Animated.timing(rotation, {
            toValue: 0,
            duration: 0,
            // $FlowFixMe[method-unbinding]
            easing: Easing.linear,
            useNativeDriver: true,
            isInteraction: false,
        }),
    ]).start(({finished}) => {
        // If finished is false, it means the animation was interrupted.
        if (finished) {
            rotate(rotation);
        }
    });
};

/**
 * A circular progress spinner. Used for indicating any _indeterminate_
 * operation. Should be used by default in most places where a loading indicator
 * is needed.
 */
const Spinner = ({color = 'dark', size = 'large'}: Props) => {
    const rotation = React.useMemo(() => new Animated.Value(0), []);

    React.useEffect(() => {
        rotate(rotation);
        return () => rotation.stopAnimation();
    }, [rotation]);

    const sizeNum = sizes[size];
    const spinnerImage = colorAndSizeToAssetMap[color]![size]!;

    const interp = rotation.interpolate({
        // NOTE(jared): The input range is really 0-100, and Animated
        // apparently is happy to just modulus to 0-1, so this results
        // in 100 rotations over the course of the animation.
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.Image
            style={{
                width: sizeNum,
                height: sizeNum,
                transform: [{rotate: interp}],
            }}
            source={spinnerImage}
        />
    );
};

const colorAndSizeToAssetMap: Partial<
    Record<'dark' | 'light', Partial<Record<Size, number>>>
> = {
    light: {
        large: require('../../../assets/images/wb-spinner-white-96.png'),
        medium: require('../../../assets/images/wb-spinner-white-48.png'),
        small: require('../../../assets/images/wb-spinner-white-24.png'),
        xsmall: require('../../../assets/images/wb-spinner-white-16.png'),
    },
    dark: {
        large: require('../../../assets/images/wb-spinner-96.png'),
        medium: require('../../../assets/images/wb-spinner-48.png'),
        small: require('../../../assets/images/wb-spinner-24.png'),
        xsmall: require('../../../assets/images/wb-spinner-16.png'),
    },
};

export default Spinner;
