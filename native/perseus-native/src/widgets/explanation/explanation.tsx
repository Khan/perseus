import * as React from "react";
import {Pressable, Text, View} from "react-native";

import {Renderer} from "../../renderer";
import {ItemStoreProvider, useContentStore} from "../../store/hooks";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";
import * as WonderBlocks from "../../wonderblocks-rn";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusExplanationWidgetOptions} from "@khanacademy/perseus-core";

/**
 * The explanation widget: a button that shows or hides more content.
 *
 * As on the web, the widgets in the explanation keep their input apart
 * from the item's, in a store of their own, so they're never scored.
 */
function Explanation({
    widgetId,
    options,
}: NativeWidgetProps<PerseusExplanationWidgetOptions>) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const [expanded, setExpanded] = React.useState(false);
    const content = React.useMemo(
        () => ({
            content: options.explanation,
            widgets: options.widgets,
            images: {},
        }),
        [options.explanation, options.widgets],
    );
    const store = useContentStore(content);

    return (
        <View style={styles.container}>
            <Pressable
                testID={`explanation-${widgetId}-toggle`}
                role="button"
                aria-expanded={expanded}
                onPress={() => setExpanded(!expanded)}
                style={({pressed}) => [
                    styles.toggle,
                    pressed ? styles.pressed : null,
                ]}
            >
                <Text style={styles.prompt}>
                    {expanded ? options.hidePrompt : options.showPrompt}
                </Text>
                <WonderBlocks.Icon
                    icon={expanded ? "caret_up_small" : "caret_down_small"}
                    color={colors.blue}
                />
            </Pressable>
            {expanded ? (
                <View
                    style={styles.content}
                    testID={`explanation-${widgetId}-content`}
                >
                    <ItemStoreProvider store={store}>
                        <Renderer
                            content={options.explanation}
                            widgets={options.widgets}
                            tightEnd
                        />
                    </ItemStoreProvider>
                </View>
            ) : null}
        </View>
    );
}

export const explanationWidget: NativeWidget<PerseusExplanationWidgetOptions> =
    {
        type: "explanation",
        component: Explanation,
    };

const useStyles = createThemedStyles((colors) => ({
    container: {marginVertical: spacing.xxSmall},
    toggle: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: spacing.xxSmall,
        paddingVertical: spacing.xxSmall,
        minHeight: 44,
    },
    pressed: {opacity: 0.6},
    prompt: {
        color: colors.blue,
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: typography.fontSize,
    },
    content: {
        borderLeftWidth: 5,
        borderLeftColor: colors.faintBorder,
        paddingLeft: spacing.medium,
        marginTop: spacing.xSmall,
        marginBottom: spacing.small,
    },
}));
