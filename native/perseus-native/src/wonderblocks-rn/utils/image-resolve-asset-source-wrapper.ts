import {Image, ImageResolvedAssetSource, Platform} from 'react-native';

// NOTE (Lilli): React native web doesn't support `Image.resolveAssetSource` and so this breaks
// our desktop Storybook without this platform check.
// https://github.com/necolas/react-native-web/issues/1666
export const imageResolveAssetSourceWrapper = (
    source: any,
): ImageResolvedAssetSource | null | undefined => // eslint-disable-next-line no-restricted-syntax
    Platform.OS === 'web' ? null : Image.resolveAssetSource(source);
