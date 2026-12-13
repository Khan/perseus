import * as React from "react";
import {Text, View} from "react-native";

import {ErrorBoundary} from "./error-boundary";
import {useWidgetPath} from "./store/hooks";
import {createThemedStyles} from "./ui/theme";
import {getWidget} from "./widgets/registry";

import type {PerseusWidget} from "@khanacademy/perseus-core";

/**
 * Renders the widget for a `[[☃ type id]]` placeholder from the registry,
 * or a placeholder box for a type that isn't ported yet.
 */
export const WidgetSlot = React.memo(function WidgetSlot({
    widgetId,
    widget,
    widgetIndex,
}: {
    widgetId: string;
    widget: PerseusWidget | undefined;
    widgetIndex: number;
}) {
    const path = useWidgetPath(widgetId);
    const styles = useStyles();
    if (widget == null) {
        return (
            <Text style={styles.missing}>{`[${widgetId}: no options]`}</Text>
        );
    }
    const entry = getWidget(widget.type);
    if (entry == null) {
        return (
            <View
                style={styles.placeholder}
                testID={`widget-placeholder-${widgetId}`}
            >
                <Text style={styles.placeholderText}>{widgetId}</Text>
            </View>
        );
    }
    const Component = entry.component;
    return (
        <ErrorBoundary label={widgetId}>
            <Component
                widgetId={widgetId}
                path={path}
                options={widget.options}
                isStatic={widget.static === true}
                widgetIndex={widgetIndex}
            />
        </ErrorBoundary>
    );
});

const useStyles = createThemedStyles((colors) => ({
    placeholder: {
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: colors.subtle,
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
        marginVertical: 2,
        alignSelf: "flex-start",
    },
    placeholderText: {color: colors.subtle, fontSize: 15},
    missing: {color: colors.red},
}));
