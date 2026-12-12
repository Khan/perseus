import * as React from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import {colors, spacing} from "./theme";

type Props = {
    readonly visible: boolean;
    readonly title?: string;
    readonly onClose: () => void;
    readonly children: React.ReactNode;
};

/**
 * A panel that slides up from the bottom of the screen, for choice lists
 * and definitions, in place of Wonder Blocks' popovers. A tap outside it,
 * or the back button, closes it.
 */
export function Sheet({visible, title, onClose, children}: Props) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable
                style={styles.backdrop}
                onPress={onClose}
                aria-label="Close"
            />
            <View style={styles.sheet} role="dialog" aria-label={title}>
                {title ? <Text style={styles.title}>{title}</Text> : null}
                <ScrollView>{children}</ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {flex: 1, backgroundColor: "rgba(33, 36, 44, 0.4)"},
    sheet: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        padding: spacing.medium,
        maxHeight: "70%",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.text,
        marginBottom: spacing.small,
    },
});
