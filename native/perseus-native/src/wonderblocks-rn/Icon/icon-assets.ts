/// This is a useful object, akin to our DefaultTheme object, so that
/// developers can type `icons.caret_down` instead of passing around strings.
import type {IconName} from './Icon';
import {strings} from '../shims/i18n';

export const icons = {
    /// Padded icons
    add: 'add',
    caret_down_small: 'caret_down_small',
    caret_down: 'caret_down',
    caret_left_small: 'caret_left_small',
    caret_left: 'caret_left',
    caret_right_small: 'caret_right_small',
    caret_right: 'caret_right',
    caret_up_small: 'caret_up_small',
    caret_up: 'caret_up',
    check_small: 'check_small',
    content_article_small: 'content_article_small',
    content_article: 'content_article',
    content_exercise_small: 'content_exercise_small',
    content_exercise: 'content_exercise',
    content_video_small: 'content_video_small',
    content_video: 'content_video',
    correct: 'correct',
    critical: 'critical',
    delete: 'delete',
    dismiss_small: 'dismiss_small',
    dismiss: 'dismiss',
    hint: 'hint',
    incorrect: 'incorrect',
    info: 'info',
    info_small: 'info_small',
    restart: 'restart',
    search_small: 'search_small',
    search: 'search',
    settings_android: 'settings_android',
    sortable_arrow_down_small: 'sortable_arrow_down_small',
    sortable_arrow_up_small: 'sortable_arrow_up_small',
    success: 'success',
    warning: 'warning',
    warning_small: 'warning_small',
    zoom_in: 'zoom_in',
    zoom_out: 'zoom_out',

    /// Cropped icons
    caret_down_small_cropped: 'caret_down_small_cropped',
    caret_down_cropped: 'caret_down_cropped',
    caret_left_small_cropped: 'caret_left_small_cropped',
    caret_left_cropped: 'caret_left_cropped',
    caret_right_small_cropped: 'caret_right_small_cropped',
    caret_right_cropped: 'caret_right_cropped',
    caret_up_small_cropped: 'caret_up_small_cropped',
    caret_up_cropped: 'caret_up_cropped',
    check_small_cropped: 'check_small_cropped',
    hint_cropped: 'hint_cropped',
    dismiss_small_cropped: 'dismiss_small_cropped',
    dismiss_cropped: 'dismiss_cropped',

    /// Inline icons
    search_small_inline: 'search_small_inline',

    // NOTE (bryan): Non-canonical, but needed for our scratchpad
    scratchpad: 'scratchpad',
} as const;

/// Key: the image name. Value: the required image asset.
/// NOTE(abdul): images must live in the assets directory.
/// See https://phabricator.khanacademy.org/D52246
export const _images = {
    // NOTE (bryan): Is there a better way to do this? `require` requires a
    // string-literal, so I don't think I'm allowed to use a map function or
    // something like that. Holler if you know a better way!
    add: require('../../../assets/images/wonderblocks-icons/icons/add.png'),
    caret_down_small: require('../../../assets/images/wonderblocks-icons/icons/caret-down-small.png'),
    caret_down: require('../../../assets/images/wonderblocks-icons/icons/caret-down.png'),
    caret_left_small: require('../../../assets/images/wonderblocks-icons/icons/caret-left-small.png'),
    caret_left: require('../../../assets/images/wonderblocks-icons/icons/caret-left.png'),
    caret_right_small: require('../../../assets/images/wonderblocks-icons/icons/caret-right-small.png'),
    caret_right: require('../../../assets/images/wonderblocks-icons/icons/caret-right.png'),
    caret_up_small: require('../../../assets/images/wonderblocks-icons/icons/caret-up-small.png'),
    caret_up: require('../../../assets/images/wonderblocks-icons/icons/caret-up.png'),
    check_small: require('../../../assets/images/wonderblocks-icons/icons/check-small.png'),
    content_article_small: require('../../../assets/images/wonderblocks-icons/icons/content-article-small.png'),
    content_article: require('../../../assets/images/wonderblocks-icons/icons/content-article.png'),
    content_exercise_small: require('../../../assets/images/wonderblocks-icons/icons/content-exercise-small.png'),
    content_exercise: require('../../../assets/images/wonderblocks-icons/icons/content-exercise.png'),
    content_video_small: require('../../../assets/images/wonderblocks-icons/icons/content-video-small.png'),
    content_video: require('../../../assets/images/wonderblocks-icons/icons/content-video.png'),
    correct: require('../../../assets/images/wonderblocks-icons/icons/correct.png'),
    critical: require('../../../assets/images/wonderblocks-icons/icons/critical.png'),
    delete: require('../../../assets/images/wonderblocks-icons/icons/delete.png'),
    dismiss_small: require('../../../assets/images/wonderblocks-icons/icons/dismiss-small.png'),
    dismiss: require('../../../assets/images/wonderblocks-icons/icons/dismiss.png'),
    hint: require('../../../assets/images/wonderblocks-icons/icons/hint.png'),
    incorrect: require('../../../assets/images/wonderblocks-icons/icons/incorrect.png'),
    info: require('../../../assets/images/wonderblocks-icons/icons/info.png'),
    info_small: require('../../../assets/images/wonderblocks-icons/icons/info-small.png'),
    restart: require('../../../assets/images/wonderblocks-icons/icons/restart.png'),
    search_small: require('../../../assets/images/wonderblocks-icons/icons/search-small.png'),
    search: require('../../../assets/images/wonderblocks-icons/icons/search.png'),
    settings_android: require('../../../assets/images/wonderblocks-icons/icons/settings-android.png'),
    settings: require('../../../assets/images/Settings.png'),
    sortable_arrow_down_small: require('../../../assets/images/wonderblocks-icons/icons/sortable-arrow-down-small.png'),
    sortable_arrow_up_small: require('../../../assets/images/wonderblocks-icons/icons/sortable-arrow-up-small.png'),
    success: require('../../../assets/images/wonderblocks-icons/icons/success.png'),
    warning: require('../../../assets/images/wonderblocks-icons/icons/warning.png'),
    warning_small: require('../../../assets/images/wonderblocks-icons/icons/warning-small.png'),
    zoom_in: require('../../../assets/images/wonderblocks-icons/icons/zoom-in.png'),
    zoom_out: require('../../../assets/images/wonderblocks-icons/icons/zoom-out.png'),

    bookmark_saved: require('../../../assets/images/bookmark_saved.png'),
    bookmark: require('../../../assets/images/bookmark.png'),

    // TODO (Lilli): I don't know if these belong here, but I'm putting them here for now
    tab_activities: require('../../../assets/images/wonderblocks-icons/icons/tab_activities.png'),
    tab_bookmarks: require('../../../assets/images/wonderblocks-icons/icons/tab_bookmarks.png'),
    tab_home: require('../../../assets/images/wonderblocks-icons/icons/tab_home.png'),
    tab_search: require('../../../assets/images/wonderblocks-icons/icons/tab_search.png'),

    /// Cropped icons
    caret_down_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-down-small.png'),
    caret_down_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-down.png'),
    caret_left_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-left-small.png'),
    caret_left_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-left.png'),
    caret_right_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-right-small.png'),
    caret_right_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-right.png'),
    caret_up_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-up-small.png'),
    caret_up_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-caret-up.png'),

    check_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-check-small.png'),
    dismiss_small_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-dismiss-small.png'),
    dismiss_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-dismiss.png'),
    hint_cropped: require('../../../assets/images/wonderblocks-icons/cropped-icons/cropped-hint.png'),

    /// Inline icons
    search_small_inline: require('../../../assets/images/wonderblocks-icons/inline-icons/inline-search-small.png'),

    // NOTE (bryan): Non-canonical
    scratchpad: require('../../../assets/images/scratchpad_activate.png'),
} as const;

export const _defaultAccessibilityLabelForIcon = (
    icon: IconName,
): undefined | string => {
    switch (icon) {
        case 'add':
            return strings.add_accessibility_label;
        case 'caret_down_small':
        case 'caret_down':
        case 'caret_left_small':
        case 'caret_left':
        case 'caret_right_small':
        case 'caret_right':
        case 'caret_up_small':
        case 'caret_up':
        case 'caret_down_small_cropped':
        case 'caret_down_cropped':
        case 'caret_left_small_cropped':
        case 'caret_left_cropped':
        case 'caret_right_small_cropped':
        case 'caret_right_cropped':
        case 'caret_up_small_cropped':
        case 'caret_up_cropped':
            return undefined;
        case 'check_small':
        case 'check_small_cropped':
            return strings.check_small_accessibility_label;
        case 'content_article_small':
        case 'content_article':
            return strings.content_article_accessibility_label;
        case 'content_exercise_small':
        case 'content_exercise':
            return strings.content_exercise_accessibility_label;
        case 'content_video_small':
        case 'content_video':
            return strings.content_video_accessibility_label;
        case 'correct':
            return strings.correct_accessibility_label;
        case 'critical':
            return strings.critical_accessibility_label;
        case 'delete':
            return strings.delete_accessibility_label;
        case 'dismiss_small':
        case 'dismiss':
        case 'dismiss_small_cropped':
        case 'dismiss_cropped':
            return strings.dismiss_accessibility_label;
        case 'hint':
        case 'hint_cropped':
            return strings.hint_accessibility_label;
        case 'incorrect':
            return strings.incorrect_accessibility_label;
        case 'info':
        case 'info_small':
            return strings.info_accessibility_label;
        case 'search':
        case 'search_small':
        case 'search_small_inline':
            return strings.search_accessibility_label;
        case 'settings_android':
            return strings.settings_icon;
        case 'sortable_arrow_down_small':
            return strings.sortable_arrow_down_small_accessibility_label;
        case 'sortable_arrow_up_small':
            return strings.sortable_arrow_up_small_accessibility_label;
        case 'success':
            return strings.success_accessibility_label;
        case 'warning':
        case 'warning_small':
            return strings.warning_accessibility_label;
        case 'zoom_in':
            return strings.zoom_in_accessibility_label;
        case 'zoom_out':
            return strings.zoom_out_accessibility_label;
        case 'scratchpad':
            return strings.scratchpad_accessibility_label;
        default:
            return undefined;
    }
};
