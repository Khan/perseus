import {CoreWidgetRegistry} from "@khanacademy/perseus-core";

import type {Alignment, Version} from "@khanacademy/perseus-core";

/**
 * What a widget registers about itself with `@khanacademy/perseus-core` that
 * the schema's types don't say.
 */
export type WidgetRegistration = {
    /** The current version of the widget's options. */
    version: Version;
    /** The alignments the widget supports, the default one first. */
    supportedAlignments: ReadonlyArray<Alignment>;
    /** The alignment the widget gets when it sets none. */
    defaultAlignment: Alignment;
};

/**
 * Returns what the widget of the given type has registered with
 * `@khanacademy/perseus-core`. Throws when no widget of that type is
 * registered.
 */
export function readWidgetRegistration(widgetType: string): WidgetRegistration {
    if (!CoreWidgetRegistry.isWidgetRegistered(widgetType)) {
        throw new Error(
            `The "${widgetType}" widget isn't registered with ` +
                "@khanacademy/perseus-core",
        );
    }
    return {
        version: CoreWidgetRegistry.getCurrentVersion(widgetType),
        supportedAlignments:
            CoreWidgetRegistry.getSupportedAlignments(widgetType),
        defaultAlignment: CoreWidgetRegistry.getDefaultAlignment(widgetType),
    };
}
