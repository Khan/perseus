import type {FontStyle, Font} from '../typography';
import {LanguageCode} from '../../shims/language-list';

export const computeFontsWithLocaleSpecificFeatures = (
    fontsWithoutLocaleSpecificFeatures: Partial<Record<FontStyle, Font>>,
    languageCode: LanguageCode,
): Record<FontStyle, Font> => {
    const fonts: Partial<Record<FontStyle, Font>> = {};
    for (const fontStyleString of Object.keys(
        fontsWithoutLocaleSpecificFeatures,
    )) {
        const fontStyle =
            fontStyleString as keyof typeof fontsWithoutLocaleSpecificFeatures;
        fonts[fontStyle] = {
            ...fontsWithoutLocaleSpecificFeatures[fontStyle]!,
            lineHeight:
                lineHeightForFont(fontStyle, languageCode) ||
                fontsWithoutLocaleSpecificFeatures[fontStyle]!.lineHeight,
            paddingTop: paddingTopForFont(fontStyle, languageCode),
            paddingBottom: paddingBottomForFont(fontStyle, languageCode),
        };
    }

    return fonts as Record<FontStyle, Font>;
};

export const needsTallLines = ['bn', 'ka', 'hi', 'mr', 'pa'];

type LanguageCodeFontStyleMappingObject = Partial<
    Record<LanguageCode, Partial<Record<FontStyle, number>>>
>;

const getNumber = (
    obj: LanguageCodeFontStyleMappingObject,
    lang: LanguageCode,
    fontStyle: FontStyle,
    defaultValue: number | undefined,
) => {
    const olang = obj[lang];
    if (olang == null || olang == undefined) {
        return defaultValue;
    }

    return olang[fontStyle] || defaultValue;
};

/**
 * This allows us to have specific line heights for specific languages.
 * NOTE(bryan): see wonderblocks' typestyles here:
 * https://github.com/Khan/wonder-blocks/blob/master/packages/wonder-blocks-typography/src/styles.js
 * NOTE(abdul): The above url is only for default values, not language specific ones.
 *
 * NOTE(abdul): These numbers are hand-picked by trying out all the characters
 * for the language in question in WonderBlocksDemo/index.js
 *
 * NOTE(Lilli): Most of our Indian-scripts should probably just use the same values,
 * since they're all very close (or overlapping or the same) in terms of the glyphs.
 * I'm calling it `Brahmi`, since that's the common-ancestor script. Moving to the
 * shared values will increase things slightly for Bengala, in the padding-top area,
 * but I think that's ok.
 */
const brahmiLangsLineHeights = {
    headingSmall: 30,
    headingXSmall: 18,
    bodySerif: 28,
    bodyMonospace: 24,
    body: 24,
    labelLarge: 24,
    labelMedium: 22,
    labelSmall: 20,
    labelSmallBold: 20,
};
const lineHeightsForTextStyleByLocale: LanguageCodeFontStyleMappingObject = {
    bn: {
        ...brahmiLangsLineHeights,
    },
    ka: {
        navBarTitle: 22,
    },
    hi: {
        ...brahmiLangsLineHeights,
    },
    mr: {
        ...brahmiLangsLineHeights,
    },
    pa: {
        ...brahmiLangsLineHeights,
    },
};

const lineHeightForFont = (
    fontStyle: FontStyle,
    languageCode: LanguageCode,
): number | null | undefined =>
    getNumber(
        lineHeightsForTextStyleByLocale,
        languageCode,
        fontStyle,
        undefined,
    );

/**
 * This allows us to push down the baseline of the text for specific languages.
 * NOTE(abdul): These numbers are hand-picked by trying out all the characters
 * for the language in question in WonderBlocksDemo/index.js
 */
const brahmiLangsPaddingTop = {
    title: 10,
    tagline: 8,
    headingLarge: 10,
    headingMedium: 10,
    headingXSmall: 4,
    navBarTitle: 10,
    blockSerif: 6,
    bodyMonospace: 4,
    labelSmall: 2,
    labelMedium: 2,
    labelLarge: 2,

    /*
     * NOTE(Lilli): These font styles were missing from this utility file. I
     * think it's because they are set using line-height. I won't block the
     * 7.12.0 release for this, but, on the `next` branch, after the Punjabi bug
     * is fixed, I'll maybe revisit this whole file... I think there's a better way
     */
    /*
        headingSmall: 0,
        bodySerif: 0,
        body: 0,
        buttonLarge: 0,
        labelSmallBold: 0,
        labelXSmall: 0,
        caption: 0,
        sectionHeader: 0,
        footnote: 0,
     */
};
const paddingTopForTextStyleByLocale: LanguageCodeFontStyleMappingObject = {
    bn: {
        ...brahmiLangsPaddingTop,
    },
    hi: {
        ...brahmiLangsPaddingTop,
    },
    mr: {
        ...brahmiLangsPaddingTop,
    },
    pa: {
        ...brahmiLangsPaddingTop,
    },
};

/**
 * This allows us to push up the baseline of the text for specific languages.
 * NOTE(abdul): These numbers are hand-picked by trying out all the characters
 * for the language in question in WonderBlocksDemo/index.js
 */
const brahmiLangsPaddingBottom = {
    bodyMonospace: 1,
};
const paddingBottomForTextStyleByLocale: LanguageCodeFontStyleMappingObject = {
    ka: {
        title: 1,
        headingLarge: 1,
        headingMedium: 1,
        headingSmall: 1,
        headingXSmall: 1,
        navBarTitle: 1,
        bodyMonospace: 1,
        blockSerif: 1,
        labelLarge: 1,
        labelMedium: 1,
        labelSmall: 1,
        labelXSmall: 1,
    },
    bn: {
        ...brahmiLangsPaddingBottom,
    },
    hi: {
        ...brahmiLangsPaddingBottom,
    },
    mr: {
        ...brahmiLangsPaddingBottom,
    },
    pa: {
        ...brahmiLangsPaddingBottom,
    },
};

const paddingTopForFont = (fontStyle: FontStyle, languageCode: LanguageCode) =>
    getNumber(paddingTopForTextStyleByLocale, languageCode, fontStyle, 0);

const paddingBottomForFont = (
    fontStyle: FontStyle,
    languageCode: LanguageCode,
) => getNumber(paddingBottomForTextStyleByLocale, languageCode, fontStyle, 0);
