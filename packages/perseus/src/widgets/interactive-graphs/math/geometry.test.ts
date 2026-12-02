import {
    findIntersectionOfRays,
    pointToSegmentDistance,
    segmentsIntersect,
    segmentToBoxDistance,
} from "./geometry";

import type {Box} from "./box";
import type {Segment} from "./geometry";

describe("segmentsIntersect", () => {
    it("returns false when segments have zero length", () => {
        const segment1: Segment = [
            [0, 0],
            [0, 0],
        ];
        const segment2: Segment = [
            [1, 1],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when segments are the same", () => {
        // intersecting segments must have a SINGLE intersection point.
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [0, 0],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when an endpoint touches the other segment (lambda = 1)", () => {
        // We treat segments as open (exclusive of their endpoints).
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [0, 2],
            [2, 0],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when an endpoint touches the other segment (lambda = 0)", () => {
        // We treat segments as open (exclusive of their endpoints).
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [-1, 1],
            [1, -1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when endpoints touch (gamma = 0)", () => {
        // We treat segments as open (exclusive of their endpoints).
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [2, 1],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when endpoints touch (gamma = 1)", () => {
        // We treat segments as open (exclusive of their endpoints).
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [1, 1],
            [2, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false given two horizontal segments", () => {
        const segment1: Segment = [
            [0, 0],
            [1, 0],
        ];
        const segment2: Segment = [
            [0, 1],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false given two vertical segments", () => {
        const segment1: Segment = [
            [0, 0],
            [0, 1],
        ];
        const segment2: Segment = [
            [1, 0],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false given two parallel diagonal segments", () => {
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [0, 1],
            [1, 2],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns true given intersecting segments", () => {
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [1, 0],
            [0, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(true);
    });

    it("returns false when segments are not parallel but do not intersect (lambda > 1)", () => {
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [9, 0],
            [0, 9],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when segments are not parallel but do not intersect (lambda < 0)", () => {
        const segment1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const segment2: Segment = [
            [-9, 0],
            [0, -9],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when segments are not parallel but do not intersect (gamma > 1)", () => {
        const segment1: Segment = [
            [-9, 0],
            [0, -9],
        ];
        const segment2: Segment = [
            [0, 0],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });

    it("returns false when segments are not parallel but do not intersect (gamma < 0)", () => {
        const segment1: Segment = [
            [9, 0],
            [0, 9],
        ];
        const segment2: Segment = [
            [0, 0],
            [1, 1],
        ];
        expect(segmentsIntersect(segment1, segment2)).toBe(false);
    });
});

describe("findIntersectionOfRays", () => {
    it("returns undefined when the direction of the first ray is undefined", () => {
        const ray1: Segment = [
            [0, 0],
            [0, 0],
        ];
        const ray2: Segment = [
            [-1, -1],
            [1, 1],
        ];
        expect(findIntersectionOfRays(ray1, ray2)).toBe(undefined);
    });

    it("returns undefined when the direction of the second ray is undefined", () => {
        const ray1: Segment = [
            [-1, -1],
            [1, 1],
        ];
        const ray2: Segment = [
            [0, 0],
            [0, 0],
        ];
        expect(findIntersectionOfRays(ray1, ray2)).toBe(undefined);
    });

    it("returns undefined when the rays are parallel", () => {
        const ray1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const ray2: Segment = [
            [0, 1],
            [1, 2],
        ];
        expect(findIntersectionOfRays(ray1, ray2)).toBe(undefined);
    });

    it("returns the intersection point", () => {
        const ray1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const ray2: Segment = [
            [1, 0],
            [1, 0.5],
        ];
        expect(findIntersectionOfRays(ray1, ray2)).toEqual([1, 1]);
    });

    it("returns undefined when one ray points away from the other", () => {
        const ray1: Segment = [
            [0, 0],
            [1, 1],
        ];
        const ray2: Segment = [
            [1, 0],
            [1, -0.5],
        ];
        expect(findIntersectionOfRays(ray1, ray2)).toBe(undefined);
    });
});

describe("pointToSegmentDistance", () => {
    // A horizontal segment along the x axis, used by most cases below.
    const segment: Segment = [
        [-10, 0],
        [10, 0],
    ];

    it("returns zero when the point lies on the segment", () => {
        // Arrange, Act
        const result = pointToSegmentDistance([3, 0], segment);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when the point is an endpoint of the segment", () => {
        // Arrange, Act
        const result = pointToSegmentDistance([-10, 0], segment);

        // Assert
        expect(result).toBe(0);
    });

    it("measures perpendicularly to a point beside the segment", () => {
        // Arrange, Act
        const result = pointToSegmentDistance([0, 5], segment);

        // Assert
        expect(result).toBe(5);
    });

    it("measures to the nearer endpoint for a point beyond the start", () => {
        // Arrange, Act: the projection falls short of `a`, so clamping to 0
        // measures to `a` rather than to the infinite line
        const result = pointToSegmentDistance([-15, 0], segment);

        // Assert
        expect(result).toBe(5);
    });

    it("measures to the nearer endpoint for a point beyond the end", () => {
        // Arrange, Act: the projection runs past `b`, so clamping to 1
        // measures to `b`
        const result = pointToSegmentDistance([15, 0], segment);

        // Assert
        expect(result).toBe(5);
    });

    it("measures diagonally to an endpoint for a point past the end", () => {
        // Arrange, Act: 3 beyond the `a` end and 4 to the side, so the
        // distance to that endpoint is 5 — not the perpendicular 4
        const result = pointToSegmentDistance([-13, 4], segment);

        // Assert
        expect(result).toBe(5);
    });

    it("measures to the point itself when the segment has zero length", () => {
        // Arrange
        const degenerate: Segment = [
            [0, 0],
            [0, 0],
        ];

        // Act
        const result = pointToSegmentDistance([3, 4], degenerate);

        // Assert
        expect(result).toBe(5);
    });
});

describe("segmentToBoxDistance", () => {
    const box: Box = [
        [0, 10],
        [0, 10],
    ];

    it("returns zero when the segment's first endpoint is inside the box", () => {
        // Arrange
        const segment: Segment = [
            [5, 5],
            [20, 20],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(0);
    });

    it("returns zero when the segment's second endpoint is inside the box", () => {
        // Arrange
        const segment: Segment = [
            [20, 20],
            [5, 5],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(0);
    });

    it("returns zero when the segment lies entirely inside the box", () => {
        // Arrange
        const segment: Segment = [
            [2, 2],
            [8, 8],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(0);
    });

    it("returns zero when the segment crosses the box with both endpoints outside", () => {
        // Arrange: neither endpoint is inside the box, so this reaches zero
        // through the edge-intersection check rather than the containment
        // check
        const segment: Segment = [
            [-5, 5],
            [15, 5],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(0);
    });

    it("returns zero when the segment runs along an edge of the box", () => {
        // Arrange: the box's edges are inclusive, so these endpoints count
        // as contained
        const segment: Segment = [
            [10, 0],
            [10, 10],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(0);
    });

    it("measures the gap to a segment running parallel to one side", () => {
        // Arrange
        const segment: Segment = [
            [15, 2],
            [15, 8],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(5);
    });

    it("measures the gap to a segment above the box", () => {
        // Arrange
        const segment: Segment = [
            [0, 20],
            [10, 20],
        ];

        // Act, Assert
        expect(segmentToBoxDistance(segment, box)).toBe(10);
    });

    it("measures diagonally to the nearest corner", () => {
        // Arrange: the segment points away from the box, so the shortest
        // distance is from its near endpoint to the box's corner
        const segment: Segment = [
            [12, 12],
            [20, 20],
        ];

        // Act
        const result = segmentToBoxDistance(segment, box);

        // Assert: 2 across and 2 up from the corner at [10, 10]
        expect(result).toBeCloseTo(Math.sqrt(8));
    });
});
