// Perseus Native change: moved here from color.ts so that
// internal/color-utils.ts can import the palette without a require cycle
// through color.ts.

// NOTE (bryan): these are copied-over from:
// https://github.com/Khan/wonder-blocks/blob/master/packages/wonder-blocks-color/index.js
// TODO (jeremy): unexport this and use DefaultTheme everywhere // Note (Lilli): Or just move these into Semantic Color?
export const Color = {
    // Product
    blue: '#1865F2',
    purple: '#9059ff',
    green: '#00A60E',
    gold: '#FFB100',
    red: '#D92916',
    lightRed: '#fc4b37',
    controlLightBlue: '#3a7efc',

    // Neutral
    offBlack: '#21242C',
    offBlack64: 'rgba(33, 36, 44, 0.64)',
    offBlack50: 'rgba(33, 36, 44, 0.50)',
    offBlack32: 'rgba(33, 36, 44, 0.32)',
    offBlack16: 'rgba(33, 36, 44, 0.16)',
    offBlack8: 'rgba(33, 36, 44, 0.08)',

    offWhite: '#F7F8FA',
    offWhite64: 'rgba(247, 248, 250, 0.64)',
    offWhite32: 'rgba(247, 248, 250, 0.32)',
    offWhite16: 'rgba(247, 248, 250, 0.16)',
    offWhite8: 'rgba(247, 248, 250, 0.08)',
    white: '#FFFFFF',
    white64: 'rgba(255, 255, 255, 0.64)',
    white50: 'rgba(255, 255, 255, 0.50)',
    white32: 'rgba(255, 255, 255, 0.32)',
    white16: 'rgba(255, 255, 255, 0.16)',

    black30: 'rgba(0,0,0,0.3)',
    black50: 'rgba(0,0,0,0.5)',

    // Brand
    darkBlue: '#0B2149',
    teal: '#14BF96',
    lightBlue: '#37C5FD',
    pink: '#FA50AE',
} as const;

// TODO (bryan, MOB-1484): Pull the full palette from Zeplin into here.
// https://zpl.io/25gQeL3
export const IllustrationColor = {
    teal4: '#00e5ae',
} as const;
