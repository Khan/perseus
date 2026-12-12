import {segmentsIntersect} from "../math/geometry";
import {vec} from "../vec";

import {getIntersectionOfRayWithBox as getRangeIntersectionVertex} from "./utils";

import type {Interval} from "../vec";
import type {CollinearTuple} from "@khanacademy/perseus-core";

/**
 * Determines if an angle is an inside (false) or outside (true) angle.
 * They way, we know to flip the `largeArc` and `sweepArc` flags.
 * Uses the priciple that a ray from a point inside a polygon will intersect
 * with an odd number of lines, while a ray from a point outside the polygon
 * will intersect with an even number of lines.
 * https://stackoverflow.com/questions/217578/how-can-i-determine-whether-a-2d-point-is-within-a-polygon
 */
export const shouldDrawArcOutside = (
    midpoint: vec.Vector2,
    vertex: vec.Vector2,
    range: [Interval, Interval],
    polygonLines: readonly CollinearTuple[],
) => {
    // Create a ray from the midpoint (inside angle) to the edge of the range
    const rangeIntersectionPoint = getRangeIntersectionVertex(
        midpoint,
        vertex,
        range,
    );

    let lineIntersectionCount = 0;

    polygonLines.forEach(
        (line) =>
            segmentsIntersect([vertex, rangeIntersectionPoint], line) &&
            lineIntersectionCount++,
    );

    // If the number of intersections is even, the angle is inside the polygon
    return !isEven(lineIntersectionCount);
};

const isEven = (n: number) => n % 2 === 0;

/**
 * Determines if an angle is an convex (false) or concave (true) angle.
 * Uses the cross product to determine if the angle is outside the polygon.
 * If the cross product is positive for a clockwise angle, the angle is concave.
 * NOTE: This always has to take in clockwise endpoints. It cannot determine
 * if the endpoints are clockwise itself - this has to be checked by the
 * caller. This is because of edge cases involving concave polygons.
 */
export function isConcavePolygonVertex(
    centerPoint: vec.Vector2,
    clockwiseEndpoints: [vec.Vector2, vec.Vector2],
) {
    // Use cross product to determine if the angle is outside the polygon.
    // If the vertex is concave, the cross product will be positive with
    // the assumed clockwise points.
    const v1 = vec.sub(clockwiseEndpoints[1], centerPoint);
    const v2 = vec.sub(clockwiseEndpoints[0], centerPoint);
    const crossProduct = v1[0] * v2[1] - v1[1] * v2[0];
    return crossProduct > 0;
}
