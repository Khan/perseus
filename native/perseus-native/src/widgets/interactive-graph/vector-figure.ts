import {
    actions,
    describeVectorGraph,
    getVectorTipKeyboardConstraint,
    TARGET_SIZE,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {group, pathBuilder, toPixels} from "@khanacademy/perseus-graph-scene";

import {
    i18n,
    LINE_WIDTH,
    KNOCKOUT,
    pointHandle,
    stadiumPath,
    distanceToSegment,
} from "./figure-parts";

import type {Handle, GraphFigures, FigureOptions} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {VectorGraphState} from "@khanacademy/perseus-graph-logic";
import type {SceneNode} from "@khanacademy/perseus-graph-scene";

/**
 * The web's vector tip: a chevron in a white ring and a faint halo, its tip
 * at `tip`, pointing `angle` degrees clockwise on screen. Its arms grow
 * while it's held, as on hover.
 */
const ARROW_SCALE = 1.5;
function arrowheadControl(
    id: string,
    tip: vec.Vector2,
    angle: number,
    color: string,
    active: boolean,
): SceneNode {
    const radians = (angle * Math.PI) / 180;
    const place = (x: number, y: number, scale = ARROW_SCALE): vec.Vector2 =>
        vec.add(vec.rotate([x * scale, y * scale], radians), tip);
    const armScale = ARROW_SCALE * (active ? 1.2 : 1);
    const chevron = pathBuilder()
        .moveTo(place(-5, 5, armScale))
        .lineTo(place(0, 0, armScale))
        .lineTo(place(-5, -5, armScale))
        .build();
    // The web's halo: a rounded triangle around the chevron.
    const halo = pathBuilder()
        .moveTo(place(2.8, 2.8))
        .lineTo(place(-2.2, 7.8))
        .arcTo(4 * ARROW_SCALE, place(-9, 5), {sweep: true})
        .lineTo(place(-9, -5))
        .arcTo(4 * ARROW_SCALE, place(-2.2, -7.8), {sweep: true})
        .lineTo(place(2.8, -2.8))
        .arcTo(4 * ARROW_SCALE, place(2.8, 2.8), {sweep: true})
        .build();
    const stroke = {
        fill: "none",
        lineCap: "round" as const,
        lineJoin: "round" as const,
    };
    return group(id, [
        {
            kind: "path",
            id: `${id}-halo`,
            d: halo,
            paint: {fill: color, fillOpacity: active ? 0 : 0.2},
        },
        {
            kind: "path",
            id: `${id}-ring`,
            d: chevron,
            paint: {...stroke, stroke: KNOCKOUT, strokeWidth: 8},
        },
        {
            kind: "path",
            id: `${id}-center`,
            d: chevron,
            paint: {...stroke, stroke: color, strokeWidth: 4},
        },
    ]);
}

/** The web's pill handle, shown on a vector while it's held. */
function pillHandle(
    id: string,
    center: vec.Vector2,
    rotation: number,
    color: string,
): SceneNode {
    const size: vec.Vector2 = [22, 12];
    const radians = (rotation * Math.PI) / 180;
    return group(id, [
        {
            kind: "path",
            id: `${id}-halo`,
            d: stadiumPath(center, vec.add(size, [10, 10]), rotation),
            paint: {fill: color, opacity: 0.25},
        },
        {
            kind: "path",
            id: `${id}-ring`,
            d: stadiumPath(center, vec.add(size, [4, 4]), rotation),
            paint: {fill: KNOCKOUT},
        },
        {
            kind: "path",
            id: `${id}-pill`,
            d: stadiumPath(center, size, rotation),
            paint: {fill: color},
        },
        ...[-3, 0, 3].flatMap((x) =>
            [-2, 2].map(
                (y): SceneNode => ({
                    kind: "circle",
                    id: `${id}-dot-${x}-${y}`,
                    center: vec.add(vec.rotate([x, y], radians), center),
                    radius: 1,
                    paint: {fill: KNOCKOUT},
                }),
            ),
        ),
    ]);
}

/** How far the web pulls a vector's line back from its tip. */
const VECTOR_LINE_PULLBACK = 4;

export function vectorGraph(
    state: VectorGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport, snapStep} = layout;
    const [tail, tip] = state.coords;
    const tailPx = toPixels(viewport, tail);
    const tipPx = toPixels(viewport, tip);
    const direction = vec.sub(tipPx, tailPx);
    const length = vec.mag(direction);
    const angle = (Math.atan2(direction[1], direction[0]) * 180) / Math.PI;
    const lineEnd =
        length > 0
            ? vec.sub(
                  tipPx,
                  vec.scale(direction, VECTOR_LINE_PULLBACK / length),
              )
            : tipPx;
    const {srVectorHeadPoint, srVectorGrabHandle} = describeVectorGraph(
        state,
        i18n,
    );

    const handles: ReadonlyArray<Handle> = [
        {
            id: "vector",
            kind: "figure",
            label: srVectorGrabHandle,
            origin: tail,
            center: vec.midpoint(tailPx, tipPx),
            distance: (pixel) => {
                const d = distanceToSegment(pixel, tailPx, tipPx);
                return d <= TARGET_SIZE / 2 ? d : null;
            },
            moveTo: (to) => actions.vector.moveVector(to),
        },
        pointHandle(
            viewport,
            "vector-tip",
            tip,
            srVectorHeadPoint,
            (to) => actions.vector.moveTip(to),
            undefined,
            getVectorTipKeyboardConstraint(tail, tip, snapStep),
        ),
    ];
    return {
        scene: group("figures", [
            {
                kind: "line",
                id: "vector-line",
                from: tailPx,
                to: lineEnd,
                paint: {
                    stroke: theme.interactive,
                    strokeWidth: LINE_WIDTH,
                    lineCap: "round",
                },
            },
            activeHandle === "vector" &&
                pillHandle(
                    "vector-handle",
                    vec.midpoint(tailPx, tipPx),
                    angle,
                    theme.interactive,
                ),
            arrowheadControl(
                "vector-tip",
                tipPx,
                angle,
                theme.interactive,
                activeHandle === "vector-tip",
            ),
        ]),
        handles,
    };
}

/** The web's angle arc radius, in graph units. */
