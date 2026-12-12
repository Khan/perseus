import {Theme, DefaultTheme, DarkTheme} from './color';
import {createContext, useContext} from 'react';

/**
 * Theming! in the mobile app
 *
 * What are we doing here? It's essentially the same thing as @khanacademy/wonder-blocks-theming,
 * but with one theme for the whole app, instead of each component defining
 * its own little theme. It's possible (likely?) that down the road we'll want
 * to start splitting things out so that individual components have their own
 * little theme objects, but this is a good place to start.
 *
 * Why aren't we importing @khanacademy/wonder-blocks-theming? Well because our usage
 * is so simple, we would only end up importing a single thing (ThemeSwitcherContext),
 * and that object is currently locked down to the type `'default' | 'khanmigo'`, which
 * wouldn't actually work for us, because we want `'default' | 'dark'`.
 */

const themes = {
    default: DefaultTheme,
    dark: DarkTheme,
};

export type AvailableThemes = 'default' | 'dark';
export const ThemeSwitcherContext = createContext<AvailableThemes>('default');

// Perseus Native change: the app reads dark mode from Redux; here the host
// picks the theme with ThemeSwitcherContext.
export const useTopLevelTheme = (): AvailableThemes =>
    useContext(ThemeSwitcherContext);

export const themeForName = (name: AvailableThemes) => {
    return themes[name];
};

export const useTheme = (): Theme => {
    const currentTheme = useContext(ThemeSwitcherContext);
    return themeForName(currentTheme);
};
