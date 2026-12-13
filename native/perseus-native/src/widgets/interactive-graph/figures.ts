import {
    actions,
    describeLinearGraph,
    describeLinearSystemGraph,
    describeRayGraph,
    describeSegmentGraph,
    isUnlimitedGraphState,
    describePolygonGraph,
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

import {angleGraph} from "./angle-figure";
import {circleGraph} from "./circle-figure";
import {
    i18n,
    LINE_WIDTH,
    ACTIVE_LINE_WIDTH,
    movablePoint,
    pointHandle,
    pointLabel,
    distanceToSegment,
    isInsidePolygon,
} from "./figure-parts";
import {
    absoluteValueGraph,
    exponentialGraph,
    logarithmGraph,
    quadraticGraph,
    sinusoidGraph,
    tangentGraph,
} from "./function-figures";
import {polygonAngles} from "./polygon-angles";
import {vectorGraph} from "./vector-figure";

import type {Handle, GraphFigures, FigureOptions} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {
    InteractiveGraphAction,
    InteractiveGraphState,
    LinearGraphState,
    LinearSystemGraphState,
    PointGraphState,
    PolygonGraphState,
    RayGraphState,
    SegmentGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {
    SceneNode,
    TextNode,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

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
 * A line through two points, a ray from the first through the second, or a
 * segment between them, with the web's arrowheads where a line or ray
 * leaves the graph.
 */
function movableLine(
    viewport: Viewport,
    id: string,
    [a, b]: readonly [vec.Vector2, vec.Vector2],
    kind: "segment" | "ray" | "line",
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
    // A line runs to the graph's edges, and a ray to one edge, with an
    // arrowhead at each, as on the web.
    const ends = clipLine(
        toPixels(viewport, a),
        toPixels(viewport, b),
        getViewBox(viewport),
        kind === "line" ? "both" : "end",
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
        kind === "line" &&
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
    // Each segment's handles in the web's reading order: one end, the
    // segment, the other end. Points win a grab wherever they are listed.
    const segmentHandles: Array<Array<Handle>> = state.coords.map(() => []);
    const nodes: Array<SceneNode> = [];
    state.coords.forEach((segment, s) => {
        const pixels = segment.map((p) => toPixels(viewport, p));
        const description = srSegments[s];
        segmentHandles[s].push({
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
            const handles = segmentHandles[s];
            // The first end goes before the segment, the second after.
            handles.splice(
                i === 0 ? 0 : handles.length,
                0,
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
    return {scene: group("figures", nodes), handles: segmentHandles.flat()};
}

/** What a line figure's handles say and do. */
type LineFigureParts = {
    readonly id: string;
    readonly kind: "ray" | "line";
    readonly label: string;
    readonly pointLabels: readonly [string, string];
    readonly moveLine: (newStart: vec.Vector2) => InteractiveGraphAction;
    readonly movePoint: (
        index: number,
        destination: vec.Vector2,
    ) => InteractiveGraphAction;
};

/**
 * A line or ray and its two points, drawn, with a handle for the figure
 * and one for each point. Points' ids are the figure's with `-point-i`.
 */
function lineFigure(
    viewport: Viewport,
    coords: readonly [vec.Vector2, vec.Vector2],
    parts: LineFigureParts,
    {theme, activeHandle}: FigureOptions,
): {nodes: ReadonlyArray<SceneNode>; handles: ReadonlyArray<Handle>} {
    const {id} = parts;
    const pixels = coords.map((p) => toPixels(viewport, p));
    const pointId = (i: number) => `${id}-point-${i}`;
    return {
        nodes: [
            movableLine(
                viewport,
                id,
                coords,
                parts.kind,
                theme.interactive,
                activeHandle === id,
            ),
            ...coords.map((at, i) =>
                movablePoint(
                    viewport,
                    pointId(i),
                    at,
                    theme.interactive,
                    activeHandle === pointId(i),
                ),
            ),
        ],
        // The web's reading order: one end, the line, then the other end.
        // Points win a grab wherever they are in the list.
        handles: [
            pointHandle(
                viewport,
                pointId(0),
                coords[0],
                parts.pointLabels[0],
                (to) => parts.movePoint(0, to),
            ),
            {
                id,
                kind: "figure",
                label: parts.label,
                origin: coords[0],
                center: vec.midpoint(pixels[0], pixels[1]),
                distance: (pixel) => {
                    const d = distanceToSegment(pixel, pixels[0], pixels[1]);
                    return d <= TARGET_SIZE / 2 ? d : null;
                },
                moveTo: parts.moveLine,
            },
            pointHandle(
                viewport,
                pointId(1),
                coords[1],
                parts.pointLabels[1],
                (to) => parts.movePoint(1, to),
            ),
        ],
    };
}

function linearGraph(
    state: LinearGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const coords = state.coords;
    if (coords == null) {
        return {scene: group("figures", []), handles: []};
    }
    const {srLinearGrabHandle} = describeLinearGraph(state, i18n);
    const {nodes, handles} = lineFigure(
        layout.viewport,
        coords,
        {
            id: "line",
            kind: "line",
            label: srLinearGrabHandle,
            pointLabels: [
                pointLabel(state, 0, coords[0]),
                pointLabel(state, 1, coords[1]),
            ],
            moveLine: actions.linear.moveLine,
            movePoint: actions.linear.movePoint,
        },
        options,
    );
    return {scene: group("figures", nodes), handles};
}

function rayGraph(
    state: RayGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {srRayEndpoint, srRayTerminalPoint, srRayGrabHandle} =
        describeRayGraph(state, i18n);
    const {nodes, handles} = lineFigure(
        layout.viewport,
        state.coords,
        {
            id: "ray",
            kind: "ray",
            label: srRayGrabHandle,
            pointLabels: [srRayEndpoint, srRayTerminalPoint],
            moveLine: actions.ray.moveRay,
            movePoint: actions.ray.movePoint,
        },
        options,
    );
    return {scene: group("figures", nodes), handles};
}

function linearSystemGraph(
    state: LinearSystemGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {srLines} = describeLinearSystemGraph(state, i18n);
    const nodes: Array<SceneNode> = [];
    const handles: Array<Handle> = [];
    state.coords.forEach((coords, l) => {
        const description = srLines[l];
        const figure = lineFigure(
            layout.viewport,
            coords,
            {
                id: `line-${l}`,
                kind: "line",
                label: description?.grabHandleAriaLabel ?? "",
                pointLabels: [
                    description?.point1AriaLabel ?? "",
                    description?.point2AriaLabel ?? "",
                ],
                moveLine: (to) => actions.linearSystem.moveLine(l, to),
                movePoint: (i, to) =>
                    actions.linearSystem.movePointInFigure(l, i, to),
            },
            options,
        );
        nodes.push(...figure.nodes);
        handles.push(...figure.handles);
    });
    return {scene: group("figures", nodes), handles};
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

/**
 * The polygon's label, as the web gives it: its points' coordinates only
 * on a coordinate plane.
 */
function polygonLabel(state: PolygonGraphState, layout: GraphLayout): string {
    const {srPolygonElementsNum, srPolygonGraphPoints} = describePolygonGraph(
        state,
        i18n,
        layout.markings,
    );
    return srPolygonGraphPoints
        ? `${srPolygonElementsNum} ${srPolygonGraphPoints}`
        : srPolygonElementsNum;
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
            label: polygonLabel(state, layout),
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
            ...(closed ? polygonAngles(state, viewport, theme) : []),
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

/** The graph types Perseus Native can draw and move. */
export const SUPPORTED_GRAPH_TYPES: ReadonlySet<InteractiveGraphState["type"]> =
    new Set([
        "point",
        "segment",
        "linear",
        "polygon",
        "ray",
        "linear-system",
        "circle",
        "vector",
        "angle",
        "quadratic",
        "sinusoid",
        "absolute-value",
        "tangent",
        "exponential",
        "logarithm",
        "none",
    ]);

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
        case "ray":
            return rayGraph(state, layout, options);
        case "linear-system":
            return linearSystemGraph(state, layout, options);
        case "circle":
            return circleGraph(state, layout, options);
        case "vector":
            return vectorGraph(state, layout, options);
        case "angle":
            return angleGraph(state, layout, options);
        case "quadratic":
            return quadraticGraph(state, layout, options);
        case "sinusoid":
            return sinusoidGraph(state, layout, options);
        case "absolute-value":
            return absoluteValueGraph(state, layout, options);
        case "tangent":
            return tangentGraph(state, layout, options);
        case "exponential":
            return exponentialGraph(state, layout, options);
        case "logarithm":
            return logarithmGraph(state, layout, options);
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
