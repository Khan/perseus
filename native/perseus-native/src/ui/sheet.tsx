import * as React from "react";
import {Modal, Pressable, ScrollView, Text, View} from "react-native";

import {createThemedStyles, spacing} from "./theme";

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
    const styles = useStyles();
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

const useStyles = createThemedStyles((colors) => ({
    backdrop: {flex: 1, backgroundColor: colors.overlay},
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
}));
