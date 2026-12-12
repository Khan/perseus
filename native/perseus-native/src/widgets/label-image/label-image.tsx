import {scoreLabelImageMarker} from "@khanacademy/perseus-score";
import * as React from "react";
import {Pressable, StyleSheet, Text, View} from "react-native";

import {ContentImage} from "../../content/content-image";
import {Renderer} from "../../renderer";
import {useItemStore, useWidgetInput} from "../../store/hooks";
import {strings} from "../../strings";
import {ChoiceIndicator} from "../../ui/choice-indicator";
import {Sheet} from "../../ui/sheet";
import {colors, spacing, typography} from "../../ui/theme";
import {Toggle} from "../../ui/toggle";

import {setMarkerAnswers, toggleMarkerAnswer} from "./label-image-input";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusLabelImageUserInput,
    PerseusLabelImageWidgetOptions,
} from "@khanacademy/perseus-core";

const MARKER_SIZE = 28;
const PILL_FONT_SIZE = 15;

/**
 * The label image widget: an image with dots on it. Tapping a dot opens a
 * sheet of answer choices, and the chosen answers show in a pill beside
 * the dot, as the web's popover and pills do.
 *
 * In review mode, when solutions are shown, or when the widget is static,
 * each dot shows its correct answers and can't be changed.
 */
function LabelImage({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusLabelImageWidgetOptions>) {
    const {input, setInput} =
        useWidgetInput<PerseusLabelImageUserInput>(widgetId);
    const showFeedback = useItemStore(
        (s) => s.ui.reviewMode || s.ui.showSolutions === "all",
    );
    const [openMarker, setOpenMarker] = React.useState<number | null>(null);
    const [hideAnswers, setHideAnswers] = React.useState(false);
    const disabled = showFeedback || isStatic;

    const {choices, markers, multipleAnswers, imageWidth, imageHeight} =
        options;
    const selectedFor = (index: number): ReadonlyArray<string> =>
        showFeedback
            ? markers[index]?.answers ?? []
            : input?.markers[index]?.selected ?? [];

    const onChoose = (index: number, choice: string) => {
        const next = toggleMarkerAnswer(
            selectedFor(index),
            choice,
            multipleAnswers,
        );
        setInput(setMarkerAnswers(input, options, index, next));
        if (!multipleAnswers) {
            setOpenMarker(null);
        }
    };

    const prompt = multipleAnswers ? strings.tapMultiple : strings.tapSingle;
    const openIndex = openMarker;
    return (
        <View style={styles.container}>
            <View style={styles.instructions}>
                <Text style={styles.prompt}>
                    {options.hideChoicesFromInstructions
                        ? prompt
                        : `${prompt} ${strings.choices}`}
                </Text>
                {options.hideChoicesFromInstructions ? null : (
                    <View style={styles.instructionChoices}>
                        {choices.map((choice, i) => (
                            <View key={i} style={styles.instructionChoice}>
                                <Renderer
                                    content={choice}
                                    blockMathAlign="start"
                                    tightEnd
                                />
                            </View>
                        ))}
                    </View>
                )}
            </View>
            <View
                style={[
                    styles.canvas,
                    {
                        maxWidth: imageWidth,
                        aspectRatio: imageWidth / imageHeight,
                    },
                ]}
            >
                <ContentImage
                    url={options.imageUrl}
                    alt={options.imageAlt}
                    sizes={{
                        [options.imageUrl]: {
                            width: imageWidth,
                            height: imageHeight,
                        },
                    }}
                />
                {markers.map((marker, index) => {
                    const selected = selectedFor(index);
                    const correct =
                        showFeedback &&
                        scoreLabelImageMarker([...selected], marker.answers)
                            .isCorrect;
                    return (
                        <MarkerDot
                            key={index}
                            testID={`label-image-${widgetId}-marker-${index}`}
                            x={marker.x}
                            y={marker.y}
                            label={
                                correct ? strings.correctExcited : marker.label
                            }
                            selected={selected}
                            correct={correct}
                            showAnswers={!hideAnswers && openIndex !== index}
                            disabled={disabled}
                            onPress={() => setOpenMarker(index)}
                        />
                    );
                })}
            </View>
            <Toggle
                label={strings.hideAnswersToggleLabel}
                value={hideAnswers}
                onValueChange={setHideAnswers}
            />
            <Sheet
                visible={openIndex != null}
                title={openIndex == null ? "" : markers[openIndex]?.label}
                onClose={() => setOpenMarker(null)}
            >
                <View role={multipleAnswers ? "list" : "radiogroup"}>
                    {openIndex == null
                        ? null
                        : choices.map((choice, i) => {
                              const checked =
                                  selectedFor(openIndex).includes(choice);
                              return (
                                  <Pressable
                                      key={i}
                                      testID={`label-image-${widgetId}-choice-${i}`}
                                      role={
                                          multipleAnswers ? "checkbox" : "radio"
                                      }
                                      aria-checked={checked}
                                      onPress={() =>
                                          onChoose(openIndex, choice)
                                      }
                                      style={({pressed}) => [
                                          styles.choice,
                                          i === 0 ? null : styles.divider,
                                          pressed ? styles.pressed : null,
                                      ]}
                                  >
                                      <ChoiceIndicator
                                          shape={
                                              multipleAnswers
                                                  ? "square"
                                                  : "circle"
                                          }
                                          checked={checked}
                                      />
                                      <View style={styles.choiceContent}>
                                          <Renderer
                                              content={choice}
                                              blockMathAlign="start"
                                              tightEnd
                                          />
                                      </View>
                                  </Pressable>
                              );
                          })}
                </View>
            </Sheet>
        </View>
    );
}

type MarkerDotProps = {
    readonly testID: string;
    /** Where the dot is, in percent of the image's width and height. */
    readonly x: number;
    readonly y: number;
    readonly label: string;
    readonly selected: ReadonlyArray<string>;
    readonly correct: boolean;
    readonly showAnswers: boolean;
    readonly disabled: boolean;
    readonly onPress: () => void;
};

/**
 * A dot on the image, with a pill of its answers beside it: to the right
 * of a dot in the left half of the image, and to the left of one in the
 * right half. Beside rather than below, so a pill doesn't cover the next
 * dot in a column of dots, as on a bar graph.
 */
function MarkerDot({
    testID,
    x,
    y,
    label,
    selected,
    correct,
    showAnswers,
    disabled,
    onPress,
}: MarkerDotProps) {
    const hasAnswers = selected.length > 0;
    const pillRight = x <= 50;
    const color = correct ? colors.green : colors.blue;
    return (
        <>
            {/* A point with no size at the dot's centre, so what's in it is
                centred on the dot whatever its size. */}
            <View
                style={[styles.anchor, {left: `${x}%`, top: `${y}%`}]}
                pointerEvents="box-none"
            >
                <Pressable
                    testID={testID}
                    role="button"
                    aria-label={label}
                    aria-disabled={disabled}
                    disabled={disabled}
                    onPress={onPress}
                    hitSlop={8}
                    style={[
                        styles.marker,
                        hasAnswers
                            ? {backgroundColor: color, borderColor: color}
                            : null,
                    ]}
                >
                    {correct ? <Text style={styles.check}>✓</Text> : null}
                </Pressable>
            </View>
            {showAnswers && hasAnswers ? (
                <View
                    style={[
                        styles.pillAnchor,
                        {left: `${x}%`, top: `${y}%`},
                        pillRight ? styles.pillRight : styles.pillLeft,
                    ]}
                    pointerEvents="none"
                    aria-hidden
                >
                    <View style={[styles.pill, {borderColor: color}]}>
                        {selected.map((answer, i) => (
                            <Renderer
                                key={i}
                                content={answer}
                                fontSize={PILL_FONT_SIZE}
                                blockMathAlign="start"
                                tightEnd
                            />
                        ))}
                    </View>
                </View>
            ) : null}
        </>
    );
}

export const labelImageWidget: NativeWidget<PerseusLabelImageWidgetOptions> = {
    type: "label-image",
    component: LabelImage,
    applyAction: (input: PerseusLabelImageUserInput, action, options) =>
        action.type === "select-marker-answers"
            ? setMarkerAnswers(
                  input,
                  options,
                  action.markerIndex,
                  action.answers,
              )
            : input,
};

const styles = StyleSheet.create({
    container: {marginVertical: spacing.xSmall},
    instructions: {marginBottom: spacing.small},
    prompt: {
        fontFamily: typography.fontFamily.regular,
        fontSize: 16,
        color: colors.subtle,
    },
    instructionChoices: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.xSmall,
        marginTop: spacing.xSmall,
    },
    instructionChoice: {
        borderWidth: 1,
        borderColor: colors.faintBorder,
        borderRadius: 4,
        paddingHorizontal: spacing.xSmall,
    },
    canvas: {width: "100%", marginBottom: spacing.small},
    anchor: {
        position: "absolute",
        width: 0,
        height: 0,
        alignItems: "center",
        justifyContent: "center",
    },
    marker: {
        width: MARKER_SIZE,
        height: MARKER_SIZE,
        borderRadius: MARKER_SIZE / 2,
        borderWidth: 3,
        borderColor: colors.blue,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 3,
        shadowOffset: {width: 0, height: 1},
        elevation: 3,
    },
    check: {color: colors.background, fontWeight: "bold", fontSize: 14},
    pillAnchor: {
        position: "absolute",
        width: 0,
        height: 0,
        flexDirection: "row",
        alignItems: "center",
    },
    pillRight: {justifyContent: "flex-start", paddingLeft: MARKER_SIZE / 2 + 6},
    pillLeft: {justifyContent: "flex-end", paddingRight: MARKER_SIZE / 2 + 6},
    pill: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xSmall,
        backgroundColor: colors.background,
        borderWidth: 2,
        borderRadius: 16,
        paddingHorizontal: spacing.small,
        paddingVertical: 2,
    },
    choice: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.small,
        paddingVertical: spacing.small,
        minHeight: 48,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.faintBorder,
    },
    pressed: {backgroundColor: colors.offWhite},
    choiceContent: {flex: 1},
});
