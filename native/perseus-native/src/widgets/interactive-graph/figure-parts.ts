import {
    buildPointAriaLabel,
    englishGraphStrings,
    srFormatNumber,
    TARGET_SIZE,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {group, pathBuilder, toPixels} from "@khanacademy/perseus-graph-scene";

import {KNOCKOUT_COLOR} from "../../ui/theme";

import type {InteractiveGraphAction} from "@khanacademy/perseus-graph-logic";
import type {
    GraphTheme,
    SceneNode,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

export const i18n = {strings: englishGraphStrings, locale: "en"};

/** The web's movable point: a dot in a white ring in a faint halo. */
const CENTER_RADIUS = 6;
const RING_RADIUS = 8;
const HALO_RADIUS = 11;
/** How much bigger a point gets while it's held, as on hover. */
const ACTIVE_GROWTH = 2;
/** The web's movable line widths, at rest and while held. */
export const LINE_WIDTH = 2;
export const ACTIVE_LINE_WIDTH = 4;
/**
 * Around a figure, to separate it from what's behind: white, or the dark
 * background in dark mode.
 */
export const KNOCKOUT = KNOCKOUT_COLOR;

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
    /**
     * Where the arrow keys move `origin` on the web, when that isn't a snap
     * step: a circle's radius point skips the center, and an angle's side
     * turns by a set number of degrees.
     */
    readonly keyboardMoves?: KeyboardMoves;
};

/** Where each arrow key moves a point. */
export type KeyboardMoves = {
    readonly up: vec.Vector2;
    readonly down: vec.Vector2;
    readonly left: vec.Vector2;
    readonly right: vec.Vector2;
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

export function movablePoint(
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

export function pointHandle(
    viewport: Viewport,
    id: string,
    at: vec.Vector2,
    label: string,
    moveTo: (destination: vec.Vector2) => InteractiveGraphAction,
    remove?: InteractiveGraphAction,
    keyboardMoves?: KeyboardMoves,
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
        keyboardMoves,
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

export function pointLabel(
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

/**
 * A stadium (a rectangle with round ends) of `size` centered on `center`,
 * turned `rotation` degrees clockwise on screen: the web's circle and
 * vector drag handles.
 */
export function stadiumPath(
    center: vec.Vector2,
    [width, height]: vec.Vector2,
    rotation = 0,
): string {
    const radians = (rotation * Math.PI) / 180;
    const place = (x: number, y: number): vec.Vector2 =>
        vec.add(vec.rotate([x, y], radians), center);
    const r = height / 2;
    const straight = Math.max(width / 2 - r, 0);
    return pathBuilder()
        .moveTo(place(-straight, -r))
        .lineTo(place(straight, -r))
        .arcTo(r, place(straight, r), {sweep: true})
        .lineTo(place(-straight, r))
        .arcTo(r, place(-straight, -r), {sweep: true})
        .close()
        .build();
}

/**
 * The web's pill drag handle, turned `rotation` degrees clockwise: small
 * at rest, and bigger with grip dots while it's held.
 */
export function pillHandle(
    id: string,
    active: boolean,
    center: vec.Vector2,
    rotation: number,
    color: string,
): SceneNode {
    const size: vec.Vector2 = active ? [22, 12] : [16, 6];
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
        ...(active
            ? [-3, 0, 3].flatMap((x) =>
                  [-2, 2].map(
                      (y): SceneNode => ({
                          kind: "circle",
                          id: `${id}-dot-${x}-${y}`,
                          center: vec.add(vec.rotate([x, y], radians), center),
                          radius: 1,
                          paint: {fill: KNOCKOUT},
                      }),
                  ),
              )
            : []),
    ]);
}
