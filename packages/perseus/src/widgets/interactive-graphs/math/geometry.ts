import {vec} from "mafs";

import {boxContainsPoint} from "./box";
import {clamp} from "./clamp";
import {X, Y} from "./coordinates";

import type {Box} from "./box";
import type {Ellipse} from "../locked-figures/auto-label-placement-types";

export type Segment = [vec.Vector2, vec.Vector2];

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

// How far a point lies from an ellipse's center, measured in radii along the
// direction it sits in: below 1 inside, 1 on the outline, above 1 outside.
// Zero when the ellipse has no area.
//
// Dividing by the axis lengths maps the ellipse onto the unit circle, so one
// distance from its center answers for every direction at once.
function normalizedPointToCenterDistance(
    point: vec.Vector2,
    {centerPx, xAxisPx, yAxisPx}: Ellipse,
): number {
    const xLength = vec.mag(xAxisPx);
    const yLength = vec.mag(yAxisPx);

    // An ellipse with no width or no height encloses nothing.
    if (xLength === 0 || yLength === 0) {
        return 0;
    }

    // Components of the offset along each axis, found by projecting onto the
    // axis directions. The axes are at right angles, so the projections are
    // independent.
    const offset = vec.sub(point, centerPx);
    const alongX = vec.dot(offset, xAxisPx) / xLength;
    const alongY = vec.dot(offset, yAxisPx) / yLength;

    return Math.hypot(alongX / xLength, alongY / yLength);
}

// The signed distance from a point to an ellipse outline: negative inside,
// positive outside, zero on the outline and for an ellipse with no area.
//
// Scaled by the shorter radius, which under-reports the gap near the longer
// axis. That errs toward holding a label further away than it strictly needs
// to be, rather than letting it sit on the stroke.
export function pointToEllipseDistance(
    point: vec.Vector2,
    ellipse: Ellipse,
): number {
    const shortestRadius = Math.min(
        vec.mag(ellipse.xAxisPx),
        vec.mag(ellipse.yAxisPx),
    );
    if (shortestRadius === 0) {
        return 0;
    }

    return (
        (normalizedPointToCenterDistance(point, ellipse) - 1) * shortestRadius
    );
}

// The positions a box is measured at: its four corners and its center. Enough
// to tell which side of a curve the box is on, and to notice when the curve
// cuts through it rather than passing it by.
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

// The signed distance from a box to an ellipse outline: negative when the
// whole box lies inside the ellipse, positive when it lies outside, near zero
// when the outline crosses it.
//
// Takes whichever measured position is closest to the outline. A box the
// outline passes through has positions on both sides, so the closest of them
// is the one the outline runs nearest to.
export function boxToEllipseDistance(box: Box, ellipse: Ellipse): number {
    return boxPoints(box)
        .map((point) => pointToEllipseDistance(point, ellipse))
        .reduce((closest, distance) =>
            Math.abs(distance) < Math.abs(closest) ? distance : closest,
        );
}

export function polygonContainsPoint(
    polygon: ReadonlyArray<vec.Vector2>,
    point: vec.Vector2,
): boolean {
    // Look rightward from the point and tally the edges in the way: +1 for
    // each running upward across that sightline, -1 for each running downward.
    // Every edge crossed on the way out is matched by one crossing back only
    // when the point is outside, so a nonzero tally means it is enclosed.
    //
    // Where a polygon's outline crosses itself there is more than one
    // defensible answer, so this follows the one SVG uses to decide what to
    // paint: the middle of a bowtie counts as inside.
    let windingNumber = 0;

    for (let i = 0; i < polygon.length; i++) {
        const a = polygon[i];
        const b = polygon[(i + 1) % polygon.length];

        // Does this edge span the point's height, and in which direction? An
        // edge owns its lower end but not its upper one, so two edges meeting
        // at a vertex level with the point contribute once between them rather
        // than twice or not at all. A horizontal edge spans no height, so both
        // tests fail and it drops out on its own.
        const crossesUpward = a[Y] <= point[Y] && b[Y] > point[Y];
        const crossesDownward = a[Y] > point[Y] && b[Y] <= point[Y];
        if (!crossesUpward && !crossesDownward) {
            continue;
        }

        // The x-coordinate where this edge is level with the point,
        // interpolated between its two ends. The tests above put one end
        // above and one below, so the denominator here is nonzero.
        const crossingX =
            a[X] + ((point[Y] - a[Y]) / (b[Y] - a[Y])) * (b[X] - a[X]);

        // Count the edge only if it reaches that height to the right of the
        // point. The tally looks in one direction, so an edge crossing away
        // to the left is not in the way of anything.
        if (point[X] < crossingX) {
            windingNumber += crossesUpward ? 1 : -1;
        }
    }

    return windingNumber !== 0;
}

// The shortest distance from a point to a polygon's outline, ignoring which
// side of it the point is on.
export function pointToPolygonDistance(
    polygon: ReadonlyArray<vec.Vector2>,
    point: vec.Vector2,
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

// How far inside a polygon a box reaches, as the depth of whichever of its
// corners or center is furthest in. Zero when none of them is inside.
//
// Depth rather than a yes/no answer, so a scorer has a gradient to follow:
// the further in a box sits, the worse it scores, and moving toward an edge
// improves it.
export function boxToPolygonDepth(
    polygon: ReadonlyArray<vec.Vector2>,
    box: Box,
): number {
    return boxPoints(box).reduce((deepest, point) => {
        if (!polygonContainsPoint(polygon, point)) {
            return deepest;
        }
        return Math.max(deepest, pointToPolygonDistance(polygon, point));
    }, 0);
}
