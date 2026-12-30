import {vec} from "mafs";

import {boxContainsPoint} from "./box";
import {clamp} from "./clamp";
import {X, Y} from "./coordinates";

import type {Box} from "./box";

export type Segment = [vec.Vector2, vec.Vector2];

// An ellipse, with its axes as vectors from the center to the end of each
// radius. Vectors rather than a radius and an angle because pixel space scales
// x and y independently: an authored rotation is not the rotation on screen,
// so the converted axis endpoints carry both the scaling and the rotation.
export type Ellipse = {
    center: vec.Vector2;
    xAxis: vec.Vector2;
    yAxis: vec.Vector2;
};

// Determines whether two line segments have exactly one intersection point.
// The segments are treated as "open" - that is, not inclusive of their
// endpoints.
// Algorithm from https://stackoverflow.com/a/24392281/7347484
export const segmentsIntersect = (
    [[a, b], [c, d]]: Segment,
    [[p, q], [r, s]]: Segment,
): boolean => {
    const determinant = (c - a) * (s - q) - (r - p) * (d - b);
    if (determinant === 0) {
        return false;
    } else {
        const lambda = ((s - q) * (r - a) + (p - r) * (s - b)) / determinant;
        const gamma = ((b - d) * (r - a) + (c - a) * (s - b)) / determinant;
        return 0 < lambda && lambda < 1 && 0 < gamma && gamma < 1;
    }
};

// Finds the unique intersection point between two rays. Returns undefined if
// there is not exactly one intersection point. The first point in each of the
// given ray "segments" should be the initial point of the ray. The second point
// can be any arbitrary point on the ray different from the initial point.
export function findIntersectionOfRays(
    [[a, b], [c, d]]: Segment,
    [[p, q], [r, s]]: Segment,
): vec.Vector2 | undefined {
    // See https://stackoverflow.com/a/24392281/7347484 for an explanation of
    // the determinant and lambda values.
    const determinant = (c - a) * (s - q) - (r - p) * (d - b);
    if (determinant === 0) {
        return undefined;
    } else {
        const lambda = ((s - q) * (r - a) + (p - r) * (s - b)) / determinant;
        const gamma = ((b - d) * (r - a) + (c - a) * (s - b)) / determinant;
        if (lambda <= 0 || gamma >= 1) {
            return undefined;
        }
        const initialPoint: vec.Vector2 = [a, b];
        const direction = vec.sub([c, d], initialPoint);
        return vec.add(initialPoint, vec.scale(direction, lambda));
    }
}

// The shortest distance from a point to a line segment. Unlike the distance to
// an infinite line, this measures to the nearer endpoint when the point lies
// beyond either end of the segment.
export function pointToSegmentDistance(
    point: vec.Vector2,
    [a, b]: Segment,
): number {
    const aToB = vec.sub(b, a);
    const aToPoint = vec.sub(point, a);
    const lengthSquared = vec.squareDist(a, b);

    // A zero-length segment is just a point, so measure to it directly.
    if (lengthSquared === 0) {
        return vec.mag(aToPoint);
    }

    // How far along the segment the nearest point lies, as a fraction of its
    // length: 0 is `a`, 1 is `b`. Projecting `aToPoint` onto `aToB` gives the
    // position; dividing by the squared length scales it into that fraction.
    // Clamping keeps a point beyond either end measuring to that end rather
    // than to the infinite line through the segment.
    const nearestSegmentFraction = clamp(
        vec.dot(aToPoint, aToB) / lengthSquared,
        0,
        1,
    );
    const nearestSegmentPoint = vec.add(
        a,
        vec.scale(aToB, nearestSegmentFraction),
    );

    return vec.dist(point, nearestSegmentPoint);
}

// The shortest distance from a line segment to a box; zero when they touch.
//
// A segment is not axis-aligned, so its bounding box is a poor stand-in: for a
// 45-degree segment the box reaches far past the segment itself, and something
// comfortably clear of it would read as overlapping. This measures the segment.
export function segmentToBoxDistance(segment: Segment, box: Box): number {
    const [a, b] = segment;

    if (boxContainsPoint(box, a) || boxContainsPoint(box, b)) {
        return 0;
    }

    const [[xMin, xMax], [yMin, yMax]] = box;
    const corners: vec.Vector2[] = [
        [xMin, yMin],
        [xMax, yMin],
        [xMax, yMax],
        [xMin, yMax],
    ];
    const edges = corners.map(
        (corner, i): Segment => [corner, corners[(i + 1) % corners.length]],
    );

    for (const edge of edges) {
        if (segmentsIntersect(segment, edge)) {
            return 0;
        }
    }

    const distanceToEdge = (edge: Segment) =>
        Math.min(
            pointToSegmentDistance(edge[0], segment),
            pointToSegmentDistance(edge[1], segment),
            pointToSegmentDistance(a, edge),
            pointToSegmentDistance(b, edge),
        );

    return Math.min(...edges.map(distanceToEdge));
}

// The points sampled when measuring a box against a curved or many-sided
// shape: its four corners and its center. The corners find the deepest
// incursion; the center catches a box small enough to sit wholly inside.
function boxPoints(box: Box): vec.Vector2[] {
    const [[xMin, xMax], [yMin, yMax]] = box;
    return [
        [xMin, yMin],
        [xMax, yMin],
        [xMax, yMax],
        [xMin, yMax],
        [(xMin + xMax) / 2, (yMin + yMax) / 2],
    ];
}

// How far a point lies from an ellipse's center, as a multiple of the radius
// in that direction: below 1 is inside, 1 is on the outline, above 1 outside.
function normalizedPointToCenterDistance(
    point: vec.Vector2,
    {center, xAxis, yAxis}: Ellipse,
): number {
    const xLength = vec.mag(xAxis);
    const yLength = vec.mag(yAxis);

    // Components of the offset along each axis, found by projecting onto the
    // axis directions. The axes are at right angles, so the projections are
    // independent.
    const offset = vec.sub(point, center);
    // NOTE: This function isn't called unless both axes have length. Therefore,
    // there is no chance of a divide-by-zero error happening in the following
    // lines.
    const alongX = vec.dot(offset, xAxis) / xLength;
    const alongY = vec.dot(offset, yAxis) / yLength;

    return Math.hypot(alongX / xLength, alongY / yLength);
}

// The distance from a point to an ellipse's outline: negative inside, zero on
// it, positive outside.
//
// Approximate: exact along the shorter axis, under-reported along the longer
// one. The exact distance to an ellipse can only be found by iterating, and
// under-reporting is the safe direction when the result is used as a
// clearance.
export function pointToEllipseDistance(
    point: vec.Vector2,
    ellipse: Ellipse,
): number {
    const shortestRadius = Math.min(
        vec.mag(ellipse.xAxis),
        vec.mag(ellipse.yAxis),
    );

    // An ellipse with no width or no height encloses nothing, so every point
    // is already on its outline.
    if (shortestRadius === 0) {
        return 0;
    }

    return (
        (normalizedPointToCenterDistance(point, ellipse) - 1) * shortestRadius
    );
}

// The distance from a box to an ellipse's outline, taking whichever sampled
// point lies nearest it. Signed as `pointToEllipseDistance` is, so a box
// wholly inside reports a negative distance.
export function boxToEllipseDistance(box: Box, ellipse: Ellipse): number {
    const distances = boxPoints(box).map((point) =>
        pointToEllipseDistance(point, ellipse),
    );

    // `boxPoints` always samples five points, so there is a first distance to
    // start from, meaning no initial value is required for the "reduce".
    return distances.reduce((closest, distance) =>
        Math.abs(distance) < Math.abs(closest) ? distance : closest,
    );
}

// Whether a polygon encloses a point.
export function polygonContainsPoint(
    polygon: ReadonlyArray<vec.Vector2>,
    point: vec.Vector2,
): boolean {
    // Neither Perseus nor mafs sets `fill-rule` on a polygon, so SVG paints
    // it using nonzero winding. Matching that keeps this in agreement with
    // what is drawn: where an outline crosses itself, the middle of a bowtie
    // is painted, and so counts as inside here.
    let windingNumber = 0;

    // Walk the outline edge by edge, looking rightward from the point and
    // tallying the edges in the way: +1 for each running upward across that
    // sightline, -1 for each running downward. Every edge crossed on the way
    // out is matched by one crossing back only when the point is outside, so a
    // nonzero tally means it is enclosed.
    for (let i = 0; i < polygon.length; i++) {
        const a = polygon[i];
        const b = polygon[(i + 1) % polygon.length];

        // Inclusive at the lower end and exclusive at the upper, so a
        // vertex level with the point is counted by one of its two edges
        // rather than by both or by neither.
        const crossesUpward = a[Y] <= point[Y] && b[Y] > point[Y];
        const crossesDownward = a[Y] > point[Y] && b[Y] <= point[Y];

        // A horizontal edge fails both tests and drops out here.
        if (!crossesUpward && !crossesDownward) {
            continue;
        }

        // Where this edge crosses the sightline.
        const sightlineX =
            a[X] + ((point[Y] - a[Y]) / (b[Y] - a[Y])) * (b[X] - a[X]);

        // Only a crossing to the right is in the way of the sightline.
        if (point[X] < sightlineX) {
            windingNumber += crossesUpward ? 1 : -1;
        }
    }

    return windingNumber !== 0;
}

// The shortest distance from a point to a polygon's outline, whether the point
// is inside it or outside.
export function pointToPolygonDistance(
    point: vec.Vector2,
    polygon: ReadonlyArray<vec.Vector2>,
): number {
    return Math.min(
        ...polygon.map((vertex, i) =>
            pointToSegmentDistance(point, [
                vertex,
                polygon[(i + 1) % polygon.length],
            ]),
        ),
    );
}

// How far a box reaches inside a polygon: the distance from the deepest
// sampled point to the nearest edge, or zero when none of them is inside.
export function boxToPolygonDepth(
    box: Box,
    polygon: ReadonlyArray<vec.Vector2>,
): number {
    return boxPoints(box).reduce((deepest, point) => {
        if (!polygonContainsPoint(polygon, point)) {
            return deepest;
        }
        return Math.max(deepest, pointToPolygonDistance(point, polygon));
    }, 0);
}
