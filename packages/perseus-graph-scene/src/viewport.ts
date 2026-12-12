import type {Interval, vec} from "@khanacademy/perseus-graph-logic";

/**
 * The part of the plane a graph shows, and the size it's drawn at.
 *
 * Scene coordinates are pixels with the graph's origin at (0, 0) and y
 * pointing down, as in mafs, which Perseus's own SVG inside a graph already
 * uses. A renderer shifts the drawing by `getViewBox` so the range's corner
 * is at its top left.
 */
export type Viewport = {
    readonly range: readonly [x: Interval, y: Interval];
    /** In pixels. */
    readonly width: number;
    readonly height: number;
};

/** A rectangle in scene pixels: its top-left corner and size. */
export type Rect = {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
};

/** Pixels per graph unit, along x and y. */
export function getScale(viewport: Viewport): vec.Vector2 {
    const [[xMin, xMax], [yMin, yMax]] = viewport.range;
    return [viewport.width / (xMax - xMin), viewport.height / (yMax - yMin)];
}

/** Where a point in graph units is drawn, in scene pixels. */
export function toPixels(viewport: Viewport, point: vec.Vector2): vec.Vector2 {
    const [sx, sy] = getScale(viewport);
    // + 0 turns -0 into 0.
    return [point[0] * sx + 0, -point[1] * sy + 0];
}

/** A distance in graph units, as pixels, without moving it. */
export function lengthToPixels(
    viewport: Viewport,
    size: vec.Vector2,
): vec.Vector2 {
    const [sx, sy] = getScale(viewport);
    return [size[0] * sx, size[1] * sy];
}

/** The point in graph units drawn at scene pixel `pixel`. */
export function toGraph(viewport: Viewport, pixel: vec.Vector2): vec.Vector2 {
    const [sx, sy] = getScale(viewport);
    return [pixel[0] / sx + 0, -pixel[1] / sy + 0];
}

/**
 * The graph's range in scene pixels. A renderer draws this rectangle at
 * (0, 0) to (width, height).
 */
export function getViewBox(viewport: Viewport): Rect {
    const [[xMin], [, yMax]] = viewport.range;
    const [x, y] = toPixels(viewport, [xMin, yMax]);
    return {x, y, width: viewport.width, height: viewport.height};
}

/** Grows a rectangle by `by` pixels on every side. */
export function inflate(rect: Rect, by: number): Rect {
    return {
        x: rect.x - by,
        y: rect.y - by,
        width: rect.width + 2 * by,
        height: rect.height + 2 * by,
    };
}
