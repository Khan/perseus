import {getSampleItem} from "@internal/perseus-native-samples";
import {initializeUserInput} from "@khanacademy/perseus-core";
import {scorePerseusItem} from "@khanacademy/perseus-score";
import {Stack, useLocalSearchParams} from "expo-router";
import * as React from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";

import {ContentPreview} from "../../src/content-preview";

import type {PerseusScore, UserInputMap} from "@khanacademy/perseus-core";

function Toggle(props: {
    label: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
}) {
    return (
        <View style={styles.toggle}>
            <Switch
                value={props.value}
                onValueChange={props.onValueChange}
                accessibilityLabel={props.label}
            />
            <Text style={styles.toggleLabel}>{props.label}</Text>
        </View>
    );
}

function Button(props: {label: string; onPress: () => void; testID?: string}) {
    return (
        <Pressable
            onPress={props.onPress}
            style={({pressed}) => [styles.button, pressed && styles.pressed]}
            accessibilityRole="button"
            testID={props.testID}
        >
            <Text style={styles.buttonText}>{props.label}</Text>
        </Pressable>
    );
}

/**
 * One sample item: the item, a Check button with the score from
 * perseus-score, the live user input as JSON, and switches for review mode,
 * solutions and hints. Its route is the sample's id, e.g.
 * /item/numeric-input/basic, so tests can open it directly.
 */
export default function ItemScreen() {
    const params = useLocalSearchParams<{id: string[]}>();
    const id = Array.isArray(params.id) ? params.id.join("/") : params.id;
    const sample = getSampleItem(id);
    const question = sample?.item.question;

    const [userInput, setUserInput] = React.useState<UserInputMap>(() =>
        initializeUserInput(question?.widgets, 0),
    );
    const [userInputText, setUserInputText] = React.useState(() =>
        JSON.stringify(userInput, null, 2),
    );
    const [inputError, setInputError] = React.useState<string | null>(null);
    const [score, setScore] = React.useState<PerseusScore | null>(null);
    const [reviewMode, setReviewMode] = React.useState(false);
    const [showSolutions, setShowSolutions] = React.useState(false);
    const [hintsShown, setHintsShown] = React.useState(0);

    if (!sample || !question) {
        return (
            <View style={styles.screen}>
                <Text>{`There's no sample item called ${id}.`}</Text>
            </View>
        );
    }

    const hints = sample.item.hints ?? [];

    function check() {
        setScore(scorePerseusItem(question!, userInput, "en"));
    }

    function applyUserInputText(text: string) {
        setUserInputText(text);
        try {
            setUserInput(JSON.parse(text));
            setInputError(null);
            setScore(null);
        } catch (e) {
            setInputError(String(e));
        }
    }

    function reset() {
        const start = initializeUserInput(question!.widgets, 0);
        setUserInput(start);
        setUserInputText(JSON.stringify(start, null, 2));
        setInputError(null);
        setScore(null);
    }

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.content}
            testID="item-screen"
        >
            <Stack.Screen options={{title: sample.title}} />
            <Text style={styles.id}>{sample.id}</Text>

            <View style={styles.card}>
                <ContentPreview content={question.content} />
            </View>

            <View style={styles.row}>
                <Button label="Check" onPress={check} testID="check" />
                <Button label="Reset" onPress={reset} />
                {hintsShown < hints.length && (
                    <Button
                        label={`Show hint (${hintsShown + 1} of ${hints.length})`}
                        onPress={() => setHintsShown(hintsShown + 1)}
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

            {hints.slice(0, hintsShown).map((hint, i) => (
                <View key={i} style={styles.card}>
                    <Text style={styles.heading}>{`Hint ${i + 1}`}</Text>
                    <ContentPreview content={hint.content} />
                </View>
            ))}

            <View style={styles.card}>
                <Toggle
                    label="Review mode"
                    value={reviewMode}
                    onValueChange={setReviewMode}
                />
                <Toggle
                    label="Show solutions"
                    value={showSolutions}
                    onValueChange={setShowSolutions}
                />
                <Text style={styles.note}>
                    Widgets aren't built yet, so these switches don't change
                    anything. Edit the user input below to try scoring.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.heading}>User input</Text>
                <TextInput
                    style={[styles.code, styles.editor]}
                    multiline
                    value={userInputText}
                    onChangeText={applyUserInputText}
                    autoCapitalize="none"
                    autoCorrect={false}
                    accessibilityLabel="User input as JSON"
                    testID="user-input"
                />
                {inputError && <Text style={styles.error}>{inputError}</Text>}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: "#f7f8fa"},
    content: {padding: 16, gap: 12},
    id: {color: "#5d5f66", fontSize: 12},
    card: {
        backgroundColor: "white",
        borderRadius: 8,
        padding: 16,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#d6d8da",
    },
    row: {flexDirection: "row", flexWrap: "wrap", gap: 8},
    button: {
        backgroundColor: "#1865f2",
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    pressed: {opacity: 0.7},
    buttonText: {color: "white", fontWeight: "600"},
    heading: {fontWeight: "600", marginBlockEnd: 8, color: "#21242c"},
    code: {fontFamily: "monospace", fontSize: 12, color: "#21242c"},
    editor: {minHeight: 80, textAlignVertical: "top"},
    error: {color: "#d92916", marginBlockStart: 4},
    toggle: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBlockEnd: 8,
    },
    toggleLabel: {color: "#21242c"},
    note: {color: "#5d5f66", fontSize: 12},
});
