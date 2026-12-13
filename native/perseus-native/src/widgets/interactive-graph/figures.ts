import {
    actions,
    buildPointAriaLabel,
    describeLinearGraph,
    describeSegmentGraph,
    englishGraphStrings,
    isUnlimitedGraphState,
    srFormatNumber,
    srPolygonLabel,
    TARGET_SIZE,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    arrowhead,
    clipLine,
    getViewBox,
    group,
    line,
    toGraph,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import type {GraphLayout} from "./graph-layout";
import type {
    InteractiveGraphAction,
    InteractiveGraphState,
    LinearGraphState,
    PointGraphState,
    PolygonGraphState,
    SegmentGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {
    GraphTheme,
    SceneNode,
    TextNode,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

const i18n = {strings: englishGraphStrings, locale: "en"};

/** The web's movable point: a dot in a white ring in a faint halo. */
const CENTER_RADIUS = 6;
const RING_RADIUS = 8;
const HALO_RADIUS = 11;
/** How much bigger a point gets while it's held, as on hover. */
const ACTIVE_GROWTH = 2;
/** The web's movable line widths, at rest and while held. */
const LINE_WIDTH = 2;
const ACTIVE_LINE_WIDTH = 4;
const KNOCKOUT = "#ffffff";

/**
 * Something on the graph a finger or a screen reader can move: a point, or
 * a whole figure.
 */
export type Handle = {
    readonly id: string;
    readonly kind: "point" | "figure";
    /** What a screen reader says it is. */
    readonly label: string;
    /**
     * The point, in graph units, that the handle's action moves: the point
     * itself, or the figure's first point.
     */
    readonly origin: vec.Vector2;
    /** Where the handle is, in scene pixels, for its accessibility box. */
    readonly center: vec.Vector2;
    /**
     * How far, in pixels, a touch at a scene pixel is from the handle, or
     * null when it misses.
     */
    readonly distance: (pixel: vec.Vector2) => number | null;
    /** The action that moves `origin` to a point in graph units. */
    readonly moveTo: (destination: vec.Vector2) => InteractiveGraphAction;
    /** The action that takes the point off the graph, where it can be. */
    readonly remove?: InteractiveGraphAction;
};

/** A graph's moving parts, drawn, and the handles that move them. */
export type GraphFigures = {
    readonly scene: SceneNode;
    readonly handles: ReadonlyArray<Handle>;
};

/** Which handle is held or focused, to draw it bigger. */
export type FigureOptions = {
    readonly theme: GraphTheme;
    readonly activeHandle: string | null;
    readonly disabled: boolean;
};

function movablePoint(
    viewport: Viewport,
    id: string,
    at: vec.Vector2,
    color: string,
    active: boolean,
): SceneNode {
    const center = toPixels(viewport, at);
    const grow = active ? ACTIVE_GROWTH : 0;
    return group(id, [
        {
            kind: "circle",
            id: `${id}-halo`,
            center,
            radius: HALO_RADIUS + grow,
            paint: {fill: color, opacity: 0.25},
        },
        {
            kind: "circle",
            id: `${id}-ring`,
            center,
            radius: RING_RADIUS + grow,
            paint: {fill: KNOCKOUT},
        },
        {
            kind: "circle",
            id: `${id}-center`,
            center,
            radius: CENTER_RADIUS + grow,
            paint: {fill: color},
        },
    ]);
}

function pointHandle(
    viewport: Viewport,
    id: string,
    at: vec.Vector2,
    label: string,
    moveTo: (destination: vec.Vector2) => InteractiveGraphAction,
    remove?: InteractiveGraphAction,
): Handle {
    const center = toPixels(viewport, at);
    return {
        id,
        kind: "point",
        label,
        origin: at,
        center,
        distance: (pixel) => {
            const d = vec.dist(pixel, center);
            return d <= TARGET_SIZE / 2 ? d : null;
        },
        moveTo,
        remove,
    };
}

/** How far a pixel is from the segment from `a` to `b`. */
export function distanceToSegment(
    pixel: vec.Vector2,
    a: vec.Vector2,
    b: vec.Vector2,
): number {
    const ab = vec.sub(b, a);
    const lengthSquared = vec.dot(ab, ab);
    const t =
        lengthSquared === 0
            ? 0
            : Math.max(
                  0,
                  Math.min(1, vec.dot(vec.sub(pixel, a), ab) / lengthSquared),
              );
    return vec.dist(pixel, vec.add(a, vec.scale(ab, t)));
}

/** Whether a pixel is inside a polygon, by the even-odd rule. */
export function isInsidePolygon(
    pixel: vec.Vector2,
    points: ReadonlyArray<vec.Vector2>,
): boolean {
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [xi, yi] = points[i];
        const [xj, yj] = points[j];
        if (
            yi > pixel[1] !== yj > pixel[1] &&
            pixel[0] < ((xj - xi) * (pixel[1] - yi)) / (yj - yi) + xi
        ) {
            inside = !inside;
        }
    }
    return inside;
}

function pointLabel(
    state: {pointLabels?: ReadonlyArray<string>},
    index: number,
    at: vec.Vector2,
): string {
    return (
        buildPointAriaLabel(
            state.pointLabels,
            index,
            at,
            i18n.strings,
            i18n.locale,
        ) ??
        i18n.strings.srPointAtCoordinates({
            pointLabel: `${index + 1}`,
            x: srFormatNumber(at[0], i18n.locale),
            y: srFormatNumber(at[1], i18n.locale),
        })
    );
}

function pointGraph(
    state: PointGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport} = layout;
    const handles = state.coords.map((at, i) =>
        pointHandle(
            viewport,
            `point-${i}`,
            at,
            pointLabel(state, i, at),
            (to) => actions.pointGraph.movePoint(i, to),
        ),
    );
    return {
        scene: group(
            "figures",
            state.coords.map((at, i) =>
                movablePoint(
                    viewport,
                    `point-${i}`,
                    at,
                    theme.interactive,
                    activeHandle === `point-${i}`,
                ),
            ),
        ),
        handles,
    };
}

/**
 * A line through two points, or a segment between them, with the web's
 * arrowheads where a line leaves the graph.
 */
function movableLine(
    viewport: Viewport,
    id: string,
    [a, b]: readonly [vec.Vector2, vec.Vector2],
    kind: "segment" | "line",
    color: string,
    active: boolean,
): SceneNode {
    const paint = {
        stroke: color,
        strokeWidth: active ? ACTIVE_LINE_WIDTH : LINE_WIDTH,
        lineCap: "round" as const,
    };
    if (kind === "segment") {
        const node = line(viewport, `${id}-line`, a, b, "segment", paint);
        return group(id, node == null ? [] : [node]);
    }
    // A line runs to the graph's edges, with an arrowhead at each, as on
    // the web.
    const ends = clipLine(
        toPixels(viewport, a),
        toPixels(viewport, b),
        getViewBox(viewport),
        "both",
    );
    if (ends == null) {
        return group(id, []);
    }
    const [from, to] = ends;
    const degrees =
        (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
    return group(id, [
        {kind: "line", id: `${id}-line`, from, to, paint},
        arrowhead(viewport, `${id}-arrow-end`, toGraph(viewport, to), degrees, {
            color,
            strokeWidth: LINE_WIDTH,
        }),
        arrowhead(
            viewport,
            `${id}-arrow-start`,
            toGraph(viewport, from),
            degrees + 180,
            {color, strokeWidth: LINE_WIDTH},
        ),
    ]);
}

function segmentGraph(
    state: SegmentGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport} = layout;
    const {srSegments} = describeSegmentGraph(state, i18n);
    const handles: Array<Handle> = [];
    const nodes: Array<SceneNode> = [];
    state.coords.forEach((segment, s) => {
        const pixels = segment.map((p) => toPixels(viewport, p));
        const description = srSegments[s];
        handles.push({
            id: `segment-${s}`,
            kind: "figure",
            label: description?.grabHandleAriaLabel ?? "",
            origin: segment[0],
            center: vec.midpoint(pixels[0], pixels[1]),
            distance: (pixel) => {
                const d = distanceToSegment(pixel, pixels[0], pixels[1]);
                return d <= TARGET_SIZE / 2 ? d : null;
            },
            moveTo: (to) => actions.segment.moveLine(s, to),
        });
        nodes.push(
            movableLine(
                viewport,
                `segment-${s}`,
                segment,
                "segment",
                theme.interactive,
                activeHandle === `segment-${s}`,
            ),
        );
    });
    state.coords.forEach((segment, s) => {
        const description = srSegments[s];
        segment.forEach((at, i) => {
            const id = `segment-${s}-point-${i}`;
            handles.push(
                pointHandle(
                    viewport,
                    id,
                    at,
                    (i === 0
                        ? description?.point1AriaLabel
                        : description?.point2AriaLabel) ?? "",
                    (to) => actions.segment.movePointInFigure(s, i, to),
                ),
            );
            nodes.push(
                movablePoint(
                    viewport,
                    id,
                    at,
                    theme.interactive,
                    activeHandle === id,
                ),
            );
        });
    });
    return {scene: group("figures", nodes), handles};
}

function linearGraph(
    state: LinearGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport} = layout;
    const coords = state.coords;
    if (coords == null) {
        return {scene: group("figures", []), handles: []};
    }
    const pixels = coords.map((p) => toPixels(viewport, p));
    const {srLinearGrabHandle} = describeLinearGraph(state, i18n);
    const handles: Array<Handle> = [
        {
            id: "line",
            kind: "figure",
            label: srLinearGrabHandle,
            origin: coords[0],
            center: vec.midpoint(pixels[0], pixels[1]),
            distance: (pixel) => {
                const d = distanceToSegment(pixel, pixels[0], pixels[1]);
                return d <= TARGET_SIZE / 2 ? d : null;
            },
            moveTo: (to) => actions.linear.moveLine(to),
        },
        ...coords.map((at, i) =>
            pointHandle(
                viewport,
                `line-point-${i}`,
                at,
                pointLabel(state, i, at),
                (to) => actions.linear.movePoint(i, to),
            ),
        ),
    ];
    return {
        scene: group("figures", [
            movableLine(
                viewport,
                "line",
                coords,
                "line",
                theme.interactive,
                activeHandle === "line",
            ),
            ...coords.map((at, i) =>
                movablePoint(
                    viewport,
                    `line-point-${i}`,
                    at,
                    theme.interactive,
                    activeHandle === `line-point-${i}`,
                ),
            ),
        ]),
        handles,
    };
}

/** The web's side length label: exact, or rounded with "≈". */
function sideLengthText(
    length: number,
    snapTo: PolygonGraphState["snapTo"],
): string {
    return Number.isInteger(length)
        ? `${length}`
        : `≈ ${length.toFixed(snapTo === "sides" ? 0 : 1)}`;
}

function polygonGraph(
    state: PolygonGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport} = layout;
    const {coords} = state;
    const pixels = coords.map((p) => toPixels(viewport, p));
    const closed = state.numSides !== "unlimited" || state.closedPolygon;
    const handles: Array<Handle> = [];
    if (coords.length > 0) {
        handles.push({
            id: "polygon",
            kind: "figure",
            label: srPolygonLabel(
                coords,
                state.pointLabels,
                i18n.strings,
                i18n.locale,
            ),
            origin: coords[0],
            center: vec.scale(
                pixels.reduce((sum, p) => vec.add(sum, p), [0, 0]),
                1 / pixels.length,
            ),
            distance: (pixel) => {
                if (closed && isInsidePolygon(pixel, pixels)) {
                    return TARGET_SIZE / 2;
                }
                let nearest = Infinity;
                const count = closed ? pixels.length : pixels.length - 1;
                for (let i = 0; i < count; i++) {
                    nearest = Math.min(
                        nearest,
                        distanceToSegment(
                            pixel,
                            pixels[i],
                            pixels[(i + 1) % pixels.length],
                        ),
                    );
                }
                return nearest <= TARGET_SIZE / 2 ? nearest : null;
            },
            moveTo: (to) => actions.polygon.moveAll(to),
        });
    }
    coords.forEach((at, i) => {
        handles.push(
            pointHandle(
                viewport,
                `polygon-point-${i}`,
                at,
                pointLabel(state, i, at),
                (to) => actions.polygon.movePoint(i, to),
                state.numSides === "unlimited"
                    ? actions.polygon.removePoint(i)
                    : undefined,
            ),
        );
    });

    const sideLabels: Array<TextNode> = [];
    if (state.showSides === true && closed) {
        coords.forEach((start, i) => {
            const end = coords[(i + 1) % coords.length];
            const [x, y] = vec.midpoint(start, end);
            sideLabels.push({
                kind: "text",
                id: `side-${i}`,
                position: toPixels(viewport, [x, y]),
                text: sideLengthText(vec.dist(start, end), state.snapTo),
                fontSize: 16,
                fontWeight: "bold",
                anchor: "middle",
                baseline: "middle",
                color: theme.foreground,
            });
        });
    }

    const outline: SceneNode = {
        kind: closed ? "polygon" : "polyline",
        id: "polygon-outline",
        points: pixels,
        paint: {
            stroke: theme.interactive,
            strokeWidth:
                activeHandle === "polygon" ? ACTIVE_LINE_WIDTH : LINE_WIDTH,
            lineJoin: "round",
            fill: "none",
        },
    };
    return {
        scene: group("figures", [
            outline,
            ...sideLabels,
            ...coords.map((at, i) =>
                movablePoint(
                    viewport,
                    `polygon-point-${i}`,
                    at,
                    theme.interactive,
                    activeHandle === `polygon-point-${i}`,
                ),
            ),
        ]),
        handles,
    };
}

/** The graph types Perseus Native can draw and move so far. */
export const SUPPORTED_GRAPH_TYPES: ReadonlySet<InteractiveGraphState["type"]> =
    new Set(["point", "segment", "linear", "polygon"]);

/**
 * A graph's moving parts and their handles, for the graph types in
 * {@link SUPPORTED_GRAPH_TYPES}. Handles come in drawing order, so a later
 * one is on top: figures first, then their points.
 */
export function buildFigures(
    state: InteractiveGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    switch (state.type) {
        case "point":
            return pointGraph(state, layout, options);
        case "segment":
            return segmentGraph(state, layout, options);
        case "linear":
            return linearGraph(state, layout, options);
        case "polygon":
            return polygonGraph(state, layout, options);
        default:
            return {scene: group("figures", []), handles: []};
    }
}

/**
 * The handle a touch at a scene pixel grabs: the nearest point within
 * reach, and otherwise the topmost figure under it.
 */
export function grabHandle(
    handles: ReadonlyArray<Handle>,
    pixel: vec.Vector2,
): Handle | null {
    let best: Handle | null = null;
    let bestDistance = Infinity;
    for (const kind of ["point", "figure"] as const) {
        for (const handle of handles) {
            if (handle.kind !== kind) {
                continue;
            }
            const d = handle.distance(pixel);
            if (d != null && d <= bestDistance) {
                best = handle;
                bestDistance = d;
            }
        }
        if (best != null) {
            return best;
        }
    }
    return null;
}

/**
 * Whether a tap on an empty part of the graph adds a point: on point and
 * polygon graphs with no set number of points, until the polygon is
 * closed.
 */
export function canAddPoints(state: InteractiveGraphState): boolean {
    return (
        isUnlimitedGraphState(state) &&
        !(state.type === "polygon" && state.closedPolygon)
    );
}

/**
 * Whether tapping this handle closes an unlimited polygon: its first point,
 * once there are three.
 */
export function closesPolygon(
    state: InteractiveGraphState,
    handle: Handle,
): boolean {
    return (
        state.type === "polygon" &&
        state.numSides === "unlimited" &&
        !state.closedPolygon &&
        state.coords.length >= 3 &&
        handle.id === "polygon-point-0"
    );
}
