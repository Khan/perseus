import * as React from 'react';
import {Text, View, Platform, StyleProp, ViewStyle} from 'react-native';
import {computeFontsWithLocaleSpecificFeatures} from './internal/lineHeight-utils';
import {getLanguageCode} from '../shims/i18n';
import {LanguageCode} from '../shims/language-list';
import {useTheme} from './use-theme';

// types
export type Props = {
    containerStyle?: StyleProp<ViewStyle>;
    children?: React.ReactNode;
    textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
    /**
     * The text's color
     * Default: theme.text.textPrimary
     */
    color?: string;
    // Add other <Text /> props here that we want to allow to pass
    // through to the <Text /> component (essentially whitelisted)
    numberOfLines?: number;
    adjustsFontSizeToFit?: boolean;
    minimumFontScale?: number;
    allowFontScaling?: boolean;
    testID?: string;
    accessibilityLabel?: string;
    onPress?: () => Record<any, any>;
};

const getMainFont = (locale: LanguageCode) => {
    if (locale === 'bn') {
        return 'NotoSansBengali';
    } else if (locale === 'hy') {
        return 'NotoSansArmenian';
    } else if (locale === 'ka') {
        return 'NotoSansGeorgian';
    } else if (locale === 'hi') {
        return 'NotoSansDevanagari';
    } else {
        return 'Lato';
    }
};
// Used for FontRendering Story to test line-heights
export const __getMainFont = getMainFont;

// styles
const MainFont = getMainFont(getLanguageCode());

export type FontFace = 'black' | 'bold' | 'regular' | 'italic';

export const MainFontBlack = `${MainFont}-Black`;
export const MainFontBold = `${MainFont}-Bold`;
export const MainFontRegular = `${MainFont}-Regular`;
export const MainFontItalic = `${MainFont}-Italic`;
// TODO (MOB-4720): Figure out serif font later
export const Serif: string = Platform.select({
    ios: () => 'Georgia',
    android: () => 'serif',
    web: () => 'serif', // Needed for desktop Storybook
})!();
export const InconsolataRegular = 'Inconsolata-Regular';

export type FontStyle =
    | 'title'
    | 'tagline'
    | 'headingLarge'
    | 'headingMedium'
    | 'headingSmall'
    | 'headingXSmall'
    | 'navBarTitle'
    | 'blockSerif'
    | 'bodySerif'
    | 'bodyMonospace'
    | 'body'
    | 'buttonLarge'
    | 'labelLarge'
    | 'labelMedium'
    | 'labelSmall'
    | 'labelSmallBold'
    | 'labelXSmall'
    | 'caption'
    | 'sectionHeader'
    | 'footnote';

export type Font = {
    fontFamily: string;
    fontSize: number;
    letterSpacing?: number;
    lineHeight: number;
    paddingTop?: number;
    paddingBottom?: number;
};

// NOTE (bryan): see wonderblocks' typestyles here
// https://github.com/Khan/wonder-blocks/blob/master/packages/wonder-blocks-typography/util/styles.js
const fontsWithoutLocaleSpecificFeatures: Partial<Record<FontStyle, Font>> = {
    title: {fontFamily: MainFontBlack, fontSize: 28, lineHeight: 32},
    tagline: {fontFamily: MainFontRegular, fontSize: 20, lineHeight: 24},
    headingLarge: {fontFamily: MainFontBold, fontSize: 24, lineHeight: 28},
    headingMedium: {fontFamily: MainFontBold, fontSize: 22, lineHeight: 26},
    headingSmall: {fontFamily: MainFontBold, fontSize: 20, lineHeight: 24},
    headingXSmall: {
        fontFamily: MainFontBold,
        fontSize: 12,
        letterSpacing: 0.6,
        lineHeight: 16,
    },
    navBarTitle: {
        fontFamily: MainFontBold,
        fontSize: 18,
        lineHeight: 20,
    },
    blockSerif: {fontFamily: MainFontRegular, fontSize: 22, lineHeight: 28},
    bodySerif: {fontFamily: Serif, fontSize: 18, lineHeight: 22},
    bodyMonospace: {
        fontFamily: InconsolataRegular,
        fontSize: 17,
        lineHeight: 22,
    },
    body: {fontFamily: MainFontRegular, fontSize: 16, lineHeight: 22},
    buttonLarge: {fontFamily: MainFontBold, fontSize: 18, lineHeight: 20}, // NOTE (Lilli): Also non-canonical
    labelLarge: {fontFamily: MainFontBold, fontSize: 16, lineHeight: 20},
    labelMedium: {fontFamily: MainFontRegular, fontSize: 16, lineHeight: 20},
    labelSmall: {fontFamily: MainFontRegular, fontSize: 14, lineHeight: 18},
    labelSmallBold: {fontFamily: MainFontBold, fontSize: 14, lineHeight: 18}, // NOTE (bryan): This is non-canonical (for now): https://khanacademy.slack.com/archives/C8Z9DSKC7/p1526683681000090
    labelXSmall: {fontFamily: MainFontRegular, fontSize: 12, lineHeight: 16},
    caption: {fontFamily: MainFontRegular, fontSize: 14, lineHeight: 20},
    sectionHeader: {fontFamily: MainFontRegular, fontSize: 12, lineHeight: 14}, // NOTE (bryan): Another non-canonical font, this one's for vanilla-ish sectioned tableviews, like the one in Manage Teachers.
    footnote: {fontFamily: MainFontRegular, fontSize: 12, lineHeight: 18},
};

// Used for FontRendering Story to test line-heights
export const __fontsWithoutLocaleSpecificFeatures =
    fontsWithoutLocaleSpecificFeatures;

export const fonts: Record<FontStyle, Font> =
    computeFontsWithLocaleSpecificFeatures(
        fontsWithoutLocaleSpecificFeatures,
        getLanguageCode(),
    );

// TODO(arabic): Uncomment when we're ready to turn on arabic
/*
// NOTE(shawn): Fonts for Arabic generally feel small across the board. Let's scale them up!
const scaleSizeForArabic = (fonts: Partial<Record<FontStyle, Font>>) => {
    const scaleFactor = 1.2;

    Object.keys(fonts).forEach((keyRaw) => {
        const key = keyRaw as keyof typeof fonts;
        const item = fonts[key]!;
        if (!item.fontSize || !item.lineHeight) {
            return;
        }

        item.fontSize = Math.round(item.fontSize * scaleFactor);
        item.lineHeight = Math.round(item.lineHeight * scaleFactor);
    });
};

if (getLanguageCode() === 'ar') {
    scaleSizeForArabic(fonts);
}
*/

// implementation
const renderLabel = (props: Props, font: Font) => {
    // Peel off props we don't want to spread into the <Text /> component
    const {containerStyle, textAlign, color, ...extraTextProps} = props;
    // "Rules of hooks" wants us to not use a hook here, because `renderLabel` isn't
    // a component. But it's only ever used as the sole body of the typographic label
    // components, so this is actually fine.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const theme = useTheme();

    return (
        <View style={containerStyle}>
            <Text
                style={[
                    font,
                    {color: color || theme.text.textPrimary},
                    textAlign && {textAlign},
                ]}
                {...extraTextProps}
            >
                {props.children}
            </Text>
        </View>
    );
};

// Used for FontRendering Story to test line-heights
export const __renderLabel = renderLabel;

// All label components must be below this line!
// Eslint assumes that any components
// defined below are allowed to have raw text strings as children.

export const Title = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.title);
};

export const Tagline = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.tagline);
};

export const HeadingLarge = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.headingLarge);
};

export const HeadingMedium = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.headingMedium);
};

export const HeadingSmall = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.headingSmall);
};

export const HeadingXSmall = (props: Props): React.ReactElement => {
    let text = props.children;

    // TODO (jeremy): Iterate through a mixed set of children nodes and
    // uppercase them.
    if (text != null && typeof text === 'string') {
        text = text.toUpperCase();
    }

    const capitalizedProps = {
        ...props,
        children: text,
    } as const;
    return renderLabel(capitalizedProps, fonts.headingXSmall);
};

export const NavBarTitle = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.navBarTitle);
};

export const BlockSerif = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.blockSerif);
};

export const BodySerif = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.bodySerif);
};

export const BodyMonospace = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.bodyMonospace);
};

export const Body = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.body);
};

export const ButtonLarge = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.buttonLarge);
};

export const LabelLarge = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.labelLarge);
};

export const LabelMedium = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.labelMedium);
};

export const LabelSmall = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.labelSmall);
};

export const LabelSmallBold = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.labelSmallBold);
};

export const LabelXSmall = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.labelXSmall);
};

export const Caption = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.caption);
};

export const Footnote = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.footnote);
};

export const SectionHeader = (props: Props): React.ReactElement => {
    return renderLabel(props, fonts.sectionHeader);
};
