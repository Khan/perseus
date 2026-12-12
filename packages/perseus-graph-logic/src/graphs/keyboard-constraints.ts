import {angles} from "@khanacademy/kmath";

import {isInBound} from "../math/box";
import {X, Y} from "../math/coordinates";
import {findIntersectionOfRays} from "../math/geometry";
import {
    calculateAngleSnap,
    calculateSideSnap,
} from "../reducer/interactive-graph-reducer";
import {boundToEdgeAndSnapToGrid, bound} from "../utils";
import {vec} from "../vec";

import {
    getAsymptoteGraphKeyboardConstraint,
    getAsymptoteHandleCoord,
} from "./utils";

import type {Segment} from "../math/geometry";
import type {Interval} from "../vec";
import type {
    QuadraticCoords,
    NamedSineCoefficient,
    NamedTangentCoefficient,
} from "@khanacademy/kmath";
import type {Coord} from "@khanacademy/perseus-core";

const {calculateAngleInDegrees, polar} = angles;

/**
 * Keyboard constraint for absolute value control points.
 * Skips any horizontal position where both points would share the same x.
 */
export const getAbsoluteValueKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    snapStep: vec.Vector2,
    pointIndex: number,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    const coordToBeMoved = coords[pointIndex];
    const otherPoint = coords[1 - pointIndex];

    const moveWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        let movedCoord = moveFunc(coordToBeMoved);
        if (movedCoord[X] === otherPoint[X]) {
            movedCoord = moveFunc(movedCoord);
        }
        return movedCoord;
    };

    return {
        up: vec.add(coordToBeMoved, [0, snapStep[Y]]),
        down: vec.sub(coordToBeMoved, [0, snapStep[Y]]),
        left: moveWithConstraint((coord) => vec.sub(coord, [snapStep[X], 0])),
        right: moveWithConstraint((coord) => vec.add(coord, [snapStep[X], 0])),
    };
};

const positiveX: vec.Vector2 = [1, 0];
const negativeX: vec.Vector2 = [-1, 0];
const positiveY: vec.Vector2 = [0, 1];
const negativeY: vec.Vector2 = [0, -1];
export function getAngleSideConstraint(
    sidePoint: [number, number],
    vertex: [number, number],
    snapDegrees: number,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} {
    const currentAngle = calculateAngleInDegrees(vec.sub(sidePoint, vertex));

    // Find the rays that start at the current point and point up, down, left
    // and right.
    const leftRay: Segment = [sidePoint, vec.add(sidePoint, negativeX)];
    const rightRay: Segment = [sidePoint, vec.add(sidePoint, positiveX)];
    const upRay: Segment = [sidePoint, vec.add(sidePoint, positiveY)];
    const downRay: Segment = [sidePoint, vec.add(sidePoint, negativeY)];

    // find the angles that lie one snap step clockwise and counter-clockwise
    // from the current angle. These are the angles to which the side can be
    // moved.
    const oneStepCounterClockwise = currentAngle + snapDegrees;
    const oneStepClockwise = currentAngle - snapDegrees;

    // find the rays that start from the vertex and point in the direction of
    // the angles we just computed.
    const counterClockwiseRay: Segment = [
        vertex,
        vec.add(vertex, polar(1, oneStepCounterClockwise)),
    ];
    const clockwiseRay: Segment = [
        vertex,
        vec.add(vertex, polar(1, oneStepClockwise)),
    ];

    // find the intersections of those rays with the horizontal and vertical
    // rays extending from the sidePoint. These intersections are the points to
    // which sidePoint can move that will result in a rotation of `snapDegrees`.
    const left =
        findIntersectionOfRays(leftRay, counterClockwiseRay) ??
        findIntersectionOfRays(leftRay, clockwiseRay);
    const right =
        findIntersectionOfRays(rightRay, counterClockwiseRay) ??
        findIntersectionOfRays(rightRay, clockwiseRay);
    const up =
        findIntersectionOfRays(upRay, counterClockwiseRay) ??
        findIntersectionOfRays(upRay, clockwiseRay);
    const down =
        findIntersectionOfRays(downRay, counterClockwiseRay) ??
        findIntersectionOfRays(downRay, clockwiseRay);

    return {
        up: up ?? sidePoint,
        down: down ?? sidePoint,
        left: left ?? sidePoint,
        right: right ?? sidePoint,
    };
}

export const getCircleKeyboardConstraint = (
    center: vec.Vector2,
    radiusPoint: vec.Vector2,
    snapStep: vec.Vector2,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    // Create a helper function that moves the point and then checks
    // if it overlaps with the center point after the move.
    const movePointWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        // Move the point
        let movedCoord = moveFunc(radiusPoint);
        // If the moved point overlaps with the center point,
        // move the point again.
        if (vec.dist(movedCoord, center) === 0) {
            movedCoord = moveFunc(movedCoord);
        }
        return movedCoord;
    };

    // Check if the new point overlaps the center point.
    // If it does, we need to snap the point to the left
    //  or right an additional snapStep to avoid the overlap.
    return {
        up: movePointWithConstraint((coord) =>
            vec.add(coord, [0, snapStep[1]]),
        ),
        down: movePointWithConstraint((coord) =>
            vec.sub(coord, [0, snapStep[1]]),
        ),
        left: movePointWithConstraint((coord) =>
            vec.sub(coord, [snapStep[0], 0]),
        ),
        right: movePointWithConstraint((coord) =>
            vec.add(coord, [snapStep[0], 0]),
        ),
    };
};

export const getExponentialKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    asymptote: number,
    snapStep: vec.Vector2,
    pointIndex: number,
    range: [Interval, Interval],
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    const otherPoint = coords[1 - pointIndex];
    const handleCoord = getAsymptoteHandleCoord("horizontal", range, asymptote);

    return getAsymptoteGraphKeyboardConstraint(
        coords,
        snapStep,
        pointIndex,
        (coord) => {
            // The reducer clamps the destination via boundToEdgeAndSnapToGrid
            // before applying its own collision checks. We must predict
            // the clamped position to avoid accepting coords that the
            // reducer will silently reject.
            const clamped = boundToEdgeAndSnapToGrid(coord, {snapStep, range});
            const clampedX = clamped[X];
            const clampedY = clamped[Y];

            // Both points must have different x-values
            if (coord[X] === otherPoint[X] || clampedX === otherPoint[X]) {
                return false;
            }
            // Point cannot overlap the asymptote's drag handle
            if (clampedX === handleCoord[X] && clampedY === handleCoord[Y]) {
                return false;
            }
            return true;
        },
    );
};

export const getLogarithmKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    asymptote: number,
    snapStep: vec.Vector2,
    pointIndex: number,
    range: [Interval, Interval],
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    const otherPoint = coords[1 - pointIndex];
    const handleCoord = getAsymptoteHandleCoord("vertical", range, asymptote);

    return getAsymptoteGraphKeyboardConstraint(
        coords,
        snapStep,
        pointIndex,
        (coord) => {
            // The reducer clamps the destination via boundToEdgeAndSnapToGrid
            // before applying its own collision checks. We must predict
            // the clamped position to avoid accepting coords that the
            // reducer will silently reject.
            const clamped = boundToEdgeAndSnapToGrid(coord, {snapStep, range});
            const clampedX = clamped[X];
            const clampedY = clamped[Y];

            // Both points must have different x-values
            // (same x makes the coefficient computation degenerate)
            if (coord[X] === otherPoint[X] || clampedX === otherPoint[X]) {
                return false;
            }
            // Both points must have different y-values
            if (coord[Y] === otherPoint[Y] || clampedY === otherPoint[Y]) {
                return false;
            }
            // Point cannot overlap the asymptote's drag handle
            if (clampedX === handleCoord[X] && clampedY === handleCoord[Y]) {
                return false;
            }
            return true;
        },
    );
};

export function getSideSnapConstraint(
    points: ReadonlyArray<Coord>,
    index: number,
    range: [Interval, Interval],
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} {
    // Make newPoints mutable.
    const newPoints = [...points];

    // Get the point that is being moved.
    const pointToBeMoved = newPoints[index];

    // Create a helper function that moves the point and then checks
    // whether it needs to keep trying to find a point for keyboard users.
    const movePointWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        // The direction the user is attempting to move the point in.
        let destinationAttempt: Coord = moveFunc(pointToBeMoved);
        // The new point we're moving to.
        let newPoint = pointToBeMoved;

        // Move the point and keep trying until we are at the boarder
        // of the graph.
        while (
            newPoint[0] === pointToBeMoved[0] &&
            newPoint[1] === pointToBeMoved[1] &&
            isInBound({range, point: destinationAttempt})
        ) {
            newPoint = calculateSideSnap(
                destinationAttempt,
                range,
                newPoints,
                index,
                pointToBeMoved,
            );

            // Increment the destinationAttempt.
            // For every time it does not work increment the direction for x and y.
            destinationAttempt = moveFunc(destinationAttempt);
        }
        return newPoint;
    };

    // For each direction look for the next movable point one whole integer away.
    return {
        up: movePointWithConstraint((coord) => vec.add(coord, [0, 1])),
        down: movePointWithConstraint((coord) => vec.sub(coord, [0, 1])),
        left: movePointWithConstraint((coord) => vec.sub(coord, [1, 0])),
        right: movePointWithConstraint((coord) => vec.add(coord, [1, 0])),
    };
}

export function getAngleSnapConstraint(
    points: ReadonlyArray<Coord>,
    index: number,
    range: [Interval, Interval],
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} {
    // Make newPoints mutable.
    const newPoints = [...points];

    // Get the point that is being moved.
    const pointToBeMoved = newPoints[index];

    // Create a helper function that moves the point to a valid location
    // for angle snapping.
    const movePointWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        // The direction the user is attempting to move the point in.
        let destinationAttempt: Coord = bound({
            snapStep: [0, 0],
            range,
            point: moveFunc(pointToBeMoved),
        });
        // The new point we're moving to.
        let newPoint = pointToBeMoved;

        // Move the point and keep trying until we are at the boarder
        // of the graph.
        while (
            newPoint[0] === pointToBeMoved[0] &&
            newPoint[1] === pointToBeMoved[1] &&
            isInBound({range, point: destinationAttempt})
        ) {
            newPoint = calculateAngleSnap(
                destinationAttempt,
                range,
                newPoints,
                index,
                pointToBeMoved,
            );

            // Increment the destinationAttempt.
            // For every time it does not work increment the direction for x and y.
            destinationAttempt = moveFunc(destinationAttempt);
        }
        return newPoint;
    };

    // For each direction look for the next movable point by a small step to increase changes
    // of finding the next angle value.
    return {
        up: movePointWithConstraint((coord) => vec.add(coord, [0, 0.1])),
        down: movePointWithConstraint((coord) => vec.sub(coord, [0, 0.1])),
        left: movePointWithConstraint((coord) => vec.sub(coord, [0.1, 0])),
        right: movePointWithConstraint((coord) => vec.add(coord, [0.1, 0])),
    };
}

export const getQuadraticKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    snapStep: vec.Vector2,
    pointMoved: number,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    // Make newCoords mutable
    const newCoords: QuadraticCoords = [coords[0], coords[1], coords[2]];

    // Get the point that is being moved
    const coordToBeMoved = newCoords[pointMoved];

    // Create a function to validate and adjust the movement of the point
    const movePointWithConstraint = (
        moveFunc: (coord: Coord) => Coord,
    ): Coord => {
        // Move the point the desired direction
        let movedCoord = moveFunc(coordToBeMoved);
        newCoords[pointMoved] = movedCoord;

        // If these new coordinates are valid, return the moved coord
        if (areCoordsValid(newCoords)) {
            return movedCoord;
        }

        // If the new coordinates are invalid, we need to move the point an additional
        // snapStep to avoid creating an invalid quadratic graph.
        movedCoord = moveFunc(movedCoord);
        newCoords[pointMoved] = movedCoord;

        // If these updated coordinates are valid now, we can return the new coordinates.
        if (areCoordsValid(newCoords)) {
            return movedCoord;
        }

        // Otherwise, if the new coordinates are still invalid, we need to move the point one final snapStep.
        // This is to support the edge case where all of the points are each exactly one snapStep away
        // from each other.
        // Eg. When coords = [[0, 0], [1, 0], [2, 0]], snapStep = [1, 1], and we're moving coords[0] to the right.
        return moveFunc(movedCoord);
    };

    return {
        up: vec.add(coordToBeMoved, [0, snapStep[1]]),
        down: vec.sub(coordToBeMoved, [0, snapStep[1]]),
        // For horizontal movement, we need to ensure that the points are not on the same vertical line.
        left: movePointWithConstraint((coord) =>
            vec.sub(coord, [snapStep[0], 0]),
        ),
        right: movePointWithConstraint((coord) =>
            vec.add(coord, [snapStep[0], 0]),
        ),
    };
};

const areCoordsValid = (coords: QuadraticCoords): boolean => {
    const p1 = coords[0];
    const p2 = coords[1];
    const p3 = coords[2];

    // If any of the points share the same x-coordinate,
    // we are unable to calculate the coefficients, and the graph is invalid.
    if (p1[0] === p2[0] || p2[0] === p3[0] || p1[0] === p3[0]) {
        return false;
    }

    return true;
};

export const getSinusoidKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    snapStep: vec.Vector2,
    pointIndex: number,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    // Separate the two points into their own variables, and determine which point is being moved
    const coordToBeMoved = coords[pointIndex];
    const otherPoint = coords[1 - pointIndex];

    // Create a helper function that checks if the new point is on the same
    // vertical line as the other point. If it is, we need to move the point
    // an additional snapStep.
    const movePointWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        // Move the point
        let movedCoord = moveFunc(coordToBeMoved);
        // If the moved point overlaps with the other point in the line,
        // move the point again.
        if (movedCoord[X] === otherPoint[X]) {
            movedCoord = moveFunc(movedCoord);
        }
        return movedCoord;
    };

    return {
        up: movePointWithConstraint((coord) =>
            vec.add(coord, [0, snapStep[1]]),
        ),
        down: movePointWithConstraint((coord) =>
            vec.sub(coord, [0, snapStep[1]]),
        ),
        left: movePointWithConstraint((coord) =>
            vec.sub(coord, [snapStep[0], 0]),
        ),
        right: movePointWithConstraint((coord) =>
            vec.add(coord, [snapStep[0], 0]),
        ),
    };
};

// Plot a sinusoid of the form: f(x) = a * sin(b * x - c) + d
export const computeSine = function (
    x: number, // x-coordinate
    sinusoidCoefficients: NamedSineCoefficient,
) {
    // Break down the coefficients for the sine function to improve readability
    const {
        amplitude: a,
        angularFrequency: b,
        phase: c,
        verticalOffset: d,
    } = sinusoidCoefficients;

    return a * Math.sin(b * x - c) + d;
};

export const getSinusoidCoefficients = (
    coords: ReadonlyArray<Coord>,
): NamedSineCoefficient | undefined => {
    // It's assumed that p1 is the root and p2 is the first peak
    const p1 = coords[0];
    const p2 = coords[1];

    // If the x-coordinates are the same, we are unable to calculate the coefficients
    if (p2[X] === p1[X]) {
        return;
    }

    // Resulting coefficients are canonical for this sine curve
    const amplitude = p2[Y] - p1[Y];
    const angularFrequency = Math.PI / (2 * (p2[X] - p1[X]));
    const phase = p1[X] * angularFrequency;
    const verticalOffset = p1[Y];

    return {amplitude, angularFrequency, phase, verticalOffset};
};

export const getTangentKeyboardConstraint = (
    coords: ReadonlyArray<Coord>,
    snapStep: vec.Vector2,
    pointIndex: number,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    // Separate the two points and determine which point is being moved
    const coordToBeMoved = coords[pointIndex];
    const otherPoint = coords[1 - pointIndex];

    // Create a helper function that checks if the new point lands on the same
    // vertical or horizontal line as the other point. If it does, we move the
    // point an additional snapStep so the two points never share an x (which
    // makes the frequency undefined) or a y (which zeroes the amplitude) —
    // neither of which is a valid tangent. This mirrors the reducer guard so
    // arrow keys step over the degenerate position instead of stalling on it.
    const movePointWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        // Move the point
        let movedCoord = moveFunc(coordToBeMoved);
        // If the moved point lines up with the other point, move it again.
        if (
            movedCoord[X] === otherPoint[X] ||
            movedCoord[Y] === otherPoint[Y]
        ) {
            movedCoord = moveFunc(movedCoord);
        }
        return movedCoord;
    };

    return {
        up: movePointWithConstraint((coord) =>
            vec.add(coord, [0, snapStep[1]]),
        ),
        down: movePointWithConstraint((coord) =>
            vec.sub(coord, [0, snapStep[1]]),
        ),
        left: movePointWithConstraint((coord) =>
            vec.sub(coord, [snapStep[0], 0]),
        ),
        right: movePointWithConstraint((coord) =>
            vec.add(coord, [snapStep[0], 0]),
        ),
    };
};

// Plot a tangent of the form: f(x) = a * tan(b * x - c) + d
// Returns NaN near asymptotes as a defensive backup to prevent
// Mafs from drawing connecting lines across discontinuities..
export const computeTangent = function (
    x: number,
    tangentCoefficients: NamedTangentCoefficient,
) {
    const {
        amplitude: a,
        angularFrequency: b,
        phase: c,
        verticalOffset: d,
    } = tangentCoefficients;

    // Check proximity to asymptote: tan has asymptotes at arg = π/2 + nπ,
    // i.e., (arg - π/2) is a multiple of π. Normalize the fractional part
    // to [-0.5, 0.5) and check if near 0.
    const arg = b * x - c;
    const normalized = ((arg - Math.PI / 2) / Math.PI) % 1;
    const distToAsymptote = Math.abs(
        normalized > 0.5
            ? normalized - 1
            : normalized < -0.5
              ? normalized + 1
              : normalized,
    );
    if (distToAsymptote < 0.001) {
        return NaN;
    }

    return a * Math.tan(arg) + d;
};

export const getTangentCoefficients = (
    coords: ReadonlyArray<Coord>,
): NamedTangentCoefficient | undefined => {
    // p1 is the inflection point (where tan = 0 relative to the midline)
    // p2 is a quarter-period away (where the curve reaches amplitude)
    const p1 = coords[0];
    const p2 = coords[1];

    // If the x-coordinates are the same, we are unable to calculate the coefficients
    if (p2[X] === p1[X]) {
        return;
    }

    const amplitude = p2[Y] - p1[Y];
    const angularFrequency = Math.PI / (4 * (p2[X] - p1[X]));
    const phase = p1[X] * angularFrequency;
    const verticalOffset = p1[Y];

    return {amplitude, angularFrequency, phase, verticalOffset};
};

// Keyboard constraint for the tip point: prevents overlap with the tail.
// If a move would place the tip on the tail, skip to the next snap step.
export const getVectorTipKeyboardConstraint = (
    tail: vec.Vector2,
    tip: vec.Vector2,
    snapStep: vec.Vector2,
): {
    up: vec.Vector2;
    down: vec.Vector2;
    left: vec.Vector2;
    right: vec.Vector2;
} => {
    const moveWithConstraint = (
        moveFunc: (coord: vec.Vector2) => vec.Vector2,
    ): vec.Vector2 => {
        let moved = moveFunc(tip);
        // If the moved tip overlaps with the tail, move again
        if (vec.dist(moved, tail) === 0) {
            moved = moveFunc(moved);
        }
        return moved;
    };

    return {
        up: moveWithConstraint((coord) => vec.add(coord, [0, snapStep[Y]])),
        down: moveWithConstraint((coord) => vec.sub(coord, [0, snapStep[Y]])),
        left: moveWithConstraint((coord) => vec.sub(coord, [snapStep[X], 0])),
        right: moveWithConstraint((coord) => vec.add(coord, [snapStep[X], 0])),
    };
};
