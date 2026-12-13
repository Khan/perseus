import * as React from "react";
import {Pressable, View} from "react-native";

import {Renderer} from "../../renderer";
import {useItemStore, useWidgetInput, useWidgetMode} from "../../store/hooks";
import {ChoiceIndicator} from "../../ui/choice-indicator";
import {createThemedStyles, spacing} from "../../ui/theme";

import {categorize, getDisplayItems} from "./categorizer-input";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusCategorizerUserInput,
    PerseusCategorizerWidgetOptions,
} from "@khanacademy/perseus-core";

/**
 * The categorizer widget. The web shows a table, an item in each row and
 * a category in each column, which is too wide for a phone. Here each
 * item gets a card with its categories as a radio group under it.
 *
 * Like the web, it doesn't show which answers are right.
 */
function Categorizer({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusCategorizerWidgetOptions>) {
    const styles = useStyles();
    const {input, updateInput} =
        useWidgetInput<PerseusCategorizerUserInput>(widgetId);
    const problemNum = useItemStore((s) => s.problemNum);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const items = React.useMemo(
        () => getDisplayItems(options, problemNum),
        [options, problemNum],
    );
    const values = input?.values ?? [];

    return (
        <View style={styles.container}>
            {items.map((item) => (
                <View key={item.index} style={styles.item}>
                    <Renderer content={item.content} tightEnd />
                    <View
                        role="radiogroup"
                        aria-label={item.content}
                        style={styles.categories}
                    >
                        {options.categories.map((category, categoryIndex) => {
                            const checked =
                                values[item.index] === categoryIndex;
                            return (
                                <Pressable
                                    key={categoryIndex}
                                    testID={`${widgetId}-item-${item.index}-category-${categoryIndex}`}
                                    role="radio"
                                    aria-checked={checked}
                                    aria-disabled={disabled}
                                    disabled={disabled}
                                    onPress={() =>
                                        updateInput((current) =>
                                            categorize(
                                                current ?? {values: []},
                                                item.index,
                                                categoryIndex,
                                            ),
                                        )
                                    }
                                    style={({pressed}) => [
                                        styles.category,
                                        pressed ? styles.pressed : null,
                                    ]}
                                >
                                    <ChoiceIndicator
                                        shape="circle"
                                        checked={checked}
                                    />
                                    <View style={styles.label}>
                                        <Renderer
                                            content={category}
                                            fontSize={16}
                                            tightEnd
                                        />
                                    </View>
                                </Pressable>
                            );
                        })}
                    </View>
                </View>
            ))}
        </View>
    );
}

export const categorizerWidget: NativeWidget<PerseusCategorizerWidgetOptions> =
    {
        type: "categorizer",
        component: Categorizer,
        applyAction: (input: PerseusCategorizerUserInput, action) =>
            action.type === "categorize"
                ? categorize(input, action.itemIndex, action.categoryIndex)
                : input,
    };

const useStyles = createThemedStyles((colors) => ({
    container: {gap: spacing.small, marginVertical: spacing.xSmall},
    item: {
        borderWidth: 1,
        borderColor: colors.faintBorder,
        borderRadius: 8,
        padding: spacing.small,
        gap: spacing.xSmall,
    },
    categories: {gap: 2},
    category: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.small,
        minHeight: 44,
        paddingHorizontal: spacing.xxSmall,
        borderRadius: 4,
    },
    pressed: {backgroundColor: colors.offWhite},
    label: {flexShrink: 1},
}));
