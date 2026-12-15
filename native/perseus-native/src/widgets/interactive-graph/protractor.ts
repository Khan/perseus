import {lerp, TARGET_SIZE, vec} from "@khanacademy/perseus-graph-logic";
import {group, pathBuilder, toPixels} from "@khanacademy/perseus-graph-scene";

import {MAX_GRAPH_SIZE} from "./graph-layout";

import type {GraphLayout} from "./graph-layout";
import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

/** The web's protractor image, 390 by 200 pixels. */
export const PROTRACTOR_IMAGE_URL =
    "https://cdn.kastatic.org/images/perseus/protractor.svg";
export const PROTRACTOR_SIZE: vec.Vector2 = [390, 200];

/**
 * The protractor image's own frame as a scene: one pixel a unit, from its
 * top left corner, so what's drawn in it turns and scales with the image.
 */
export const PROTRACTOR_VIEWPORT: Viewport = {
    range: [
        [0, PROTRACTOR_SIZE[0]],
        [-PROTRACTOR_SIZE[1], 0],
    ],
    width: PROTRACTOR_SIZE[0],
    height: PROTRACTOR_SIZE[1],
};

/** How far the handle reaches past the image's sides, in its pixels. */
export const PROTRACTOR_HANDLE_OVERFLOW = 20;

/**
 * How big the protractor is drawn: full size on the web's 400px graph, and
 * smaller with a smaller graph, so it measures the same part of it.
 * Its sizes below are at full size.
 */
export function protractorScale({viewport}: GraphLayout): number {
    return viewport.width / MAX_GRAPH_SIZE;
}

/** From the protractor's center to the image's top left corner. */
export const CENTER_TO_TOP_LEFT: vec.Vector2 = [-195, -190];

/** From the protractor's center to its rotation handle, at rest. */
const CENTER_TO_ROTATION_HANDLE: vec.Vector2 = [-201, -15];
const PROTRACTOR_RADIUS = vec.mag(CENTER_TO_ROTATION_HANDLE);

/** Where the rotation arrow starts, from the image's top left corner. */
const ARROW_ORIGIN: vec.Vector2 = [5, 190];
const ARROW_RADIUS = 175;
const ARROW_DEGREES = 10;

/**
 * The protractor, which learners move and turn to measure angles. It's
 * not part of their answer, so it lives in the graph's own state.
 */
export type ProtractorState = {
    /** Where its center is, in graph units. */
    readonly center: vec.Vector2;
    /** Where its rotation handle is from its center, at full size. */
    readonly handleOffset: vec.Vector2;
};

/** Where the web first puts the protractor: centered, a quarter up. */
export function initialProtractor({range}: GraphLayout): ProtractorState {
    const [[xMin, xMax], [yMin, yMax]] = range;
    return {
        center: [lerp(xMin, xMax, 0.5), lerp(yMin, yMax, 0.25)],
        handleOffset: CENTER_TO_ROTATION_HANDLE,
    };
}

function degrees([x, y]: vec.Vector2): number {
    return (Math.atan2(y, x) * 180) / Math.PI;
}

/** How far the protractor is turned, in degrees clockwise on screen. */
export function protractorAngle({handleOffset}: ProtractorState): number {
    return degrees(handleOffset) - degrees(CENTER_TO_ROTATION_HANDLE);
}

/**
 * Takes a point in the protractor's image, from its top left corner, to
 * scene pixels.
 */
function imageToScene(
    state: ProtractorState,
    layout: GraphLayout,
): (point: vec.Vector2) => vec.Vector2 {
    const centerPx = toPixels(layout.viewport, state.center);
    const radians = (protractorAngle(state) * Math.PI) / 180;
    const scale = protractorScale(layout);
    return (point) =>
        vec.add(
            vec.scale(
                vec.rotate(vec.add(point, CENTER_TO_TOP_LEFT), radians),
                scale,
            ),
            centerPx,
        );
}

/**
 * The rotation handle, as the web draws it: a curved arrow with a head at
 * each end, at the protractor's left end. It's in the image's own frame,
 * PROTRACTOR_VIEWPORT, to be drawn over the image.
 */
export function protractorHandle(color: string): SceneNode {
    const at = (x: number, y: number) => vec.add(ARROW_ORIGIN, [x, y]);
    const radians = (ARROW_DEGREES * Math.PI) / 180;
    const end: vec.Vector2 = [
        ARROW_RADIUS * (1 - Math.cos(radians)),
        -ARROW_RADIUS * Math.sin(radians),
    ];
    const head = (tip: vec.Vector2, turn: number) => {
        const t = (turn * Math.PI) / 180;
        const point = (x: number, y: number) =>
            at(...vec.add(vec.rotate([x, y], t), tip));
        return pathBuilder()
            .moveTo(point(-8, 0))
            .lineTo(point(0, 10))
            .lineTo(point(8, 0))
            .close()
            .build();
    };
    return group("protractor-handle", [
        {
            kind: "path",
            id: "protractor-handle-arc",
            d: pathBuilder()
                .moveTo(at(0, 0))
                .arcTo(ARROW_RADIUS, at(...end), {sweep: true})
                .build(),
            paint: {
                stroke: color,
                strokeWidth: 8,
                lineCap: "square",
                fill: "none",
            },
        },
        {
            kind: "path",
            id: "protractor-handle-start",
            d: head([0, 0], 0),
            paint: {fill: color},
        },
        {
            kind: "path",
            id: "protractor-handle-end",
            d: head(end, 180 + ARROW_DEGREES),
            paint: {fill: color},
        },
    ]);
}

/** Where touches turn the protractor, in the image's own frame. */
export const PROTRACTOR_HANDLE_TARGET: vec.Vector2 = vec.add(
    ARROW_ORIGIN,
    [0, -15],
);

/**
 * What a touch at a scene pixel grabs: the rotation handle, the protractor
 * itself (its half disc, and the strip below its center line), or neither.
 */
export function protractorTarget(
    state: ProtractorState,
    layout: GraphLayout,
    pixel: vec.Vector2,
): "rotate" | "move" | null {
    const centerPx = toPixels(layout.viewport, state.center);
    const handle = imageToScene(state, layout)(PROTRACTOR_HANDLE_TARGET);
    if (vec.dist(pixel, handle) <= TARGET_SIZE / 2) {
        return "rotate";
    }
    // The pixel in the protractor's own frame, turned back level.
    const radians = (-protractorAngle(state) * Math.PI) / 180;
    const [x, y] = vec.scale(
        vec.rotate(vec.sub(pixel, centerPx), radians),
        1 / protractorScale(layout),
    );
    const bottom = PROTRACTOR_SIZE[1] + CENTER_TO_TOP_LEFT[1];
    return Math.hypot(x, y) <= -CENTER_TO_TOP_LEFT[0] && y <= bottom
        ? "move"
        : null;
}

/**
 * The protractor moved to a center in graph units. Unlike points, it isn't
 * kept in the graph or snapped: it can go anywhere on the page, as a real
 * protractor could.
 */
export function moveProtractor(
    state: ProtractorState,
    center: vec.Vector2,
): ProtractorState {
    return {...state, center};
}

/**
 * The protractor turned as its handle is dragged `movement` scene pixels
 * from where it was at `start`.
 */
export function turnProtractor(
    start: ProtractorState,
    layout: GraphLayout,
    movement: vec.Vector2,
): ProtractorState {
    const offset = vec.add(
        start.handleOffset,
        vec.scale(movement, 1 / protractorScale(layout)),
    );
    return {...start, handleOffset: vec.withMag(offset, PROTRACTOR_RADIUS)};
}
