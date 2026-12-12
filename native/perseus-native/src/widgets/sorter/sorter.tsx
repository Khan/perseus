import {
    clearBlank,
    exceedsCardLimit,
    isTileInBank,
    placeTile,
} from "@khanacademy/perseus-core";
import * as React from "react";
import {
    AccessibilityInfo,
    Animated,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import {GestureDetector, usePanGesture} from "react-native-gesture-handler";

import {Renderer} from "../../renderer";
import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {colors, spacing, typography} from "../../ui/theme";
import {useStableConfig} from "../../ui/use-stable-config";

import {
    getBlankId,
    getTileId,
    inputFromPlacements,
    placementsFromOrder,
    sortCards,
} from "./sorter-input";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusSorterUserInput,
    PerseusSorterWidgetOptions,
    SorterLegend,
    TilePlacements,
} from "@khanacademy/perseus-core";

type Move = {readonly tileId: string; readonly fromBlankId?: string};

type Rect = {x: number; y: number; width: number; height: number};

type SorterState = {
    /** The cards in the bank's order: the start input's shuffle. */
    readonly bank: ReadonlyArray<string>;
    readonly placements: TilePlacements;
    /** The input these placements go with. */
    readonly input: PerseusSorterUserInput;
};

function initialState(input: PerseusSorterUserInput): SorterState {
    return {
        bank: input.options,
        placements: input.changed ? placementsFromOrder(input.options) : {},
        input,
    };
}

/**
 * The sorter widget, as web Perseus now has it: the cards start in a
 * bank, and go into numbered blanks. Blanks are listed top to bottom, as
 * the web lays them out on a narrow screen.
 *
 * A card moves by dragging it onto a blank, or by tapping it and then a
 * blank; tapping a placed card and then the bank sends it back. Screen
 * readers get "Move to Blank n" and "Clear" actions on each card, like
 * the web's card menu. A card dropped on a full blank sends that blank's
 * card back to the bank.
 *
 * Where the cards are is this widget's state, as on the web; the input
 * changes only when every blank is filled. A reset or restore of the
 * input starts the placements again from it.
 */
function Sorter({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusSorterWidgetOptions>) {
    const {input, setInput} = useWidgetInput<PerseusSorterUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const [state, setState] = React.useState(() => initialState(input));
    const [selected, setSelected] = React.useState<Move | null>(null);
    const blankRects = React.useRef(new Map<string, Rect>());
    const blankViews = React.useRef(
        new Map<string, React.ComponentRef<typeof View>>(),
    );

    // A reset or restore replaces the input: start again from it.
    if (state.input !== input) {
        setState(initialState(input));
        setSelected(null);
    }

    if (exceedsCardLimit(options.correct)) {
        return <Text style={styles.error}>{strings.sorterTooManyCards}</Text>;
    }

    const {bank, placements} = state;
    const blankIds = options.correct.map((_, i) => getBlankId(i));
    const tileIds = bank.map((_, i) => getTileId(i));
    const contentOf = (tileId: string) => bank[tileIds.indexOf(tileId)];
    const blankLabel = (blankId: string) =>
        strings.blankLabel(blankIds.indexOf(blankId) + 1);

    function update(next: TilePlacements, message: string) {
        const nextInput = inputFromPlacements(input, next, bank);
        setState({bank, placements: next, input: nextInput});
        setSelected(null);
        if (nextInput !== input) {
            setInput(nextInput);
        }
        AccessibilityInfo.announceForAccessibility(message);
    }

    function move(m: Move, targetBlankId: string) {
        if (m.fromBlankId === targetBlankId) {
            setSelected(null);
            return;
        }
        const evicted = placements[targetBlankId];
        let message = strings.movedToTarget(
            contentOf(m.tileId),
            blankLabel(targetBlankId),
        );
        if (evicted != null && evicted !== m.tileId) {
            message += ` ${strings.returnedToChoices(contentOf(evicted))}`;
        }
        update(placeTile(placements, m, targetBlankId, 1), message);
    }

    function clear(blankId: string) {
        const tileId = placements[blankId];
        if (tileId == null) {
            return;
        }
        update(
            clearBlank(placements, blankId),
            strings.returnedToChoices(contentOf(tileId)),
        );
    }

    function onTilePress(m: Move) {
        if (selected?.tileId === m.tileId) {
            setSelected(null);
        } else if (selected != null && m.fromBlankId != null) {
            // Tapping a placed card with another card picked: put the
            // picked card in that card's blank.
            move(selected, m.fromBlankId);
        } else {
            setSelected(m);
        }
    }

    function measureBlanks() {
        for (const [blankId, view] of blankViews.current) {
            view.measureInWindow((x, y, width, height) =>
                blankRects.current.set(blankId, {x, y, width, height}),
            );
        }
    }

    function onDrop(m: Move, point: {x: number; y: number}) {
        for (const [blankId, r] of blankRects.current) {
            if (
                point.x >= r.x &&
                point.x <= r.x + r.width &&
                point.y >= r.y &&
                point.y <= r.y + r.height
            ) {
                move(m, blankId);
                return;
            }
        }
        // Dropped anywhere else, a placed card goes back to the bank.
        if (m.fromBlankId != null) {
            clear(m.fromBlankId);
        }
    }

    function tileProps(m: Move) {
        const targets = blankIds.filter((id) => id !== m.fromBlankId);
        return {
            widgetId,
            move: m,
            content: contentOf(m.tileId),
            selected: selected?.tileId === m.tileId,
            disabled,
            actions: [
                ...targets.map((id) => ({
                    name: id,
                    label: strings.moveToTarget(blankLabel(id)),
                })),
                ...(m.fromBlankId != null
                    ? [{name: "clear", label: strings.clear}]
                    : []),
            ],
            onAction: (name: string) =>
                name === "clear" && m.fromBlankId != null
                    ? clear(m.fromBlankId)
                    : move(m, name),
            onPress: () => onTilePress(m),
            onDragStart: measureBlanks,
            onDrop: (point: {x: number; y: number}) => onDrop(m, point),
        };
    }

    const bankTiles = tileIds.filter((id) => isTileInBank(placements, id, 1));

    return (
        <View style={styles.container}>
            <LegendLabel legend={options.legend} which="start" />
            <View
                role="list"
                aria-label={options.legend?.ariaLabel}
                style={styles.blanks}
            >
                {blankIds.map((blankId, i) => {
                    const tileId = placements[blankId];
                    return (
                        <View key={blankId} role="listitem" style={styles.row}>
                            <Text style={styles.number}>{i + 1}</Text>
                            <View
                                ref={(view) => {
                                    if (view == null) {
                                        blankViews.current.delete(blankId);
                                    } else {
                                        blankViews.current.set(blankId, view);
                                    }
                                }}
                                testID={`${widgetId}-${blankId}`}
                                style={[
                                    styles.blank,
                                    selected != null && tileId == null
                                        ? styles.blankTarget
                                        : null,
                                ]}
                            >
                                {/* The blank's tap target sits under its
                                    card, so the two buttons don't nest. */}
                                <Pressable
                                    testID={`${widgetId}-${blankId}-target`}
                                    aria-label={blankLabel(blankId)}
                                    disabled={disabled || selected == null}
                                    onPress={() =>
                                        selected != null &&
                                        move(selected, blankId)
                                    }
                                    style={StyleSheet.absoluteFill}
                                />
                                {tileId != null ? (
                                    <Tile
                                        {...tileProps({
                                            tileId,
                                            fromBlankId: blankId,
                                        })}
                                    />
                                ) : null}
                            </View>
                        </View>
                    );
                })}
            </View>
            <LegendLabel legend={options.legend} which="end" />
            <View testID={`${widgetId}-bank`} style={styles.bank}>
                {/* Tapping the bank with a placed card picked sends the
                    card back; the target sits under the bank's cards. */}
                <Pressable
                    aria-label={strings.choicesBank}
                    disabled={disabled || selected?.fromBlankId == null}
                    onPress={() =>
                        selected?.fromBlankId != null &&
                        clear(selected.fromBlankId)
                    }
                    style={StyleSheet.absoluteFill}
                />
                <Text style={styles.bankTitle} pointerEvents="none">
                    {strings.choicesBank}
                </Text>
                <View style={styles.bankTiles} pointerEvents="box-none">
                    {bankTiles.map((tileId) => (
                        <Tile key={tileId} {...tileProps({tileId})} />
                    ))}
                </View>
            </View>
        </View>
    );
}

function LegendLabel({
    legend,
    which,
}: {
    legend: SorterLegend | undefined;
    which: "start" | "end";
}) {
    const label = which === "start" ? legend?.startLabel : legend?.endLabel;
    if (!label) {
        return null;
    }
    return (
        <View style={styles.legend}>
            <Renderer content={label} fontSize={15} tightEnd />
        </View>
    );
}

type TileProps = {
    widgetId: string;
    move: Move;
    content: string;
    selected: boolean;
    disabled: boolean;
    actions: ReadonlyArray<{name: string; label: string}>;
    onAction: (name: string) => void;
    onPress: () => void;
    onDragStart: () => void;
    onDrop: (point: {x: number; y: number}) => void;
};

/**
 * A card. Mid-drag it follows the finger through an Animated value, so
 * the drag renders nothing; the drop is decided when the finger lifts.
 */
function Tile({
    widgetId,
    move,
    content,
    selected,
    disabled,
    actions,
    onAction,
    onPress,
    onDragStart,
    onDrop,
}: TileProps) {
    const offset = React.useRef(new Animated.ValueXY()).current;
    const [dragging, setDragging] = React.useState(false);
    const pan = usePanGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            minDistance: 6,
            testID: `${widgetId}-${move.tileId}-drag`,
            onActivate: () => {
                setDragging(true);
                onDragStart();
            },
            onUpdate: (e: {translationX: number; translationY: number}) =>
                offset.setValue({x: e.translationX, y: e.translationY}),
            onDeactivate: (e: {absoluteX: number; absoluteY: number}) =>
                onDrop({x: e.absoluteX, y: e.absoluteY}),
            onFinalize: () => {
                offset.setValue({x: 0, y: 0});
                setDragging(false);
            },
        }),
    );

    return (
        <GestureDetector gesture={pan}>
            <Animated.View
                style={[
                    dragging ? styles.dragging : null,
                    {transform: offset.getTranslateTransform()},
                ]}
            >
                <Pressable
                    testID={`${widgetId}-${move.tileId}`}
                    role="button"
                    aria-label={content}
                    aria-pressed={selected}
                    aria-disabled={disabled}
                    disabled={disabled}
                    accessibilityActions={disabled ? [] : actions}
                    onAccessibilityAction={(e) =>
                        onAction(e.nativeEvent.actionName)
                    }
                    onPress={onPress}
                    style={[
                        styles.tile,
                        selected ? styles.tileSelected : null,
                        dragging ? styles.tileDragging : null,
                    ]}
                >
                    <Renderer content={content} fontSize={16} tightEnd />
                </Pressable>
            </Animated.View>
        </GestureDetector>
    );
}

export const sorterWidget: NativeWidget<PerseusSorterWidgetOptions> = {
    type: "sorter",
    component: Sorter,
    applyAction: (input: PerseusSorterUserInput, action) =>
        action.type === "sort-cards" ? sortCards(input, action.order) : input,
};

const styles = StyleSheet.create({
    container: {marginVertical: spacing.xSmall, gap: spacing.small},
    blanks: {gap: spacing.xSmall},
    row: {flexDirection: "row", alignItems: "center", gap: spacing.small},
    number: {
        width: 20,
        textAlign: "right",
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: 16,
        color: colors.subtle,
    },
    blank: {
        flex: 1,
        minHeight: 52,
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: colors.border,
        borderRadius: 8,
        padding: 3,
        justifyContent: "center",
    },
    blankTarget: {borderColor: colors.blue, backgroundColor: colors.blueLight},
    legend: {paddingLeft: 28},
    bank: {
        backgroundColor: colors.offWhite,
        borderRadius: 8,
        padding: spacing.small,
        gap: spacing.xSmall,
        minHeight: 60,
    },
    bankTitle: {
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: 14,
        color: colors.subtle,
    },
    bankTiles: {flexDirection: "row", flexWrap: "wrap", gap: spacing.xSmall},
    tile: {
        minHeight: 42,
        justifyContent: "center",
        paddingHorizontal: spacing.small,
        paddingVertical: spacing.xxSmall,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 6,
    },
    tileSelected: {borderColor: colors.blue, borderWidth: 2},
    tileDragging: {borderColor: colors.blue},
    dragging: {zIndex: 10},
    error: {color: colors.red, fontSize: 15},
});
