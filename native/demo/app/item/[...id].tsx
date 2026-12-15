import {getSampleItem} from "@internal/perseus-native-samples";
import {
    DragLayerHost,
    ItemRenderer,
    ItemStoreProvider,
    OverlayHost,
    createItemStore,
    createThemedStyles,
    scoreItem,
    Toggle,
    WonderBlocks,
    useItemStore,
    useItemStoreApi,
    usePerseusTheme,
} from "@khanacademy/perseus-native";
import {MathScrollView} from "@math-blocks/react-native";
import {Stack, useLocalSearchParams} from "expo-router";
import * as React from "react";
import {StyleSheet, Text, TextInput, View} from "react-native";

import type {PerseusScore, UserInputMap} from "@khanacademy/perseus-core";

/**
 * One sample item: the item, a Check button with the score from
 * perseus-score, the live user input as JSON, and switches for review mode,
 * solutions and hints. Its route is the sample's id, e.g.
 * /item/numeric-input/basic, so tests can open it directly.
 */
export default function ItemScreen() {
    const params = useLocalSearchParams<{
        id: string[];
        problemNum?: string;
    }>();
    const id = Array.isArray(params.id) ? params.id.join("/") : params.id;
    // ?problemNum=3 seeds the widgets that shuffle, as scenarios can.
    const seed = Number(params.problemNum ?? 0);
    const problemNum = Number.isInteger(seed) ? seed : 0;
    const styles = useStyles();
    const sample = getSampleItem(id);
    const store = React.useMemo(
        () => (sample ? createItemStore(sample.item, {problemNum}) : null),
        [sample, problemNum],
    );

    if (!sample || !store) {
        return (
            <View style={styles.screen}>
                <Text>{`There's no sample item called ${id}.`}</Text>
            </View>
        );
    }
    return (
        <ItemStoreProvider store={store}>
            <Stack.Screen options={{title: sample.title}} />
            {/* Dragged cards draw over the whole screen, under its header. */}
            <DragLayerHost>
                <ItemScreenContent id={sample.id} />
            </DragLayerHost>
        </ItemStoreProvider>
    );
}

function ItemScreenContent({id}: {id: string}) {
    const styles = useStyles();
    const store = useItemStoreApi();
    const hintCount = useItemStore((s) => s.item.hints.length);
    const ui = useItemStore((s) => s.ui);
    const [score, setScore] = React.useState<PerseusScore | null>(null);

    // Any change to the answer makes the last score stale.
    React.useEffect(
        () =>
            store.subscribe((state, previous) => {
                if (state.userInput !== previous.userInput) {
                    setScore(null);
                }
            }),
        [store],
    );

    return (
        <MathScrollView
            // On iOS 26 the header is Liquid Glass, drawn over the screen,
            // so the content has to be inset below it.
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            testID="item-screen"
        >
            {/* The page's top layer, which scrolls with it: the protractor
                can be moved anywhere on the page, over everything in it. */}
            <OverlayHost style={styles.content}>
                <Text style={styles.id}>{id}</Text>

                <View style={styles.card} testID="item-card">
                    <ItemRenderer />
                </View>

                <View style={styles.row}>
                    <WonderBlocks.Button
                        title="Check"
                        onPress={() => setScore(scoreItem(store))}
                        testID="check"
                    />
                    <WonderBlocks.Button
                        title="Reset"
                        kind="secondary"
                        onPress={() => {
                            store.getState().reset();
                            setScore(null);
                        }}
                    />
                    {ui.hintsShown < hintCount && (
                        <WonderBlocks.Button
                            kind="secondary"
                            title={`Show hint (${ui.hintsShown + 1} of ${hintCount})`}
                            onPress={() => store.getState().showHint()}
                        />
                    )}
                </View>

                {score && (
                    <View style={styles.card} testID="score">
                        <Text style={styles.heading}>Score</Text>
                        <Text style={styles.code}>
                            {JSON.stringify(score, null, 2)}
                        </Text>
                    </View>
                )}

                <View style={styles.card}>
                    <Toggle
                        label="Review mode"
                        value={ui.reviewMode}
                        onValueChange={(value) =>
                            store.getState().setReviewMode(value)
                        }
                    />
                    <Toggle
                        label="Show solutions"
                        value={ui.showSolutions === "all"}
                        onValueChange={(value) =>
                            store
                                .getState()
                                .setShowSolutions(value ? "all" : "none")
                        }
                    />
                    <Text style={styles.note}>
                        Widgets that aren't ported yet show as dashed boxes.
                        Edit the user input below to try scoring them.
                    </Text>
                </View>

                <UserInputEditor />
            </OverlayHost>
        </MathScrollView>
    );
}

/**
 * The item's user input as JSON. It follows the store as widgets change
 * it, and edits that parse are put in the store with `restore`.
 */
function UserInputEditor() {
    const styles = useStyles();
    const {colors} = usePerseusTheme();
    const store = useItemStoreApi();
    const userInput = useItemStore((s) => s.userInput);
    const [text, setText] = React.useState(() =>
        JSON.stringify(userInput, null, 2),
    );
    const [error, setError] = React.useState<string | null>(null);
    const lastApplied = React.useRef<UserInputMap>(userInput);

    // Follow changes that came from widgets, not from this editor.
    if (userInput !== lastApplied.current) {
        lastApplied.current = userInput;
        setText(JSON.stringify(userInput, null, 2));
        setError(null);
    }

    function onChangeText(value: string) {
        setText(value);
        try {
            const parsed = JSON.parse(value);
            lastApplied.current = parsed;
            store.getState().restore(parsed);
            setError(null);
        } catch (e) {
            setError(String(e));
        }
    }

    return (
        <View style={styles.card}>
            <Text style={styles.heading}>User input</Text>
            <TextInput
                style={[styles.code, styles.editor]}
                multiline
                value={text}
                onChangeText={onChangeText}
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor={colors.subtle}
                accessibilityLabel="User input as JSON"
                testID="user-input"
            />
            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    screen: {flex: 1, backgroundColor: colors.offWhite},
    content: {padding: 16, gap: 12},
    id: {color: colors.subtle, fontSize: 12},
    card: {
        backgroundColor: colors.background,
        borderRadius: 8,
        padding: 16,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.faintBorder,
    },
    row: {flexDirection: "row", flexWrap: "wrap", gap: 8},
    heading: {fontWeight: "600", marginBlockEnd: 8, color: colors.text},
    code: {fontFamily: "monospace", fontSize: 12, color: colors.text},
    editor: {minHeight: 80, textAlignVertical: "top"},
    error: {color: colors.red, marginBlockStart: 4},
    note: {color: colors.subtle, fontSize: 12},
}));
