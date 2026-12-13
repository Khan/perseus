import * as React from "react";
import {Text, View} from "react-native";

import {Renderer} from "./renderer";
import {useItemStore} from "./store/hooks";
import {createThemedStyles, spacing, typography} from "./ui/theme";

/**
 * Renders the item in the store around it: the question, then the hints
 * shown so far. It re-renders when hints are shown, never on input.
 */
export function ItemRenderer() {
    const styles = useStyles();
    const question = useItemStore((s) => s.item.question);
    const hints = useItemStore((s) => s.item.hints);
    const hintsShown = useItemStore((s) => s.ui.hintsShown);

    return (
        <View>
            <Renderer
                content={question.content}
                widgets={question.widgets}
                images={question.images}
            />
            {hints.slice(0, hintsShown).map((hint, i) => (
                <View
                    key={i}
                    style={styles.hint}
                    aria-label={`Hint ${i + 1} of ${hints.length}`}
                >
                    <Text style={styles.hintTitle}>
                        {`Hint ${i + 1} of ${hints.length}`}
                    </Text>
                    <Renderer
                        content={hint.content}
                        widgets={hint.widgets}
                        images={hint.images}
                    />
                </View>
            ))}
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    hint: {
        borderLeftWidth: 4,
        borderLeftColor: colors.faintBorder,
        paddingLeft: spacing.small,
        marginTop: spacing.small,
    },
    hintTitle: {
        color: colors.subtle,
        fontSize: 14,
        fontFamily: typography.fontFamily.bold,
        marginBottom: spacing.xxSmall,
    },
}));
