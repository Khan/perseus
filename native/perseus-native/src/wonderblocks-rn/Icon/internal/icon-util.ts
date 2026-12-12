import type {IconName} from '../Icon';
import {_images} from '../icon-assets';
import {imageResolveAssetSourceWrapper} from '../../utils/image-resolve-asset-source-wrapper';

export const _sizeForIcon = (
    name: IconName,
): {
    height: number;
    width: number;
} => {
    const image = loadIcon(name);
    const result = imageResolveAssetSourceWrapper(image);

    return {
        height: result?.height ?? 0,
        width: result?.width ?? 0,
    };
};

export const loadIcon = (name: IconName): undefined | number => {
    if (_images[name]) {
        return _images[name];
    } else {
        // Cause a red-screen in dev-mode but let flow and RN handle it gracefully in production
        // eslint-disable-next-line no-console
        console.error(`Unknown icon name: ${name}`);
    }
};
