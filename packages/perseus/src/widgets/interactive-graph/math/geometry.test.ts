import {
    boxToEllipseDistance,
    boxToPolygonDepth,
    findIntersectionOfRays,
    pointToEllipseDistance,
    pointToPolygonDistance,
    pointToSegmentDistance,
    polygonContainsPoint,
    segmentsIntersect,
    segmentToBoxDistance,
} from "./geometry";

import type {Box} from "./box";
import type {Ellipse, Segment} from "./geometry";
import type {vec} from "mafs";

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

describe("pointToEllipseDistance", () => {
    /** Centered at the origin, 20 wide and 10 tall, axis-aligned. */
    const ellipse: Ellipse = {
        center: [0, 0],
        xAxis: [20, 0],
        yAxis: [0, 10],
    };

    it.each<[string, vec.Vector2]>([
        ["x", [20, 0]],
        ["y", [0, 10]],
    ])("returns zero for a point at the end of the %s-radius", (_, point) => {
        // Arrange, Act
        const distance = pointToEllipseDistance(point, ellipse);

        // Assert
        expect(distance).toBeCloseTo(0, 10);
    });

    it("returns a negative distance for a point inside", () => {
        // Arrange, Act: halfway out along the x-radius.
        const distance = pointToEllipseDistance([10, 0], ellipse);

        // Assert
        expect(distance).toBeCloseTo(-5, 10);
    });

    it("returns a positive distance for a point outside", () => {
        // Arrange, Act: twice as far out as the x-radius.
        const distance = pointToEllipseDistance([40, 0], ellipse);

        // Assert
        expect(distance).toBeCloseTo(10, 10);
    });

    it("returns zero when the ellipse has no width", () => {
        // Arrange
        const flattened: Ellipse = {
            center: [0, 0],
            xAxis: [0, 0],
            yAxis: [0, 10],
        };

        // Act
        const distance = pointToEllipseDistance([5, 5], flattened);

        // Assert
        expect(distance).toBe(0);
    });

    it("measures a rotated ellipse along its own axes, not the pixel grid", () => {
        // Arrange: the same 20-by-10 ellipse turned 45 degrees, so neither of
        // its axes lines up with x or y. A point out along the pixel x axis
        // sits on the unrotated outline, and the turn moves it off.
        const diagonal = Math.SQRT1_2;
        const rotated: Ellipse = {
            center: [0, 0],
            xAxis: [20 * diagonal, 20 * diagonal],
            yAxis: [-10 * diagonal, 10 * diagonal],
        };
        const onPixelXAxis: vec.Vector2 = [20, 0];

        // Act
        const whenRotated = pointToEllipseDistance(onPixelXAxis, rotated);
        const whenNot = pointToEllipseDistance(onPixelXAxis, ellipse);

        // Assert: on the outline before the turn, outside it after.
        expect(whenNot).toBeCloseTo(0, 10);
        expect(whenRotated).toBeGreaterThan(0);
    });
});

describe("boxToEllipseDistance", () => {
    const ellipse: Ellipse = {
        center: [0, 0],
        xAxis: [20, 0],
        yAxis: [0, 10],
    };

    it("returns a negative distance for a box wholly inside", () => {
        // Arrange
        const box: Box = [
            [-2, 2],
            [-2, 2],
        ];

        // Act
        const distance = boxToEllipseDistance(box, ellipse);

        // Assert
        expect(distance).toBeLessThan(0);
    });

    it("returns a positive distance for a box wholly outside", () => {
        // Arrange
        const box: Box = [
            [50, 60],
            [50, 60],
        ];

        // Act
        const distance = boxToEllipseDistance(box, ellipse);

        // Assert
        expect(distance).toBeGreaterThan(0);
    });

    describe("reports the sample nearest the outline", () => {
        /** 20 wide and 10 tall, centered on the origin. */
        const box: Box = [
            [-10, 10],
            [-5, 5],
        ];

        /** The points the function samples: the corners and the center. */
        const samples = {
            "bottom-left": [-10, -5],
            "bottom-right": [10, -5],
            "top-right": [10, 5],
            "top-left": [-10, 5],
            center: [0, 0],
        } satisfies Record<string, vec.Vector2>;

        /**
         * A circle of radius 8, so moving it changes only which sample wins.
         */
        function circleAt(center: vec.Vector2): Ellipse {
            return {center, xAxis: [8, 0], yAxis: [0, 8]};
        }

        it.each<[keyof typeof samples, string, Ellipse]>([
            ["bottom-left", "below and left of the box", circleAt([-40, -30])],
            ["bottom-right", "below and right of the box", circleAt([40, -30])],
            ["top-right", "above and right of the box", circleAt([40, 30])],
            ["top-left", "above and left of the box", circleAt([-40, 30])],
            [
                "center",
                "small enough to sit inside the box",
                {center: [0, 0], xAxis: [3, 0], yAxis: [0, 3]},
            ],
            [
                "center",
                "that is a narrow band crossing the box",
                {center: [0, 0], xAxis: [2, 0], yAxis: [0, 30]},
            ],
            // Samples fall either side of this outline, so the nearest one is
            // the smallest by distance rather than the furthest inside.
            ["bottom-right", "crossing the box's corner", circleAt([12, 6])],
        ])(
            "measures from the %s sample for an ellipse %s",
            (nearest, _, ellipse) => {
                // Arrange
                const sampleDistances = Object.fromEntries(
                    Object.entries(samples).map(([name, point]) => [
                        name,
                        pointToEllipseDistance(point, ellipse),
                    ]),
                );
                const nearestDistance = sampleDistances[nearest];

                // Act
                const distance = boxToEllipseDistance(box, ellipse);

                // Assert: no other sample sits nearer the outline, and the
                // nearest one is what the function reports.
                expect(distance).toBeCloseTo(nearestDistance, 10);
                Object.entries(sampleDistances)
                    .filter(([name]) => name !== nearest)
                    .forEach(([, sampleDistance]) => {
                        expect(Math.abs(sampleDistance)).toBeGreaterThan(
                            Math.abs(nearestDistance),
                        );
                    });
            },
        );
    });
});

describe("polygonContainsPoint", () => {
    /** A 10-by-10 square with a corner at the origin. */
    const square: ReadonlyArray<vec.Vector2> = [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 10],
    ];

    it("reports a point inside as contained", () => {
        // Arrange, Act
        const contained = polygonContainsPoint(square, [5, 5]);

        // Assert
        expect(contained).toBe(true);
    });

    it.each<[string, vec.Vector2]>([
        ["to the left", [-5, 5]],
        ["to the right", [15, 5]],
        ["above", [5, 15]],
        ["below", [5, -5]],
    ])("reports a point %s as NOT contained", (_, point) => {
        // Arrange, Act
        const contained = polygonContainsPoint(square, point);

        // Assert
        expect(contained).toBe(false);
    });

    describe("a point on an edge level with a vertex", () => {
        // A square with its top edge pulled down into a V at the middle.
        const middleVertexBelow: ReadonlyArray<vec.Vector2> = [
            [0, 0],
            [10, 0],
            [10, 10],
            [5, 5],
            [0, 10],
        ];

        // A similar polygon, but with the middle vertex pushed up into a peak.
        const middleVertexAbove: ReadonlyArray<vec.Vector2> = [
            [0, 0],
            [10, 0],
            [10, 10],
            [5, 15],
            [0, 10],
        ];

        it("is contained when NOT level with the highest vertex", () => {
            // Arrange, Act: the peak at [5, 15] rises above the corner, so
            // the outline carries on upward past this height.
            const contained = polygonContainsPoint(middleVertexAbove, [0, 10]);

            // Assert
            expect(contained).toBe(true);
        });

        it("is NOT contained when level with the highest vertex", () => {
            // Arrange, Act: the V at [5, 5] dips below the corner, leaving
            // this height the top of the outline.
            const contained = polygonContainsPoint(middleVertexBelow, [0, 10]);

            // Assert
            expect(contained).toBe(false);
        });
    });

    describe("a point on a vertical edge", () => {
        it("is contained when the rest of the outline is to its right", () => {
            // Arrange, Act
            const contained = polygonContainsPoint(square, [0, 5]);

            // Assert
            expect(contained).toBe(true);
        });

        it("is NOT contained when the rest of the outline is to its left", () => {
            // Arrange, Act
            const contained = polygonContainsPoint(square, [10, 5]);

            // Assert
            expect(contained).toBe(false);
        });
    });

    it.each<[string, ReadonlyArray<vec.Vector2>]>([
        [
            "counter-clockwise",
            [
                [0, 0],
                [10, 0],
                [10, 10],
                [0, 10],
            ],
        ],
        [
            "clockwise",
            [
                [0, 0],
                [0, 10],
                [10, 10],
                [10, 0],
            ],
        ],
    ])("gives the same answer for a %s outline", (_, polygon) => {
        // Arrange, Act
        const insidePointContained = polygonContainsPoint(polygon, [5, 5]);
        const edgePointContained = polygonContainsPoint(polygon, [5, 0]);

        // Assert: the tally runs negative one way and positive the other, and
        // only its being nonzero decides the answer.
        expect(insidePointContained).toBe(true);
        expect(edgePointContained).toBe(true);
    });

    describe("an outline that crosses itself into two triangles", () => {
        /** A bowtie with its triangles left and right of the crossing. */
        const sideBySideTriangles: ReadonlyArray<vec.Vector2> = [
            [0, 0],
            [10, 10],
            [10, 0],
            [0, 10],
        ];

        /** A bowtie with its triangles above and below the crossing. */
        const stackedTriangles: ReadonlyArray<vec.Vector2> = [
            [0, 0],
            [10, 10],
            [0, 10],
            [10, 0],
        ];

        it.each<[string, ReadonlyArray<vec.Vector2>, vec.Vector2, vec.Vector2]>(
            [
                ["side by side", sideBySideTriangles, [2, 5], [8, 5]],
                ["stacked", stackedTriangles, [5, 2], [5, 8]],
            ],
        )(
            "contains a point within each of two %s triangles",
            (_, polygon, pointInOne, pointInOther) => {
                // Arrange, Act
                const containedInOne = polygonContainsPoint(
                    polygon,
                    pointInOne,
                );
                const containedInOther = polygonContainsPoint(
                    polygon,
                    pointInOther,
                );

                // Assert
                expect(containedInOne).toBe(true);
                expect(containedInOther).toBe(true);
            },
        );

        it.each<[string, ReadonlyArray<vec.Vector2>, vec.Vector2, vec.Vector2]>(
            [
                ["side by side", sideBySideTriangles, [5, 8], [5, 2]],
                ["stacked", stackedTriangles, [2, 5], [8, 5]],
            ],
        )(
            "does NOT contain a point outside of two %s triangles",
            (_, polygon, pointOutsideOne, pointOutsideOther) => {
                // Arrange, Act
                const containedOutsideOne = polygonContainsPoint(
                    polygon,
                    pointOutsideOne,
                );
                const containedOutsideOther = polygonContainsPoint(
                    polygon,
                    pointOutsideOther,
                );

                // Assert
                expect(containedOutsideOne).toBe(false);
                expect(containedOutsideOther).toBe(false);
            },
        );

        it("contains the point where the outline crosses itself", () => {
            // Arrange, Act
            const contained = polygonContainsPoint(sideBySideTriangles, [5, 5]);

            // Assert: the crossing is enclosed twice over, which fills it
            // rather than cancelling it out, matching how it is painted.
            expect(contained).toBe(true);
        });
    });
});

describe("pointToPolygonDistance", () => {
    const square: ReadonlyArray<vec.Vector2> = [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 10],
    ];

    it("measures to the nearest edge from inside", () => {
        // Arrange, Act: nearer the bottom edge than any other, so only that
        // edge's distance can be the answer.
        const distance = pointToPolygonDistance([5, 2], square);

        // Assert
        expect(distance).toBeCloseTo(2, 10);
    });

    it("measures to the nearest edge from outside", () => {
        // Arrange, Act
        const distance = pointToPolygonDistance([15, 5], square);

        // Assert
        expect(distance).toBeCloseTo(5, 10);
    });

    it("measures to a vertex when that is the nearest part of the outline", () => {
        // Arrange, Act: diagonally off the corner at [0, 0], so no edge
        // interior is nearer than the corner itself.
        const distance = pointToPolygonDistance([-3, -4], square);

        // Assert
        expect(distance).toBeCloseTo(5, 10);
    });
});

describe("boxToPolygonDepth", () => {
    /** A 7-by-8 rectangle with a corner at the origin. */
    const rectangle: ReadonlyArray<vec.Vector2> = [
        [0, 0],
        [7, 0],
        [7, 8],
        [0, 8],
    ];

    it("returns zero for a box wholly outside", () => {
        // Arrange
        const box: Box = [
            [30, 40],
            [30, 40],
        ];

        // Act
        const depth = boxToPolygonDepth(box, rectangle);

        // Assert
        expect(depth).toBe(0);
    });

    it("reports the sample reaching furthest inside", () => {
        // Arrange: of the five points sampled, two corners fall outside the
        // rectangle and the three inside it sit at different depths.
        const box: Box = [
            [-2, 4],
            [2, 4],
        ];

        // Act
        const depth = boxToPolygonDepth(box, rectangle);

        // Assert: the top-right corner at [4, 4] is three from the nearest
        // edge, deeper than the center at one and the bottom-right at two.
        expect(depth).toBeCloseTo(3, 10);
    });
});
