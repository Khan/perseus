import {PixelRatio} from 'react-native';

// NOTE (bryan): This is a nearly-exact copy of:
// https://github.com/Khan/wonder-blocks/blob/master/packages/wonder-blocks-spacing/index.js
// ...it only differs in `export default Spacing`.
const Spacing = {
    // Named
    xxxxSmall_2: PixelRatio.roundToNearestPixel(2) as number,
    xxxSmall_4: PixelRatio.roundToNearestPixel(4) as number,
    xxSmall_6: PixelRatio.roundToNearestPixel(6) as number,
    xSmall_8: PixelRatio.roundToNearestPixel(8) as number,
    small_12: PixelRatio.roundToNearestPixel(12) as number,
    medium_16: PixelRatio.roundToNearestPixel(16) as number,
    large_24: PixelRatio.roundToNearestPixel(24) as number,
    xLarge_32: PixelRatio.roundToNearestPixel(32) as number,
    xxLarge_48: PixelRatio.roundToNearestPixel(48) as number,
    xxxLarge_64: PixelRatio.roundToNearestPixel(64) as number,
    borderRadiusSmall_4: PixelRatio.roundToNearestPixel(4) as number,
    borderRadiusLarge_8: PixelRatio.roundToNearestPixel(8) as number,
    listBottomPadding_24: PixelRatio.roundToNearestPixel(24) as number,
} as const;

export type VALID_PRIMARY_SPACING = 4 | 8 | 16 | 32 | 64;
export type VALID_SECONDARY_SPACING = 6 | 12 | 24 | 48;
export type VALID_SPACING = VALID_PRIMARY_SPACING | VALID_SECONDARY_SPACING;

export default Spacing as typeof Spacing;
