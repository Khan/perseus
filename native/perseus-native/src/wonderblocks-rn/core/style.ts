import {Theme} from './color';

/*
 * The "official" Wonder Blocks shadow. Spread this into any view's style or
 * StyleSheet entry to get a drop shadow for free!
 */
export const shadow = (theme: Theme) =>
    ({
        /* iOS */
        shadowColor: theme.chrome.shadow,
        shadowOffset: {height: 2, width: 0},
        shadowRadius: 4, // TODO (MOB-1215): Make these consts in spacing

        // Our shadow colour includes the appropriate alpha component,
        // so for the shadow to render correctly we need to use 100% opacity
        // See RN docs on `shadowOpacity`.
        shadowOpacity: 100,

        /* Android */
        elevation: 1, // TODO (MOB-1215): Should this be 1 or bigger than that? See on Android 1 isn't much of a shadow
    } as const);

/*
 * The shadow from the explore cards designs. Maybe should become official
 * larger shadow or something. TODO (MOB-1215)
 */
export const shadowLarge = (theme: Theme) =>
    ({
        /* iOS */
        shadowColor: theme.chrome.shadow,
        shadowOffset: {height: 4, width: 0},
        shadowRadius: 16, // TODO (MOB-1215): Make these consts in spacing or something

        // Our shadow colour includes the appropriate alpha component,
        // so for the shadow to render correctly we need to use 100% opacity
        // See RN docs on `shadowOpacity`.
        shadowOpacity: 100,

        /* Android */
        // Originally this was 16, but Louis thought it was too dark. We settled on
        // 4 for now and can adjust as needed.
        // https://khanacademy.slack.com/archives/CE40VSECX/p1549569451011000?thread_ts=1549567486.001600&cid=CE40VSECX
        elevation: 4, // TODO (MOB-1215): Make these consts in spacing or something. Search for 'elevation' elsewhere and clean up as well.
    } as const);
