import {act} from "@testing-library/react";

import type {Mock} from "@rstest/core";

/**
 * Mocks image loading done by the ImageLoader component to immediately trigger
 * the load event.
 * @returns A function to unmock the image loading
 */
export const mockImageLoading = (options?: {
    naturalWidth?: number;
    naturalHeight?: number;
}) => {
    const originalImage = window.Image;

    // A `function`, not an arrow: the code under test calls `new Image()`,
    // and some test runners construct a mock's implementation with `new`.
    const mockImage = rs.fn(function () {
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        const img = {
            naturalWidth: options?.naturalWidth,
            naturalHeight: options?.naturalHeight,
        } as HTMLImageElement;
        // Immediately trigger onload using setTimeout to ensure it happens after render
        setTimeout(() => {
            if (img.onload) {
                act(() => {
                    img.onload!(new Event("load"));
                });
            }
        }, 0);

        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        global.fetch = rs.fn((url) => {
            return Promise.resolve({
                text: () => Promise.resolve(""),
                ok: true,
            });
        }) as Mock;

        return img;
    });

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    window.Image = mockImage as any;

    return () => {
        window.Image = originalImage;
    };
};
