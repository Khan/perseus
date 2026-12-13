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
import {createThemedStyles, spacing, typography} from "../../ui/theme";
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

/**
 * The card being dragged, drawn in a layer over the whole widget: where
 * the card was when the drag started, relative to the widget, and the
 * card's offset from there.
 */
type Drag = {
    readonly tileId: string;
    readonly content: string;
    readonly rect: Rect;
    readonly offset: Animated.ValueXY;
};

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
    const styles = useStyles();
    const {input, setInput} = useWidgetInput<PerseusSorterUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const [state, setState] = React.useState(() => initialState(input));
    const [selected, setSelected] = React.useState<Move | null>(null);
    const blankRects = React.useRef(new Map<string, Rect>());
    const blankViews = React.useRef(
        new Map<string, React.ComponentRef<typeof View>>(),
    );
    const containerRef = React.useRef<React.ComponentRef<typeof View>>(null);
    const [drag, setDrag] = React.useState<Drag | null>(null);
    // The drag that's under way, so a measure that comes back after its
    // drag has ended doesn't show the card again.
    const dragToken = React.useRef<object | null>(null);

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

    /**
     * Shows the dragged card in the layer over the widget, and hides it
     * where it was. A card moved where it sits could draw under the views
     * after its parent, such as the bank under a card dragged out of a
     * blank, since zIndex only orders views with the same parent.
     */
    function startDrag(
        tileId: string,
        view: React.ComponentRef<typeof View> | null,
        offset: Animated.ValueXY,
    ) {
        measureBlanks();
        const token = {};
        dragToken.current = token;
        const container = containerRef.current;
        if (view == null || container == null) {
            return;
        }
        container.measureInWindow((cx, cy) =>
            view.measureInWindow((x, y, width, height) => {
                if (dragToken.current === token) {
                    setDrag({
                        tileId,
                        content: contentOf(tileId),
                        rect: {x: x - cx, y: y - cy, width, height},
                        offset,
                    });
                }
            }),
        );
    }

    function endDrag() {
        dragToken.current = null;
        setDrag(null);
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
            hidden: drag?.tileId === m.tileId,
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
            onDragStart: (
                view: React.ComponentRef<typeof View> | null,
                offset: Animated.ValueXY,
            ) => startDrag(m.tileId, view, offset),
            onDragEnd: endDrag,
            onDrop: (point: {x: number; y: number}) => onDrop(m, point),
        };
    }

    const bankTiles = tileIds.filter((id) => isTileInBank(placements, id, 1));

    return (
        <View ref={containerRef} style={styles.container}>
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
            {drag != null ? (
                <Animated.View
                    testID={`${widgetId}-drag-layer`}
                    pointerEvents="none"
                    aria-hidden
                    style={[
                        styles.dragLayer,
                        {
                            left: drag.rect.x,
                            top: drag.rect.y,
                            width: drag.rect.width,
                            height: drag.rect.height,
                            transform: drag.offset.getTranslateTransform(),
                        },
                    ]}
                >
                    <View
                        style={[
                            styles.tile,
                            styles.tileDragging,
                            styles.dragLayerTile,
                        ]}
                    >
                        <Renderer
                            content={drag.content}
                            fontSize={16}
                            tightEnd
                        />
                    </View>
                </Animated.View>
            ) : null}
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
    const styles = useStyles();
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
    /** Drawn in the drag layer for now, so hidden here. */
    hidden: boolean;
    disabled: boolean;
    actions: ReadonlyArray<{name: string; label: string}>;
    onAction: (name: string) => void;
    onPress: () => void;
    onDragStart: (
        view: React.ComponentRef<typeof View> | null,
        offset: Animated.ValueXY,
    ) => void;
    onDragEnd: () => void;
    onDrop: (point: {x: number; y: number}) => void;
};

/**
 * A card. Mid-drag the widget draws a copy of it in a layer on top, which
 * follows the finger through an Animated value, so moving renders
 * nothing; the drop is decided when the finger lifts.
 */
function Tile({
    widgetId,
    move,
    content,
    selected,
    hidden,
    disabled,
    actions,
    onAction,
    onPress,
    onDragStart,
    onDragEnd,
    onDrop,
}: TileProps) {
    const styles = useStyles();
    const offset = React.useRef(new Animated.ValueXY()).current;
    const viewRef = React.useRef<React.ComponentRef<typeof View>>(null);
    const pan = usePanGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            minDistance: 6,
            testID: `${widgetId}-${move.tileId}-drag`,
            onActivate: () => onDragStart(viewRef.current, offset),
            onUpdate: (e: {translationX: number; translationY: number}) =>
                offset.setValue({x: e.translationX, y: e.translationY}),
            onDeactivate: (e: {absoluteX: number; absoluteY: number}) =>
                onDrop({x: e.absoluteX, y: e.absoluteY}),
            onFinalize: () => {
                offset.setValue({x: 0, y: 0});
                onDragEnd();
            },
        }),
    );

    return (
        <GestureDetector gesture={pan}>
            <View ref={viewRef} style={hidden ? styles.hidden : null}>
                <Pressable
                    testID={`${widgetId}-${move.tileId}`}
                    role="button"
                    aria-label={spokenContent(content)}
                    aria-pressed={selected}
                    aria-disabled={disabled}
                    disabled={disabled}
                    accessibilityActions={disabled ? [] : actions}
                    onAccessibilityAction={(e) =>
                        onAction(e.nativeEvent.actionName)
                    }
                    onPress={onPress}
                    style={[styles.tile, selected ? styles.tileSelected : null]}
                >
                    <Renderer content={content} fontSize={16} tightEnd />
                </Pressable>
            </View>
        </GestureDetector>
    );
}

export const sorterWidget: NativeWidget<PerseusSorterWidgetOptions> = {
    type: "sorter",
    component: Sorter,
    applyAction: (input: PerseusSorterUserInput, action) =>
        action.type === "sort-cards" ? sortCards(input, action.order) : input,
};

const useStyles = createThemedStyles((colors) => ({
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
    hidden: {opacity: 0},
    // Last in the widget, so it draws over the blanks and the bank.
    dragLayer: {position: "absolute"},
    dragLayerTile: {flex: 1},
    error: {color: colors.red, fontSize: 15},
}));

/**
 * A card's content as its label: its math without the dollar signs, read
 * as TeX, as the math elsewhere is until math-blocks can speak it.
 */
function spokenContent(content: string): string {
    return content.replace(/\$([^$]*)\$/g, "$1");
}
