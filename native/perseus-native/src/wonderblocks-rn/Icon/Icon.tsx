import * as React from 'react';
import {Image, ImageProps, Platform} from 'react-native';
// Perseus Native change: not the '../' barrel (require cycle).
import {useTheme} from '../core/use-theme';

import {_defaultAccessibilityLabelForIcon, _images, icons} from './icon-assets';
import {loadIcon} from './internal/icon-util';

export type IconName = keyof typeof icons | keyof typeof _images;

/**
 * Describes which icon, from the Wonderblocks icon set, to use. Default icons
 * are all 16x16 or 24x24, with padding baked in. Cropped icons are fully cropped,
 * with no horizontal or vertical padding. In-line icons may have some vertical padding
 * baked in, so that when they are placed along side of text, they look visually
 * balanced.
 */
type Props = {
    icon: IconName;
    /// The tint-color for the glyph. Defaults to Color.offBlack
    color?: string;
    style?: ImageProps['style'];
    accessibilityLabel?: string;
};

const Icon = (props: Props): React.ReactElement => {
    const image = loadIcon(props.icon);

    const theme = useTheme();
    const tintColor = props.color || theme.text.textPrimary;
    const tintColorStyle = {tintColor: tintColor} as const;
    const accessibilityLabel =
        props.accessibilityLabel ||
        _defaultAccessibilityLabelForIcon(props.icon);

    // NOTE (Lilli): For some reason, when running Storybook on desktop browsers,
    // images don't load unless you set the height/width, so this does that for
    // this case. I don't love using `endsWith`, but for web's WB Icon, y'all have
    // a prop to set the size, but on mobile, the size is inferred from the intrinsic
    // size of the image asset itself, so all we need to do is chose the right
    // asset by name. So this is a quick way to get to the size...
    const webSpecificProps = Platform.select({
        web: {
            width: props.icon.endsWith('small') ? 16 : 24,
            height: props.icon.endsWith('small') ? 16 : 24,
        },
    });

    return (
        <Image
            source={image!}
            style={[
                webSpecificProps && {...webSpecificProps},
                tintColorStyle,
                props.style,
            ]}
            accessibilityLabel={accessibilityLabel}
        />
    );
};

export default Icon;
