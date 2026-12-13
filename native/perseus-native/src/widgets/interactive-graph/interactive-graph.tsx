import {
    actions,
    englishGraphStrings,
    getAnnouncementText,
    initializeGraphState,
    interactiveGraphReducer,
    mafsStateToInteractiveGraph,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    getViewBox,
    group,
    toGraph,
    toPixels,
} from "@khanacademy/perseus-graph-scene";
import * as React from "react";
import {AccessibilityInfo, StyleSheet, Text, View} from "react-native";
import {
    GestureDetector,
    GestureStateManager,
    usePanGesture,
    useSimultaneousGestures,
    useTapGesture,
} from "react-native-gesture-handler";

import {SceneDrawing} from "../../graph-scene/scene-drawing";
import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {
    createThemedStyles,
    lightTheme,
    spacing,
    usePerseusTheme,
} from "../../ui/theme";
import {useStableConfig} from "../../ui/use-stable-config";

import {buildBackground} from "./background";
import {GraphBackgroundImage} from "./background-image";
import {
    SUPPORTED_GRAPH_TYPES,
    buildFigures,
    canAddPoints,
    closesPolygon,
    grabHandle,
} from "./figures";
import {describeGraph} from "./graph-description";
import {GRAPH_MARGIN, MAX_GRAPH_SIZE, getGraphLayout} from "./graph-layout";
import {buildLockedFigures} from "./locked-figures";
import {
    CENTER_TO_TOP_LEFT,
    PROTRACTOR_SIZE,
    initialProtractor,
    moveProtractor,
    protractorAngle,
    protractorHandle,
    protractorScale,
    protractorTarget,
    turnProtractor,
} from "./protractor";
import {ProtractorImage} from "./protractor-image";

import type {Handle, KeyboardMoves} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {ProtractorState} from "./protractor";
import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusGraphType,
    PerseusInteractiveGraphUserInput,
    PerseusInteractiveGraphWidgetOptions,
} from "@khanacademy/perseus-core";
import type {
    InteractiveGraphAction,
    InteractiveGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {AccessibilityActionEvent} from "react-native";

/**
 * What's being dragged, and where the finger went down: a handle or the
 * protractor (moved, in graph units, or turned, in pixels).
 */
type Grab =
    | {
          readonly kind: "handle";
          readonly handle: Handle;
          readonly pickup: vec.Vector2;
      }
    | {
          readonly kind: "move-protractor";
          readonly start: ProtractorState;
          readonly pickup: vec.Vector2;
      }
    | {
          readonly kind: "turn-protractor";
          readonly start: ProtractorState;
          readonly pickup: vec.Vector2;
      };

const MOVES: ReadonlyArray<{
    name: string;
    label: string;
    key: keyof KeyboardMoves;
    direction: vec.Vector2;
}> = [
    {name: "moveUp", label: strings.moveUp, key: "up", direction: [0, 1]},
    {
        name: "moveDown",
        label: strings.moveDown,
        key: "down",
        direction: [0, -1],
    },
    {
        name: "moveLeft",
        label: strings.moveLeft,
        key: "left",
        direction: [-1, 0],
    },
    {
        name: "moveRight",
        label: strings.moveRight,
        key: "right",
        direction: [1, 0],
    },
];

function initialize(
    graph: PerseusGraphType,
    layout: GraphLayout,
): InteractiveGraphState {
    return initializeGraphState({
        graph,
        range: layout.range,
        step: layout.tickStep,
        snapStep: layout.snapStep,
    });
}

function announce(state: InteractiveGraphState) {
    if (state.stateAnnouncement != null) {
        AccessibilityInfo.announceForAccessibility(
            getAnnouncementText(
                state.stateAnnouncement,
                englishGraphStrings,
                "en",
            ),
        );
    }
}

/**
 * The interactive graph widget: the web's graph drawn with
 * perseus-graph-scene and Skia, for the graph types Perseus Native has
 * ported. The graph's state and every move are the web's own, from
 * perseus-graph-logic, so it snaps and keeps points in range the same way.
 *
 * A drag moves the graph's local state and the store gets the user input
 * when the finger lifts, so a drag renders only this widget. Each point and
 * figure has a box screen readers can find, with actions that move it a
 * snap step at a time, as the arrow keys do on the web.
 */
function InteractiveGraph({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusInteractiveGraphWidgetOptions>) {
    const styles = useStyles();
    const {input, updateInput} =
        useWidgetInput<PerseusInteractiveGraphUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const [width, setWidth] = React.useState(0);
    const layout = React.useMemo(
        () => getGraphLayout(options, Math.max(width - GRAPH_MARGIN * 2, 0)),
        [options, width],
    );

    // A static graph shows the correct answer, as on the web.
    const graph: PerseusGraphType = isStatic
        ? options.correct
        : input ?? options.graph;

    const [state, setState] = React.useState(() => initialize(graph, layout));
    // Start again from the store's input when it changes from outside, as
    // when the item is reset.
    const [syncedGraph, setSyncedGraph] = React.useState(graph);
    if (syncedGraph !== graph) {
        setSyncedGraph(graph);
        setState(initialize(graph, layout));
    }
    const stateRef = React.useRef(state);
    stateRef.current = state;

    const [grab, setGrab] = React.useState<Grab | null>(null);
    const [protractor, setProtractor] = React.useState(() =>
        initialProtractor(layout),
    );
    const protractorRef = React.useRef(protractor);
    protractorRef.current = protractor;
    const grabRef = React.useRef<Grab | null>(null);

    const theme = usePerseusTheme().graph;
    const lockedFigures = options.lockedFigures;
    const background = React.useMemo(
        () =>
            group("background", [
                buildBackground(layout, theme),
                buildLockedFigures(lockedFigures ?? [], layout),
            ]),
        [layout, theme, lockedFigures],
    );
    const figures = React.useMemo(
        () =>
            buildFigures(state, layout, {
                theme,
                activeHandle: grab?.kind === "handle" ? grab.handle.id : null,
                disabled,
            }),
        [state, layout, theme, grab, disabled],
    );
    const handlesRef = React.useRef(figures.handles);
    handlesRef.current = figures.handles;

    const box = getViewBox(layout.viewport);
    const graphDescription = describeGraph(
        state,
        layout.markings,
        options.fullGraphAriaLabel,
        options.fullGraphAriaDescription,
    );
    // From the graph to the widget's sides, which is at least the margin.
    // Touches are taken across all of it, not only on the graph, so the
    // protractor's handle can still be turned when it's past the graph.
    const sideMargin = Math.max(
        GRAPH_MARGIN,
        (width - layout.viewport.width) / 2,
    );
    // Touches are reported from the touch area's top left.
    const toScene = (x: number, y: number): vec.Vector2 => [
        x - sideMargin + box.x,
        y - GRAPH_MARGIN + box.y,
    ];

    function apply(action: InteractiveGraphAction): InteractiveGraphState {
        const next = interactiveGraphReducer(stateRef.current, action);
        stateRef.current = next;
        setState(next);
        return next;
    }

    function commit(next: InteractiveGraphState) {
        const userInput = mafsStateToInteractiveGraph(next, graph);
        setSyncedGraph(userInput);
        updateInput(() => userInput);
    }

    function startGrab(x: number, y: number, handlerTag: number) {
        const pixel = toScene(x, y);
        const handle = grabHandle(handlesRef.current, pixel);
        const protractorPart =
            handle == null && options.showProtractor
                ? protractorTarget(protractorRef.current, layout, pixel)
                : null;
        if (protractorPart != null) {
            const start = protractorRef.current;
            const next: Grab =
                protractorPart === "move"
                    ? {
                          kind: "move-protractor",
                          start,
                          pickup: toGraph(layout.viewport, pixel),
                      }
                    : {kind: "turn-protractor", start, pickup: pixel};
            grabRef.current = next;
            setGrab(next);
            return;
        }
        if (handle == null) {
            // Let the page scroll. Jest has no native gesture state to set.
            try {
                GestureStateManager.fail(handlerTag);
            } catch {
                // Nothing to do.
            }
            return;
        }
        const next: Grab = {
            kind: "handle",
            handle,
            pickup: toGraph(layout.viewport, pixel),
        };
        grabRef.current = next;
        setGrab(next);
    }

    function dragTo(x: number, y: number) {
        const current = grabRef.current;
        if (current == null) {
            return;
        }
        const pixel = toScene(x, y);
        const at = toGraph(layout.viewport, pixel);
        switch (current.kind) {
            case "handle":
                apply(
                    current.handle.moveTo(
                        vec.add(
                            current.handle.origin,
                            vec.sub(at, current.pickup),
                        ),
                    ),
                );
                return;
            case "move-protractor":
                setProtractor(
                    moveProtractor(
                        current.start,
                        layout,
                        vec.add(
                            current.start.center,
                            vec.sub(at, current.pickup),
                        ),
                    ),
                );
                return;
            case "turn-protractor":
                setProtractor(
                    turnProtractor(
                        current.start,
                        layout,
                        vec.sub(pixel, current.pickup),
                    ),
                );
                return;
        }
    }

    function endGrab() {
        if (grabRef.current?.kind === "handle") {
            commit(stateRef.current);
            announce(stateRef.current);
        }
        grabRef.current = null;
        setGrab(null);
    }

    const pan = usePanGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            minDistance: 2,
            testID: `${widgetId}-pan`,
            onBegin: (e: {x: number; y: number; handlerTag: number}) =>
                startGrab(e.x, e.y, e.handlerTag),
            onUpdate: (e: {x: number; y: number}) => dragTo(e.x, e.y),
            onFinalize: () => endGrab(),
        }),
    );

    function tapAt(x: number, y: number) {
        const pixel = toScene(x, y);
        const current = stateRef.current;
        const handle = grabHandle(handlesRef.current, pixel);
        let next: InteractiveGraphState | null = null;
        if (handle != null && closesPolygon(current, handle)) {
            next = apply(actions.polygon.closePolygon());
        } else if (handle == null && canAddPoints(current)) {
            next = apply(
                actions.pointGraph.addPoint(toGraph(layout.viewport, pixel)),
            );
        }
        if (next != null) {
            commit(next);
            announce(next);
        }
    }

    const tap = useTapGesture(
        useStableConfig({
            runOnJS: true,
            disableReanimated: true,
            enabled: !disabled,
            testID: `${widgetId}-tap`,
            onActivate: (e: {x: number; y: number}) => tapAt(e.x, e.y),
        }),
    );
    const gesture = useSimultaneousGestures(pan, tap);

    function onAccessibilityAction(
        handle: Handle,
        e: AccessibilityActionEvent,
    ) {
        if (e.nativeEvent.actionName === "remove" && handle.remove != null) {
            const next = apply(handle.remove);
            commit(next);
            announce(next);
            return;
        }
        const move = MOVES.find((m) => m.name === e.nativeEvent.actionName);
        if (move == null) {
            return;
        }
        const step: vec.Vector2 = [
            move.direction[0] * layout.snapStep[0],
            move.direction[1] * layout.snapStep[1],
        ];
        const destination =
            handle.keyboardMoves?.[move.key] ?? vec.add(handle.origin, step);
        const next = apply(handle.moveTo(destination));
        commit(next);
        announce(next);
    }

    const supported = SUPPORTED_GRAPH_TYPES.has(state.type);
    // The protractor image's top left corner, from the graph's.
    const protractorTopLeft = vec.add(
        vec.sub(toPixels(layout.viewport, protractor.center), [box.x, box.y]),
        CENTER_TO_TOP_LEFT,
    );
    const {width: side, height} = layout.viewport;
    return (
        <View
            style={styles.container}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
            testID={`${widgetId}-container`}
        >
            {!supported ? (
                <Text style={styles.message}>{strings.graphNotSupported}</Text>
            ) : null}
            {supported && side > 0 ? (
                <GestureDetector gesture={gesture}>
                    <View
                        style={{
                            paddingHorizontal: sideMargin,
                            paddingVertical: GRAPH_MARGIN,
                        }}
                        testID={`${widgetId}-touch-area`}
                    >
                        <View style={{width: side, height}}>
                            <GraphBackgroundImage
                                image={options.backgroundImage}
                                graphWidth={side}
                            />
                            <View
                                style={StyleSheet.absoluteFill}
                                importantForAccessibility="no-hide-descendants"
                                accessibilityElementsHidden
                            >
                                <SceneDrawing
                                    scene={background}
                                    viewport={layout.viewport}
                                    overflow={GRAPH_MARGIN}
                                />
                            </View>
                            {options.showProtractor ? (
                                <View
                                    style={styles.protractorLayer}
                                    importantForAccessibility="no-hide-descendants"
                                    accessibilityElementsHidden
                                    pointerEvents="none"
                                    testID={`${widgetId}-protractor`}
                                >
                                    <View
                                        testID={`${widgetId}-protractor-image`}
                                        style={[
                                            styles.protractorImage,
                                            {
                                                left: protractorTopLeft[0],
                                                top: protractorTopLeft[1],
                                                transform: [
                                                    {
                                                        rotate: `${protractorAngle(
                                                            protractor,
                                                        )}deg`,
                                                    },
                                                    {
                                                        scale: protractorScale(
                                                            layout,
                                                        ),
                                                    },
                                                ],
                                            },
                                        ]}
                                    >
                                        <ProtractorImage />
                                    </View>
                                    <SceneDrawing
                                        scene={protractorHandle(
                                            protractor,
                                            layout,
                                            theme.interactive,
                                        )}
                                        viewport={layout.viewport}
                                        // The handle goes wherever the protractor
                                        // does: past the graph to the widget's edges.
                                        overflow={sideMargin}
                                        testID={`${widgetId}-protractor-handle`}
                                    />
                                </View>
                            ) : null}
                            <View style={StyleSheet.absoluteFill}>
                                <SceneDrawing
                                    scene={figures.scene}
                                    viewport={layout.viewport}
                                    overflow={GRAPH_MARGIN}
                                />
                            </View>
                            <View
                                style={StyleSheet.absoluteFill}
                                testID={`${widgetId}-graph`}
                            >
                                {graphDescription !== "" ? (
                                    <View
                                        testID={`${widgetId}-description`}
                                        accessible
                                        role="img"
                                        aria-label={graphDescription}
                                        accessibilityHint={
                                            state.type === "none" || disabled
                                                ? undefined
                                                : strings.srGraphInstructions
                                        }
                                        pointerEvents="none"
                                        style={StyleSheet.absoluteFill}
                                    />
                                ) : null}
                                {(lockedFigures ?? []).map((figure, i) =>
                                    "ariaLabel" in figure &&
                                    figure.ariaLabel != null &&
                                    figure.ariaLabel !== "" ? (
                                        <View
                                            key={`locked-${i}`}
                                            testID={`${widgetId}-locked-${i}`}
                                            accessible
                                            role="img"
                                            aria-label={figure.ariaLabel}
                                            pointerEvents="none"
                                            style={StyleSheet.absoluteFill}
                                        />
                                    ) : null,
                                )}
                                {figures.handles.map((handle) => (
                                    <View
                                        key={handle.id}
                                        testID={`${widgetId}-${handle.id}`}
                                        accessible
                                        role="button"
                                        aria-label={handle.label}
                                        aria-disabled={disabled}
                                        accessibilityActions={
                                            disabled
                                                ? []
                                                : [
                                                      ...MOVES.map(
                                                          ({name, label}) => ({
                                                              name,
                                                              label,
                                                          }),
                                                      ),
                                                      ...(handle.remove == null
                                                          ? []
                                                          : [
                                                                {
                                                                    name: "remove",
                                                                    label: strings.removePoint,
                                                                },
                                                            ]),
                                                  ]
                                        }
                                        onAccessibilityAction={(e) =>
                                            onAccessibilityAction(handle, e)
                                        }
                                        pointerEvents="none"
                                        style={[
                                            styles.handle,
                                            {
                                                left:
                                                    handle.center[0] -
                                                    box.x -
                                                    HANDLE_SIZE / 2,
                                                top:
                                                    handle.center[1] -
                                                    box.y -
                                                    HANDLE_SIZE / 2,
                                            },
                                        ]}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>
                </GestureDetector>
            ) : null}
        </View>
    );
}

/** The size of a handle's box for screen readers, the web's touch target. */
const HANDLE_SIZE = 44;

export const interactiveGraphWidget: NativeWidget<PerseusInteractiveGraphWidgetOptions> =
    {
        type: "interactive-graph",
        component: InteractiveGraph,
        // A drag that ends at the target: the point's handle turns the
        // target into the graph's own move, as it does mid-drag.
        applyAction: (input: PerseusGraphType, action, options) => {
            if (action.type !== "move-point") {
                throw new Error(`interactive-graph can't ${action.type}`);
            }
            const layout = getGraphLayout(options, MAX_GRAPH_SIZE);
            const state = initialize(input, layout);
            const points = buildFigures(state, layout, {
                theme: lightTheme.graph,
                activeHandle: null,
                disabled: false,
            }).handles.filter((handle) => handle.kind === "point");
            const point = points.at(action.pointIndex);
            if (point == null) {
                throw new Error(`The graph has no point ${action.pointIndex}`);
            }
            return mafsStateToInteractiveGraph(
                interactiveGraphReducer(state, point.moveTo(action.to)),
                input,
            );
        },
    };

const useStyles = createThemedStyles((colors) => ({
    container: {
        alignItems: "center",
        marginVertical: spacing.xSmall,
        // The protractor can go past the graph, but not past the widget,
        // onto the content around it.
        overflow: "hidden",
    },
    handle: {
        position: "absolute",
        width: HANDLE_SIZE,
        height: HANDLE_SIZE,
    },
    message: {color: colors.subtle, fontSize: 15},
    // Unlike on the web, the protractor isn't clipped to the graph, so the
    // whole of it can be used when it's moved near an edge.
    protractorLayer: {
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
    },
    protractorImage: {
        position: "absolute",
        width: PROTRACTOR_SIZE[0],
        height: PROTRACTOR_SIZE[1],
        // It turns about its center.
        transformOrigin: [-CENTER_TO_TOP_LEFT[0], -CENTER_TO_TOP_LEFT[1], 0],
    },
}));
