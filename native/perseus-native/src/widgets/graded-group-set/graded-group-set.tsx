import * as React from "react";
import {Pressable, Text, View} from "react-native";

import {WidgetScope, useItemStore} from "../../store/hooks";
import {createThemedStyles, spacing, typography} from "../../ui/theme";
import {GradedGroup} from "../graded-group/graded-group";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusGradedGroupSetWidgetOptions} from "@khanacademy/perseus-core";

/**
 * A set of graded groups shown one at a time, with a dot for each to move
 * between them, and a Next question button after a correct answer.
 *
 * Each group keeps its input under the set's input, by its position, so
 * an answer is still there on going back to a group. The web remounts the
 * group, which clears it.
 */
function GradedGroupSet({
    widgetId,
    options,
}: NativeWidgetProps<PerseusGradedGroupSetWidgetOptions>) {
    const styles = useStyles();
    const problemNum = useItemStore((s) => s.problemNum);
    const [index, setIndex] = React.useState(0);
    const groups = options.gradedGroups;
    const group = groups[index];
    if (group == null) {
        return null;
    }
    const atEnd = index >= groups.length - 1;

    return (
        <View style={styles.container}>
            <View style={styles.top}>
                <Text style={styles.title}>{group.title}</Text>
                <View style={styles.dots} role="list">
                    {groups.map(({title}, i) => (
                        <Pressable
                            key={i}
                            testID={`${widgetId}-dot-${i}`}
                            role="button"
                            aria-label={title}
                            aria-current={i === index}
                            onPress={() => setIndex(i)}
                            style={styles.dotButton}
                        >
                            <View
                                style={[
                                    styles.dot,
                                    i === index ? styles.dotCurrent : null,
                                ]}
                            />
                        </Pressable>
                    ))}
                </View>
            </View>
            <WidgetScope widgetId={widgetId}>
                <GradedGroup
                    key={index}
                    inputKey={String(index)}
                    options={group}
                    problemNum={problemNum + index}
                    inSet
                    onNextQuestion={
                        atEnd ? undefined : () => setIndex(index + 1)
                    }
                />
            </WidgetScope>
        </View>
    );
}

export const gradedGroupSetWidget: NativeWidget<PerseusGradedGroupSetWidgetOptions> =
    {
        type: "graded-group-set",
        component: GradedGroupSet,
    };

const useStyles = createThemedStyles((colors) => ({
    container: {
        backgroundColor: colors.offWhite,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.faintBorder,
        paddingTop: spacing.small,
        marginVertical: spacing.xSmall,
    },
    top: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingHorizontal: spacing.medium,
    },
    title: {
        flex: 1,
        fontFamily: typography.fontFamily.regular,
        fontSize: 15,
        letterSpacing: 0.8,
        textTransform: "uppercase",
        color: colors.text,
        paddingTop: 12,
    },
    dots: {flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end"},
    // A 44pt target around each 10pt dot.
    dotButton: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center",
    },
    dot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: colors.blue,
    },
    dotCurrent: {backgroundColor: colors.blue},
}));
