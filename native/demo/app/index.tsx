import {sampleGroups} from "@internal/perseus-native-samples";
import {Link} from "expo-router";
import * as React from "react";
import {Pressable, SectionList, StyleSheet, Text, View} from "react-native";

const sections = sampleGroups.map(({group, items}) => ({
    title: group,
    data: items,
}));

/** The list of sample items, grouped by widget. */
export default function ItemList() {
    return (
        <SectionList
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

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#f3f4f6",
        paddingHorizontal: 16,
        paddingVertical: 6,
    },
    headerText: {fontWeight: "600", color: "#21242c"},
    row: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#d6d8da",
        backgroundColor: "white",
    },
    title: {fontSize: 16, color: "#21242c"},
    subtitle: {fontSize: 12, color: "#5d5f66", marginBlockStart: 2},
});
