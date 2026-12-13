import {isGraphieUrl} from "../graphie/graphie-data";

/**
 * How web Perseus shows images in dark mode (renderer.css): it inverts
 * them, then turns the hue back, so black lines on white become light lines
 * on dark while a blue stays blue. Diagrams, which are most of Perseus's
 * images, then read well on a dark background.
 */
export const DARK_IMAGE_CSS_FILTER =
    "invert(1) hue-rotate(180deg) brightness(1.5)";

/**
 * `DARK_IMAGE_CSS_FILTER` as one colour matrix, for Skia: 4 rows of 5, the
 * last column an offset in 0–1. invert(1) is `1 - c`; hue-rotate(180deg)'s
 * rows each add up to 1, so after it the offset is 1 and the matrix is -H;
 * brightness(1.5) scales both. Alpha is kept.
 */
// prettier-ignore
export const DARK_IMAGE_COLOR_MATRIX: ReadonlyArray<number> = [
    0.861, -2.145, -0.216, 0, 1.5,
    -0.639, -0.645, -0.216, 0, 1.5,
    -0.639, -2.145, 1.284, 0, 1.5,
    0, 0, 0, 1, 0,
];

/**
 * Whether web Perseus inverts this image in dark mode: PNGs, SVGs and
 * graphies, but not photos (JPEGs). Authors turn it off for one image with
 * `?dark-mode=off` on its URL, which on the web works by making the URL no
 * longer end in `.png` or `.svg`; any query string does the same here.
 */
export function invertsInDarkMode(url: string): boolean {
    if (/[?&]dark-mode=/.test(url)) {
        return false;
    }
    return isGraphieUrl(url) || /\.(png|svg)$/.test(url);
}
