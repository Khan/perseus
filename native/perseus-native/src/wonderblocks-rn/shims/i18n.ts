// Perseus Native change: the mobile app's i18n module, reduced to what the
// copied components use. The renderer is English-only for now.
import type {LanguageCode} from "./language-list";

export const getLanguageCode = (): LanguageCode => "en";

const label = (name: string) => name;

export const strings = {
    add_accessibility_label: label("Add"),
    check_small_accessibility_label: label("Check"),
    content_article_accessibility_label: label("Article"),
    content_exercise_accessibility_label: label("Exercise"),
    content_video_accessibility_label: label("Video"),
    correct_accessibility_label: label("Correct"),
    critical_accessibility_label: label("Critical"),
    delete_accessibility_label: label("Delete"),
    dismiss_accessibility_label: label("Dismiss"),
    hint_accessibility_label: label("Hint"),
    incorrect_accessibility_label: label("Incorrect"),
    info_accessibility_label: label("Info"),
    search_accessibility_label: label("Search"),
    settings_icon: label("Settings"),
    sortable_arrow_down_small_accessibility_label: label("Sort descending"),
    sortable_arrow_up_small_accessibility_label: label("Sort ascending"),
    success_accessibility_label: label("Success"),
    warning_accessibility_label: label("Warning"),
    zoom_in_accessibility_label: label("Zoom in"),
    zoom_out_accessibility_label: label("Zoom out"),
    scratchpad_accessibility_label: label("Scratchpad"),
};
