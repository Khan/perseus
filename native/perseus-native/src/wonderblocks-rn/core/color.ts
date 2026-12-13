import {mergeTheme} from './internal/merge-theme';
import {wonderColorMixer} from './internal/color-utils';

// Perseus Native change: Color and IllustrationColor live in palette.ts, so
// that internal/color-utils.ts can use them without a require cycle.
import {Color, IllustrationColor} from './palette';

export const DefaultTheme = {
    isDarkMode: false,

    chrome: {
        backgroundPrimary: Color.white,
        backgroundSecondary: Color.offWhite,
        backgroundDarkBlue: Color.darkBlue,
        backgroundPrimaryTransparent: '#FFFFFF00', // use for gradients
        backgroundDarkBlueTransparent: '#0B214900', // use for gradients
        horizontalRule: Color.offBlack16,
        overlay: Color.offBlack64,
        overlayLight: Color.white50,

        navBarBackground: Color.darkBlue,
        navBarShadowLight: Color.white16,
        navBarShadowDark: Color.black30,

        touchHighlight: Color.offBlack8,
        touchHighlightFullOpacity: '#EEEEEF', // same as touchHighlight, no alpha though

        // NOTE (bryan): touchHighlight is *great* for backgroundPrimary/backgroundSecondary,
        // but we need an even-darker touchHighlight when overlaying eg on AssignmentsRowItem.
        touchHighlightDarker: Color.offBlack32,

        fieldsetBorder: Color.offBlack50,
        hairline: Color.offBlack16,
        shadow: Color.offBlack8,
    },

    controls: {
        controlLight: Color.white,
        controlLightPressed: (backgroundColor: string): string =>
            wonderColorMixer.tintWithWhite(backgroundColor, 0.32), // TODO (jeremy, MOB-1484): Verify this with design, also check if we can type the incoming color better
        controlLightDisabled: Color.white50,

        controlDisabled: Color.offBlack32,
        controlDisabledLighterBlack: Color.offBlack16,

        controlPrimary: Color.blue,
        controlPrimaryPressed: wonderColorMixer.tintWithOffBlack(
            Color.blue,
            0.32,
        ) as string,

        controlSecondary: Color.offBlack50,
        controlSecondaryPressed: Color.offBlack,

        controlTertiary: Color.offBlack32,
        controlTertiaryPressed: Color.offBlack16, // TODO (jeremy, MOB-1484): verify with design

        controlDestructive: Color.red,
        controlDestructivePressed: wonderColorMixer.tintWithOffBlack(
            Color.red,
            0.32,
        ) as string,

        controlGreen: Color.green,
        controlGreenPressed: wonderColorMixer.tintWithOffBlack(
            Color.green,
            0.32,
        ) as string,

        // TODO (Lilli, MOB-4422): Reconcile these
        touchablePressed: Color.offBlack16,
        touchableActive: 'rgba(24, 101, 242, 0.08)',
        touchableActivePressed: 'rgba(24, 101, 242, 0.24)',
    },

    text: {
        textHeader: '#21242C',
        textPrimary: Color.offBlack,
        textSecondary: Color.offBlack64,
        textPrimaryLight: Color.white,
        textSecondaryLight: Color.white64,

        textDisabled: Color.offBlack32,
        textError: Color.red,
    },

    khanmigo: {
        navBarBackground: 'rgba(95, 30, 92, 1)',
    },

    mastery: {
        masteryGold: Color.gold,
        masteryBackground: Color.offBlack8,
        masteryFill: Color.purple,
        masteryArrowUp: Color.green,
        masteryArrowDown: 'rgb(199, 60, 40)', // TODO(abdul, MOB-1484): I pulled this from the mastery color used on our website. It should be standardized in designs.
        masteryArrowRight: Color.offBlack32,
        masteryRedDark: 'rgb(215, 44, 34)', // TODO (Lilli, MOB-1484): I pulled these red values from the Zeplin design docs using ColorPicker tool, but these really should get standardized in designs and fixed in code
        masteryRedLight: 'rgb(251, 109, 113)',
    },

    // We don't have switches in webapp so we have some custom values.
    androidSwitch: {
        trackOn: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.blue, backgroundColor, 0.32),
        trackOff: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.offBlack, backgroundColor, 0.5),
        thumbOn: Color.blue,
        thumbOff: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.offBlack, backgroundColor, 0.92),
    },

    myClassesAvatars: [
        Color.purple,
        Color.green,
        Color.darkBlue,
        Color.teal,
        wonderColorMixer.tintWithWhite(Color.blue, 0.32) as string,
    ],

    banners: {
        green: Color.green,
        blue: Color.blue,
        red: Color.red,
        gold: Color.gold,
    },

    // Colours that are in use in Zeplin/Figma, but need design to work out details
    // TODO (jeremy, MOB-1484): Move these to `chrome`, `controls`, or other key as needed.
    toBeDetermined: {
        infoBannerBackgroundColor: '#dff6ff', // MUSTDO (Lilli, MOB-4587): Once color(s) is(are) officially sent from design, update and move out of the tbd section

        // TODO(hannah): Most of these should probably be existing semantic
        // colors.
        checkmark: Color.green,
        searchFieldPlaceholderText: Color.offBlack50,
        searchFieldBackground: Color.offBlack8,
        // TODO (MOB-1484): Make a WB color type for this
        defaultPlaceholder: Color.offBlack16,
        urgentBannerShadow: Color.offBlack32,
        bulkEditingBar: Color.white50,
        masteryUnattained: Color.offBlack32,
        masteryBottomLine: Color.offBlack32,
        spinnerLight: Color.white,
        spinnerDark: Color.offBlack16,
    },

    clear: 'rgba(0,0,0,0)',
} as const;

export const DarkTheme = mergeTheme(DefaultTheme, {
    isDarkMode: true,

    chrome: {
        backgroundPrimary: Color.darkBlue,
        backgroundSecondary: '#091b3d',
        backgroundDarkBlue: Color.darkBlue,
        backgroundPrimaryTransparent: '#FFFFFF00', // use for gradients
        backgroundDarkBlueTransparent: '#0B214900', // use for gradients
        horizontalRule: Color.offWhite16,
        overlay: Color.offBlack64,
        overlayLight: Color.black30,

        touchHighlight: Color.offWhite16,
        hairline: Color.offWhite16,
    },
    controls: {
        controlLight: Color.offBlack,
        controlLightPressed: (backgroundColor: string): string =>
            wonderColorMixer.tintWithOffBlack(backgroundColor, 0.32),
        controlLightDisabled: Color.black50,

        controlSecondary: Color.white,
        controlSecondaryPressed: Color.white32,
        controlDestructive: Color.lightRed,
        controlDestructivePressed: wonderColorMixer.tintWithOffBlack(
            Color.lightRed,
            0.32,
        ) as string,
        controlPrimary: wonderColorMixer.tintWithWhite(Color.blue, 0.2),
        controlPrimaryPressed: wonderColorMixer.tintWithWhite(
            Color.blue,
            0.8,
        ) as string,
        controlTertiary: Color.offWhite32,
        controlTertiaryPressed: Color.offWhite16, // TODO (jeremy, MOB-1484): verify with design

        controlDisabled: Color.offWhite32,
    },
    text: {
        textHeader: '#a5bdff',
        textPrimary: Color.offWhite,
        textSecondary: Color.offWhite64,
    },
    toBeDetermined: {
        searchFieldPlaceholderText: Color.offWhite64,
        infoBannerBackgroundColor: '#222628',
        defaultPlaceholder: Color.offWhite16,
        searchFieldBackground: Color.offWhite8,

        masteryUnattained: Color.offWhite32,
    },

    // We don't have switches in webapp so we have some custom values.
    androidSwitch: {
        trackOn: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.blue, backgroundColor, 0.32),
        trackOff: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.offWhite, backgroundColor, 0.7),
        thumbOn: Color.blue,
        thumbOff: (backgroundColor: string): string =>
            wonderColorMixer.mix(Color.offWhite, backgroundColor, 0.42),
    },
});

export type Theme = typeof DefaultTheme;

// Most files should import from index.js rather than here.
export {Color as _Color, IllustrationColor as _IllustrationColor};
