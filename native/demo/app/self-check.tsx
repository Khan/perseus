import {createThemedStyles} from "@khanacademy/perseus-native";
import * as React from "react";
import {ScrollView, Text, View} from "react-native";

import {runSelfCheck} from "../src/self-check";

/**
 * Runs the logic packages the renderer reuses on this device, so that a
 * phone in Expo Go shows whether they work under Hermes.
 */
export default function SelfCheckScreen() {
    const styles = useStyles();
    const results = React.useMemo(() => runSelfCheck(), []);
    const failures = results.filter((r) => !r.ok).length;
    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.content}
        >
            <Text style={styles.summary} testID="self-check-summary">
                {failures === 0
                    ? `All ${results.length} checks passed`
                    : `${failures} of ${results.length} checks failed`}
            </Text>
            {results.map((result) => (
                <View key={result.name} style={styles.row}>
                    <Text style={result.ok ? styles.ok : styles.failed}>
                        {`${result.ok ? "✓" : "✗"} ${result.name}`}
                    </Text>
                    <Text style={styles.detail}>{result.detail}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    content: {padding: 16, gap: 12},
    summary: {fontSize: 18, fontWeight: "600", color: colors.text},
    row: {gap: 2},
    ok: {color: colors.green, fontWeight: "600"},
    failed: {color: colors.red, fontWeight: "600"},
    detail: {color: colors.subtle, fontSize: 12, fontFamily: "monospace"},
}));
