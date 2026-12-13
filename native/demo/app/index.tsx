import {sampleGroups} from "@internal/perseus-native-samples";
import {createThemedStyles} from "@khanacademy/perseus-native";
import {Link} from "expo-router";
import * as React from "react";
import {Pressable, SectionList, StyleSheet, Text, View} from "react-native";

const sections = sampleGroups.map(({group, items}) => ({
    title: group,
    data: items,
}));

/** The list of sample items, grouped by widget. */
export default function ItemList() {
    const styles = useStyles();
    return (
        <SectionList
            contentInsetAdjustmentBehavior="automatic"
            sections={sections}
            keyExtractor={(sample) => sample.id}
            ListHeaderComponent={
                <Link href="/self-check" asChild>
                    <Pressable style={styles.row} accessibilityRole="link">
                        <Text style={styles.title}>Self-check</Text>
                        <Text style={styles.subtitle}>
                            Runs Perseus's logic packages on this device
                        </Text>
                    </Pressable>
                </Link>
            }
            renderSectionHeader={({section}) => (
                <View style={styles.header}>
                    <Text style={styles.headerText} accessibilityRole="header">
                        {section.title}
                    </Text>
                </View>
            )}
            renderItem={({item: sample}) => (
                <Link href={`/item/${sample.id}`} asChild>
                    <Pressable
                        style={styles.row}
                        accessibilityRole="link"
                        testID={`sample-${sample.id}`}
                    >
                        <Text style={styles.title}>{sample.title}</Text>
                        <Text style={styles.subtitle}>{sample.id}</Text>
                    </Pressable>
                </Link>
            )}
        />
    );
}

const useStyles = createThemedStyles((colors) => ({
    header: {
        backgroundColor: colors.offWhite,
        paddingHorizontal: 16,
        paddingVertical: 6,
    },
    headerText: {fontWeight: "600", color: colors.text},
    row: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.faintBorder,
        backgroundColor: colors.background,
    },
    title: {fontSize: 16, color: colors.text},
    subtitle: {fontSize: 12, color: colors.subtle, marginBlockStart: 2},
}));
