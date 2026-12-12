import {vec} from "@khanacademy/perseus-graph-logic";

import {clipLine} from "../clip";
import {pathBuilder} from "../path";
import {lengthToPixels, getViewBox, inflate, toPixels} from "../viewport";

import type {
    CircleNode,
    EllipseNode,
    LineNode,
    Paint,
    PathNode,
    PolyNode,
    TextAnchor,
    TextBaseline,
    TextNode,
} from "../scene";
import type {Viewport} from "../viewport";

/** mafs's `Point` radius, in pixels. */
export const POINT_RADIUS = 6;

/** A dot at a point, as mafs's `Point`. */
export function point(
    viewport: Viewport,
    id: string,
    at: vec.Vector2,
    {
        color,
        radius = POINT_RADIUS,
        opacity,
    }: {
        color: string;
        radius?: number;
        opacity?: number;
    },
): CircleNode {
    return {
        kind: "circle",
        id,
        center: toPixels(viewport, at),
        radius,
        paint: {fill: color, opacity},
    };
}

/**
 * A segment, ray or whole line through two points, clipped to the graph
 * (and a little past it, so caps at the edge aren't cut). Null when it's
 * all outside.
 */
export function line(
    viewport: Viewport,
    id: string,
    a: vec.Vector2,
    b: vec.Vector2,
    kind: "segment" | "ray" | "line",
    paint: Paint,
): LineNode | null {
    const extend =
        kind === "segment" ? "none" : kind === "ray" ? "end" : "both";
    const clipped = clipLine(
        toPixels(viewport, a),
        toPixels(viewport, b),
        inflate(getViewBox(viewport), 10),
        extend,
    );
    if (clipped == null) {
        return null;
    }
    return {kind: "line", id, from: clipped[0], to: clipped[1], paint};
}

export function polygon(
    viewport: Viewport,
    id: string,
    points: ReadonlyArray<vec.Vector2>,
    paint: Paint,
): PolyNode {
    return {
        kind: "polygon",
        id,
        points: points.map((p) => toPixels(viewport, p)),
        paint,
    };
}

export function polyline(
    viewport: Viewport,
    id: string,
    points: ReadonlyArray<vec.Vector2>,
    paint: Paint,
): PolyNode {
    return {
        kind: "polyline",
        id,
        points: points.map((p) => toPixels(viewport, p)),
        paint,
    };
}

/**
 * An ellipse with radii in graph units, as mafs's `Ellipse` and `Circle`.
 * `angle` is in radians, counterclockwise in the graph.
 */
export function ellipse(
    viewport: Viewport,
    id: string,
    center: vec.Vector2,
    radii: vec.Vector2,
    paint: Paint,
    angle = 0,
): EllipseNode {
    return {
        kind: "ellipse",
        id,
        center: toPixels(viewport, center),
        radii: lengthToPixels(viewport, radii),
        rotation: (-angle * 180) / Math.PI,
        paint,
    };
}

/**
 * Perseus's arrowhead: a curved chevron with its tip at `tip`, pointing
 * `angle` degrees clockwise on screen from the positive x direction. The
 * path is Perseus's arrowhead.tsx path, turned and moved here.
 */
export function arrowhead(
    viewport: Viewport,
    id: string,
    tip: vec.Vector2,
    angle: number,
    {color, strokeWidth = 2}: {color: string; strokeWidth?: number},
): PathNode {
    const at = toPixels(viewport, tip);
    const radians = (angle * Math.PI) / 180;
    const place = (x: number, y: number): vec.Vector2 =>
        vec.add(vec.rotate([(x - 1.5 / 1.4) * 1.4, y * 1.4], radians), at);
    const d = pathBuilder()
        .moveTo(place(-3, 4))
        .curveTo(place(-2.75, 2.5), place(0, 0.25), place(0.75, 0))
        .curveTo(place(0, -0.25), place(-2.75, -2.5), place(-3, -4))
        .build();
    return {
        kind: "path",
        id,
        d,
        paint: {
            stroke: color,
            strokeWidth,
            fill: "none",
            lineCap: "round",
            lineJoin: "round",
        },
    };
}

/** Text at a point, as mafs's `Text`, nudged `offset` pixels. */
export function text(
    viewport: Viewport,
    id: string,
    at: vec.Vector2,
    content: string,
    {
        color,
        fontSize = 14,
        anchor = "middle",
        baseline = "middle",
        offset = [0, 0],
        fontWeight,
    }: {
        color: string;
        fontSize?: number;
        anchor?: TextAnchor;
        baseline?: TextBaseline;
        offset?: vec.Vector2;
        fontWeight?: "normal" | "bold";
    },
): TextNode {
    return {
        kind: "text",
        id,
        position: vec.add(toPixels(viewport, at), offset),
        text: content,
        fontSize,
        fontWeight,
        anchor,
        baseline,
        color,
    };
}
