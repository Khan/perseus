import * as React from "react";
import {Text, TextInput, View} from "react-native";
import {
    GestureDetector,
    usePanGesture,
    useSimultaneousGestures,
    useTapGesture,
} from "react-native-gesture-handler";

import {TeXMath} from "../../math/tex-math";
import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";
import {useStableConfig} from "../../ui/use-stable-config";
import * as WonderBlocks from "../../wonderblocks-rn";

import {
    getSnapStep,
    getTicks,
    isValidNumberLine,
    movePoint,
    reverseRel,
    setNumDivisions,
    toggleStrict,
} from "./number-line-logic";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusNumberLineUserInput,
    PerseusNumberLineWidgetOptions,
} from "@khanacademy/perseus-core";

/** Space at each end of the line, past the range, for the arrows. */
const PADDING = 30;
/** Where the line runs, from the top of the drawing. */
const LINE_Y = 40;
const TICK_HALF = 8;
const POINT_RADIUS = 10;
const LABEL_WIDTH = 64;
const LABEL_FONT_SIZE = 15;
const ARROW_LENGTH = 10;

/**
 * The number line widget: a line with ticks and labels, and a point to
 * drag along it, snapped to the line's steps. An inequality line also has
 * a ray from the point, and buttons to turn it and to open or fill the
 * circle.
 *
 * It's drawn with views rather than Skia: it's only lines and a circle,
 * and on the web each Skia canvas costs one of the browser's few WebGL
 * contexts.
 *
 * Mid-drag, the point's place is local state; the store gets it when the
 * finger lifts, so a drag renders only this widget. A tap on the line
 * moves the point there, as a press does on the web. Screen readers can
 * move it a step at a time, which the web can't.
 */
function NumberLine({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusNumberLineWidgetOptions>) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const {input, updateInput} =
        useWidgetInput<PerseusNumberLineUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const [width, setWidth] = React.useState(0);
    // The point's place while it's dragged, before the store has it.
    const [dragPosition, setDragPosition] = React.useState<number | null>(null);

    const [min, max] = options.range;
    const drawWidth = Math.max(width - PADDING * 2, 1);
    const toPx = (value: number) =>
        PADDING + ((value - min) / (max - min)) * drawWidth;
    const fromPx = (px: number) =>
        min + ((px - PADDING) / drawWidth) * (max - min);

    function placeAt(px: number): number {
        return movePoint(input, options, fromPx(px)).numLinePosition;
    }

    const pan = usePanGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            testID: `${widgetId}-pan`,
            // Sideways only, so a vertical swipe still scrolls the page.
            activeOffsetX: [-4, 4] satisfies [number, number],
            failOffsetY: [-12, 12] satisfies [number, number],
            onActivate: (e: {x: number}) => setDragPosition(placeAt(e.x)),
            onUpdate: (e: {x: number}) => setDragPosition(placeAt(e.x)),
            onFinalize: (e: {x: number}) => {
                if (dragPosition != null) {
                    updateInput((current) =>
                        movePoint(current, options, fromPx(e.x)),
                    );
                }
                setDragPosition(null);
            },
        }),
    );
    const tapGesture = useTapGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            testID: `${widgetId}-tap`,
            onActivate: (e: {x: number}) =>
                updateInput((current) =>
                    movePoint(current, options, fromPx(e.x)),
                ),
        }),
    );
    const gesture = useSimultaneousGestures(pan, tapGesture);

    if (input == null || !isValidNumberLine(options, input)) {
        return (
            <Text style={styles.error}>Invalid number line configuration.</Text>
        );
    }

    const {divisionRange, isTickCtrl, isInequality} = options;
    const invalidDivisions =
        isTickCtrl &&
        (input.numDivisions < divisionRange[0] ||
            input.numDivisions > divisionRange[1]);
    const position = dragPosition ?? input.numLinePosition;
    const ticks = getTicks(options, input.numDivisions);
    const fractional = options.labelStyle !== "decimal";
    const height = fractional ? 100 : 80;
    const isOpen = input.rel === "lt" || input.rel === "gt";
    const pointColor = disabled ? colors.subtle : colors.blue;
    const step = getSnapStep(input, options);

    return (
        <View style={styles.container}>
            {isTickCtrl ? (
                <TickControl
                    widgetId={widgetId}
                    value={input.numDivisions}
                    disabled={disabled}
                    onChange={(value) =>
                        updateInput((current) =>
                            setNumDivisions(current, options, value),
                        )
                    }
                />
            ) : null}
            {invalidDivisions ? (
                <Text style={styles.error}>
                    {strings.divisions(
                        `${divisionRange[0]}–${divisionRange[1]}`,
                    )}
                </Text>
            ) : (
                <GestureDetector gesture={gesture}>
                    <View
                        style={[styles.drawing, {height}]}
                        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
                        testID={`${widgetId}-line`}
                    >
                        {width > 0 ? (
                            <>
                                <View style={[styles.line, {width}]} />
                                <Arrow x={0} pointing="left" />
                                <Arrow x={width} pointing="right" />
                                {isInequality ? (
                                    <Ray
                                        from={toPx(position)}
                                        to={
                                            input.rel === "ge" ||
                                            input.rel === "gt"
                                                ? width
                                                : 0
                                        }
                                    />
                                ) : null}
                                {ticks.map((tick) => (
                                    <TickMark
                                        key={tick.value}
                                        x={toPx(tick.value)}
                                        label={tick.label}
                                        highlighted={tick.highlighted}
                                    />
                                ))}
                                <View
                                    testID={`${widgetId}-point`}
                                    accessibilityRole="adjustable"
                                    aria-label={strings.numberLinePoint}
                                    aria-disabled={disabled}
                                    accessibilityValue={{
                                        text: `${position}`,
                                    }}
                                    accessibilityActions={
                                        disabled
                                            ? []
                                            : [
                                                  {name: "increment"},
                                                  {name: "decrement"},
                                              ]
                                    }
                                    onAccessibilityAction={(e) => {
                                        const delta =
                                            e.nativeEvent.actionName ===
                                            "increment"
                                                ? step
                                                : -step;
                                        updateInput((current) =>
                                            movePoint(
                                                current,
                                                options,
                                                current.numLinePosition + delta,
                                            ),
                                        );
                                    }}
                                    style={[
                                        styles.point,
                                        {
                                            left: toPx(position) - POINT_RADIUS,
                                            backgroundColor: isOpen
                                                ? colors.background
                                                : pointColor,
                                            borderColor: isOpen
                                                ? pointColor
                                                : colors.background,
                                            borderWidth: isOpen ? 3 : 1,
                                        },
                                    ]}
                                />
                            </>
                        ) : null}
                    </View>
                </GestureDetector>
            )}
            {isInequality && !isStatic ? (
                <View style={styles.controls}>
                    <WonderBlocks.Button
                        title={strings.switchDirection}
                        kind="secondary"
                        size="small"
                        disabled={disabled}
                        onPress={() => updateInput(reverseRel)}
                    />
                    <WonderBlocks.Button
                        title={
                            input.rel === "le" || input.rel === "ge"
                                ? strings.circleOpen
                                : strings.circleFilled
                        }
                        kind="secondary"
                        size="small"
                        disabled={disabled}
                        onPress={() => updateInput(toggleStrict)}
                    />
                </View>
            ) : null}
        </View>
    );
}

function TickMark({
    x,
    label,
    highlighted,
}: {
    x: number;
    label: string | null;
    highlighted: boolean;
}) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const color = highlighted ? colors.blue : colors.text;
    const thickness = highlighted ? 3.5 : 1.5;
    return (
        <>
            <View
                style={[
                    styles.tick,
                    {
                        left: x - thickness / 2,
                        width: thickness,
                        backgroundColor: color,
                    },
                ]}
            />
            {label != null ? (
                <View style={[styles.label, {left: x - LABEL_WIDTH / 2}]}>
                    <TeXMath
                        tex={label}
                        fontSize={LABEL_FONT_SIZE * typography.mathScale}
                        color={color}
                    />
                </View>
            ) : null}
        </>
    );
}

/**
 * An arrowhead at an end of the line: two short strokes that meet at the
 * tip, each turned about the tip.
 */
function Arrow({x, pointing}: {x: number; pointing: "left" | "right"}) {
    const styles = useStyles();
    const left = pointing === "left";
    return (
        <>
            {[35, -35].map((angle) => (
                <View
                    key={angle}
                    style={[
                        styles.arrowStroke,
                        {
                            left: left ? x : x - ARROW_LENGTH,
                            transformOrigin: left
                                ? "left center"
                                : "right center",
                            transform: [{rotate: `${angle}deg`}],
                        },
                    ]}
                />
            ))}
        </>
    );
}

/** The inequality's ray, from the point to an end of the line. */
function Ray({from, to}: {from: number; to: number}) {
    const styles = useStyles();
    const left = Math.min(from, to);
    return <View style={[styles.ray, {left, width: Math.abs(to - from)}]} />;
}

function TickControl({
    widgetId,
    value,
    disabled,
    onChange,
}: {
    widgetId: string;
    value: number;
    disabled: boolean;
    onChange: (value: number) => void;
}) {
    const styles = useStyles();
    const [text, setText] = React.useState(`${value}`);
    // The store's value wins whenever it changes, e.g. on reset.
    const [shown, setShown] = React.useState(value);
    if (shown !== value) {
        setShown(value);
        setText(`${value}`);
    }
    return (
        <View style={styles.tickCtrl}>
            <Text style={styles.tickCtrlLabel}>{strings.numDivisions}</Text>
            <TextInput
                testID={`${widgetId}-divisions`}
                aria-label={strings.numDivisions}
                value={text}
                editable={!disabled}
                keyboardType="number-pad"
                onChangeText={(next) => {
                    setText(next);
                    const parsed = Number(next);
                    if (next.trim() !== "" && Number.isFinite(parsed)) {
                        onChange(parsed);
                    }
                }}
                style={styles.tickCtrlInput}
            />
        </View>
    );
}

export const numberLineWidget: NativeWidget<PerseusNumberLineWidgetOptions> = {
    type: "number-line",
    component: NumberLine,
    applyAction: (input: PerseusNumberLineUserInput, action, options) => {
        switch (action.type) {
            case "move-number-line-point":
                return movePoint(input, options, action.to);
            case "set-relation":
                return {...input, rel: action.rel};
            default:
                return input;
        }
    },
};

const useStyles = createThemedStyles((colors) => ({
    container: {marginVertical: spacing.xSmall, gap: spacing.xSmall},
    drawing: {width: "100%"},
    line: {
        position: "absolute",
        left: 0,
        top: LINE_Y - 1,
        height: 2,
        backgroundColor: colors.text,
    },
    arrowStroke: {
        position: "absolute",
        top: LINE_Y - 1,
        width: ARROW_LENGTH,
        height: 2,
        backgroundColor: colors.text,
    },
    ray: {
        position: "absolute",
        top: LINE_Y - 2,
        height: 4,
        backgroundColor: colors.blue,
    },
    tick: {
        position: "absolute",
        top: LINE_Y - TICK_HALF,
        height: TICK_HALF * 2,
    },
    label: {
        position: "absolute",
        top: LINE_Y + TICK_HALF + 2,
        width: LABEL_WIDTH,
        alignItems: "center",
    },
    point: {
        position: "absolute",
        top: LINE_Y - POINT_RADIUS,
        width: POINT_RADIUS * 2,
        height: POINT_RADIUS * 2,
        borderRadius: POINT_RADIUS,
    },
    controls: {flexDirection: "row", flexWrap: "wrap", gap: spacing.xSmall},
    tickCtrl: {flexDirection: "row", alignItems: "center", gap: spacing.xSmall},
    tickCtrlLabel: {fontSize: 16, color: colors.text},
    tickCtrlInput: {
        width: 64,
        minHeight: 40,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 4,
        paddingHorizontal: spacing.xSmall,
        fontSize: 16,
        color: colors.text,
    },
    error: {color: colors.red, fontSize: 15},
}));
