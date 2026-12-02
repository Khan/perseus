import {
    angleMeasures,
    canonicalSineCoefficients,
    canonicalTangentCoefficients,
    ccw,
    clockwise,
    collinear,
    getLineEquation,
    getLineIntersection,
    getLineIntersectionString,
    intersects,
    lawOfCosines,
    magnitude,
    polygonSidesIntersect,
    reverseVector,
    rotate,
    sign,
    similar,
    vector,
} from "./geometry";

import type {TangentCoefficient} from "./geometry";
import type {Coord} from "@khanacademy/perseus-core";

// Converts radians to degrees, so angle assertions read in familiar units.
function toDegrees(radians: number): number {
    return (radians * 180) / Math.PI;
}

describe("sign", () => {
    it("returns 1 for a positive number", () => {
        // Arrange, Act, Assert
        expect(sign(5)).toBe(1);
    });

    it("returns -1 for a negative number", () => {
        // Arrange, Act, Assert
        expect(sign(-5)).toBe(-1);
    });

    it("returns 0 for zero", () => {
        // Arrange, Act, Assert
        expect(sign(0)).toBe(0);
    });

    it("returns 0 for a value within the 1e-9 tolerance of zero", () => {
        // Arrange, Act, Assert: approximateEqual treats this as zero
        expect(sign(1e-12)).toBe(0);
        expect(sign(-1e-12)).toBe(0);
    });

    it("returns a sign for a value just outside the tolerance", () => {
        // Arrange, Act, Assert
        expect(sign(1e-8)).toBe(1);
        expect(sign(-1e-8)).toBe(-1);
    });
});

describe("ccw", () => {
    it("returns a positive number for a counter-clockwise turn", () => {
        // Arrange, Act, Assert
        expect(ccw([0, 0], [1, 0], [1, 1])).toBeGreaterThan(0);
    });

    it("returns a negative number for a clockwise turn", () => {
        // Arrange, Act, Assert
        expect(ccw([0, 0], [1, 0], [1, -1])).toBeLessThan(0);
    });

    it("returns zero for three collinear points", () => {
        // Arrange, Act, Assert
        expect(ccw([0, 0], [1, 1], [2, 2])).toBe(0);
    });

    it("returns twice the signed area of the triangle", () => {
        // Arrange, Act: a triangle with area 0.5
        const result = ccw([0, 0], [1, 0], [0, 1]);

        // Assert
        expect(result).toBe(1);
    });
});

describe("collinear", () => {
    it("returns true for three points on a line", () => {
        // Arrange, Act, Assert
        expect(collinear([0, 0], [1, 1], [2, 2])).toBe(true);
    });

    it("returns true for three points on a vertical line", () => {
        // Arrange, Act, Assert
        expect(collinear([3, 0], [3, 1], [3, 9])).toBe(true);
    });

    it("returns true when two of the points are the same", () => {
        // Arrange, Act, Assert: ccw is zero, so they count as collinear
        expect(collinear([0, 0], [0, 0], [5, 2])).toBe(true);
    });

    it("returns false for three points forming a triangle", () => {
        // Arrange, Act, Assert
        expect(collinear([0, 0], [1, 0], [0, 1])).toBe(false);
    });

    it("returns true for a deviation within the 1e-9 tolerance", () => {
        // Arrange, Act, Assert
        expect(collinear([0, 0], [1, 1e-12], [2, 0])).toBe(true);
    });
});

describe("intersects", () => {
    it("returns true for segments that cross", () => {
        // Arrange, Act, Assert
        expect(
            intersects(
                [
                    [0, 0],
                    [2, 2],
                ],
                [
                    [0, 2],
                    [2, 0],
                ],
            ),
        ).toBe(true);
    });

    it("returns false for segments that are far apart", () => {
        // Arrange, Act, Assert
        expect(
            intersects(
                [
                    [0, 0],
                    [1, 0],
                ],
                [
                    [0, 5],
                    [1, 5],
                ],
            ),
        ).toBe(false);
    });

    it("returns false for parallel segments that are not collinear", () => {
        // Arrange, Act, Assert
        expect(
            intersects(
                [
                    [0, 0],
                    [2, 0],
                ],
                [
                    [0, 1],
                    [2, 1],
                ],
            ),
        ).toBe(false);
    });

    it("returns true for collinear segments that overlap", () => {
        // Arrange, Act, Assert: the collinear branch, where an endpoint of
        // one segment lies within the other's bounding rect
        expect(
            intersects(
                [
                    [0, 0],
                    [2, 0],
                ],
                [
                    [1, 0],
                    [3, 0],
                ],
            ),
        ).toBe(true);
    });

    it("returns false for collinear segments that do not overlap", () => {
        // Arrange, Act, Assert: orientations are all zero, but no endpoint
        // falls inside the other segment's bounding rect
        expect(
            intersects(
                [
                    [0, 0],
                    [1, 0],
                ],
                [
                    [2, 0],
                    [3, 0],
                ],
            ),
        ).toBe(false);
    });

    it("returns true when one segment ends on the other (a T shape)", () => {
        // Arrange, Act, Assert
        expect(
            intersects(
                [
                    [0, 0],
                    [2, 0],
                ],
                [
                    [1, 0],
                    [1, 2],
                ],
            ),
        ).toBe(true);
    });

    it("returns true for segments sharing an endpoint", () => {
        // Arrange, Act, Assert
        expect(
            intersects(
                [
                    [0, 0],
                    [1, 1],
                ],
                [
                    [1, 1],
                    [2, 0],
                ],
            ),
        ).toBe(true);
    });
});

describe("reverseVector", () => {
    it("flips the sign of zero", () => {
        // This is a characterization test for legacy behavior. It might not
        // actually be desired behavior.
        expect(reverseVector([0, 0])).toEqual([-0, -0]);
    });

    it("flips the sign of each component", () => {
        expect(reverseVector([1, -5])).toEqual([-1, 5]);
    });
});

describe("clockwise", () => {
    it("returns false given no points", () => {
        expect(clockwise([])).toBe(false);
    });

    it("returns false given a single point at the origin", () => {
        expect(clockwise([[0, 0]])).toBe(false);
    });

    it("returns false given a single point not at the origin", () => {
        expect(clockwise([[7, 7]])).toBe(false);
    });

    it("returns false given two identical points", () => {
        expect(
            clockwise([
                [7, 7],
                [7, 7],
            ]),
        ).toBe(false);
    });

    it("returns false given two different points", () => {
        expect(
            clockwise([
                [8, 8],
                [7, 7],
            ]),
        ).toBe(false);
    });

    it("returns true given a clockwise triangle in the first quadrant", () => {
        expect(
            clockwise([
                [0, 1],
                [1, 0],
                [0, 0],
            ]),
        ).toBe(true);
    });

    it("returns false given a counter-clockwise triangle in the first quadrant", () => {
        expect(
            clockwise([
                [1, 0],
                [0, 1],
                [0, 0],
            ]),
        ).toBe(false);
    });

    it("returns true given a clockwise triangle in the second quadrant", () => {
        expect(
            clockwise([
                [0, 1],
                [0, 0],
                [-1, 0],
            ]),
        ).toBe(true);
    });
});

describe("polygonSidesIntersect", () => {
    it("is false given an ordinary triangle", () => {
        expect(
            polygonSidesIntersect([
                [0, 0],
                [1, 0],
                [0, 1],
            ]),
        ).toBe(false);
    });

    it("is true given a 'triangle' with two vertices the same", () => {
        expect(
            polygonSidesIntersect([
                [0, 0],
                [1, 0],
                [1, 0],
            ]),
        ).toBe(true);
    });

    it("is true given a quadrilateral with intersecting sides", () => {
        expect(
            polygonSidesIntersect([
                [0, 0],
                [2, 2],
                [0, 2],
                [2, 0],
            ]),
        ).toBe(true);
    });

    it("is false given a quadrilateral with non-intersecting sides", () => {
        expect(
            polygonSidesIntersect([
                [0, 0],
                [2, 0],
                [2, 2],
                [0, 2],
            ]),
        ).toBe(false);
    });
});

describe("canonicalTangentCoefficients", () => {
    it("returns unchanged coefficients when b > 0 and c in [0, π)", () => {
        // Already canonical — no normalization needed. This is the common
        // case when the learner places p2 to the right of p1.
        const coeffs: TangentCoefficient = [2, 3, 1, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBe(2);
        expect(result[1]).toBe(3);
        expect(result[2]).toBe(1);
        expect(result[3]).toBe(0);
    });

    it("flips signs of a and c when b is negative", () => {
        // Happens when the learner drags p2 to the left of p1, producing
        // a negative angular frequency. Uses the odd function identity:
        // a * tan(-|b|x - c) = (-a) * tan(|b|x - (-c))
        const coeffs: TangentCoefficient = [2, -3, 1, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBeCloseTo(-2); // a flipped
        expect(result[1]).toBeCloseTo(3); // b now positive
        expect(result[2]).toBeCloseTo(Math.PI - 1); // -c normalized to [0, π)
        expect(result[3]).toBeCloseTo(0);
    });

    it("normalizes phase to [0, π) when phase exceeds π", () => {
        // Happens when the inflection point is far to the right, producing
        // a large phase value that wraps around the tangent period.
        const coeffs: TangentCoefficient = [1, 2, Math.PI + 0.5, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBeCloseTo(1);
        expect(result[1]).toBeCloseTo(2);
        expect(result[2]).toBeCloseTo(0.5);
        expect(result[3]).toBeCloseTo(0);
    });

    it("normalizes negative phase to [0, π)", () => {
        // Happens after the b-flip produces a negative phase, or when the
        // inflection point is to the left of the origin.
        const coeffs: TangentCoefficient = [1, 2, -0.5, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBeCloseTo(1);
        expect(result[1]).toBeCloseTo(2);
        expect(result[2]).toBeCloseTo(Math.PI - 0.5);
        expect(result[3]).toBeCloseTo(0);
    });

    it("preserves negative amplitude (cannot guarantee a > 0)", () => {
        // Happens when the learner drags p2 below p1. Unlike sine
        // (where sin(x+π) = -sin(x) allows flipping a), tangent has no
        // such identity, so negative amplitude must be preserved.
        const coeffs: TangentCoefficient = [-3, 2, 1, 5];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBeCloseTo(-3); // a stays negative
        expect(result[1]).toBeCloseTo(2);
        expect(result[2]).toBeCloseTo(1);
        expect(result[3]).toBeCloseTo(5);
    });

    it("preserves vertical offset", () => {
        // Vertical offset (d) is never modified by canonicalization.
        // Happens when the learner drags p1 above/below the x-axis.
        const coeffs: TangentCoefficient = [1, 1, 0, 7];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[3]).toBeCloseTo(7);
    });

    it("produces equal results for equivalent curves with opposite signs", () => {
        // Critical for scoring: two learners can drag points to different
        // positions that produce the same curve with flipped signs.
        // Canonicalization must produce identical results for both.
        const coeffs1: TangentCoefficient = [2, 3, 1, 0];
        // f(x) = -2 * tan(-3x + 1) + 0 (same curve, different representation)
        const coeffs2: TangentCoefficient = [-2, -3, -1, 0];

        const result1 = canonicalTangentCoefficients(coeffs1);
        const result2 = canonicalTangentCoefficients(coeffs2);

        expect(result1[0]).toBeCloseTo(result2[0]);
        expect(result1[1]).toBeCloseTo(result2[1]);
        expect(result1[2]).toBeCloseTo(result2[2]);
        expect(result1[3]).toBeCloseTo(result2[3]);
    });

    it("normalizes phase of zero correctly", () => {
        // Edge case: inflection point at x=0 gives phase=0, which is
        // already in [0, π) and should not be shifted.
        const coeffs: TangentCoefficient = [1, 1, 0, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[2]).toBeCloseTo(0);
    });

    it("returns NaN instead of infinite-looping when phase is Infinity", () => {
        // Happens if getTangentCoefficients receives same-x control points
        // (e.g., [[1,0],[1,2]]), producing Infinity for angularFrequency
        // and phase. The UI prevents this, but the function should not hang.
        const coeffs: TangentCoefficient = [2, Infinity, Infinity, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[0]).toBe(2);
        expect(result[1]).toBe(Infinity);
        expect(result[2]).toBeNaN();
        expect(result[3]).toBe(0);
    });

    it("keeps phase strictly less than π for tiny negative values", () => {
        // IEEE 754 edge case: -1e-16 + Math.PI rounds to exactly Math.PI
        // in double precision. The modular arithmetic avoids this, keeping
        // phase in the documented [0, π) range.
        const coeffs: TangentCoefficient = [1, 1, -1e-16, 0];
        const result = canonicalTangentCoefficients(coeffs);

        expect(result[2]).toBeGreaterThanOrEqual(0);
        expect(result[2]).toBeLessThan(Math.PI);
    });
});

describe("vector", () => {
    it("subtracts the second point from the first", () => {
        // Arrange, Act
        const result = vector([5, 3], [2, 1]);

        // Assert
        expect(result).toEqual([3, 2]);
    });

    it("returns zeroes for two identical points", () => {
        // Arrange, Act
        const result = vector([4, 4], [4, 4]);

        // Assert
        expect(result).toEqual([0, 0]);
    });

    it("produces negative components when the second point is larger", () => {
        // Arrange, Act
        const result = vector([1, 1], [3, 5]);

        // Assert
        expect(result).toEqual([-2, -4]);
    });

    it("operates on each component of a longer vector", () => {
        // Arrange, Act: the signature accepts arrays of any length
        const result = vector([10, 20, 30], [1, 2, 3]);

        // Assert
        expect(result).toEqual([9, 18, 27]);
    });
});

describe("magnitude", () => {
    it("returns zero for a zero vector", () => {
        // Arrange, Act, Assert
        expect(magnitude([0, 0])).toBe(0);
    });

    it("returns the length of a 3-4-5 vector", () => {
        // Arrange, Act, Assert
        expect(magnitude([3, 4])).toBe(5);
    });

    it("returns a positive length for a negative vector", () => {
        // Arrange, Act, Assert
        expect(magnitude([-3, -4])).toBe(5);
    });

    it("returns the length of a 3-dimensional vector", () => {
        // Arrange, Act, Assert
        expect(magnitude([2, 3, 6])).toBe(7);
    });

    it("returns zero for an empty vector", () => {
        // Arrange, Act, Assert
        expect(magnitude([])).toBe(0);
    });
});

describe("rotate", () => {
    it("moves the first element to the end by default", () => {
        // Arrange, Act
        const result = rotate([1, 2, 3]);

        // Assert
        expect(result).toEqual([2, 3, 1]);
    });

    it("rotates by the given number of places", () => {
        // Arrange, Act
        const result = rotate([1, 2, 3], 2);

        // Assert
        expect(result).toEqual([3, 1, 2]);
    });

    it("rotates backwards given a negative count", () => {
        // Arrange, Act
        const result = rotate([1, 2, 3], -1);

        // Assert
        expect(result).toEqual([3, 1, 2]);
    });

    it("returns an equivalent array given a count of zero", () => {
        // Arrange, Act
        const result = rotate([1, 2, 3], 0);

        // Assert
        expect(result).toEqual([1, 2, 3]);
    });

    it("wraps a count larger than the array length", () => {
        // Arrange, Act: 4 % 3 === 1
        const result = rotate([1, 2, 3], 4);

        // Assert
        expect(result).toEqual([2, 3, 1]);
    });

    it("does not mutate the given array", () => {
        // Arrange
        const array = [1, 2, 3];

        // Act
        rotate(array, 2);

        // Assert
        expect(array).toEqual([1, 2, 3]);
    });

    it("returns an empty array given an empty array", () => {
        // Arrange, Act, Assert
        expect(rotate([], 1)).toEqual([]);
    });
});

describe("angleMeasures", () => {
    it("returns four right angles for a counter-clockwise square", () => {
        // Arrange
        const square: Coord[] = [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
        ];

        // Act
        const result = angleMeasures(square).map(toDegrees);

        // Assert
        result.forEach((angle) => expect(angle).toBeCloseTo(90));
    });

    it("returns four right angles for a clockwise square", () => {
        // Arrange: the offset sum flips sign, exercising the other branch
        // of the Math.PI +/- offset choice
        const square: Coord[] = [
            [0, 0],
            [0, 1],
            [1, 1],
            [1, 0],
        ];

        // Act
        const result = angleMeasures(square).map(toDegrees);

        // Assert
        result.forEach((angle) => expect(angle).toBeCloseTo(90));
    });

    it("returns 90, 45 and 45 degrees for a right triangle", () => {
        // Arrange
        const triangle: Coord[] = [
            [0, 0],
            [1, 0],
            [0, 1],
        ];

        // Act
        const result = angleMeasures(triangle).map(toDegrees);

        // Assert
        expect(result[0]).toBeCloseTo(90);
        expect(result[1]).toBeCloseTo(45);
        expect(result[2]).toBeCloseTo(45);
    });

    it("returns angles summing to 180 degrees for a triangle", () => {
        // Arrange
        const triangle: Coord[] = [
            [0, 0],
            [4, 0],
            [1, 3],
        ];

        // Act
        const result = angleMeasures(triangle).map(toDegrees);

        // Assert
        expect(result.reduce((a, b) => a + b, 0)).toBeCloseTo(180);
    });
});

describe("similar", () => {
    const square: Coord[] = [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
    ];
    const triangle: Coord[] = [
        [0, 0],
        [1, 0],
        [0, 1],
    ];

    it("returns false when the polygons have different vertex counts", () => {
        // Arrange, Act, Assert
        expect(similar(square, triangle, 0.1)).toBe(false);
    });

    it("returns true for a polygon compared with itself", () => {
        // Arrange, Act, Assert
        expect(similar(square, square, 0.1)).toBe(true);
    });

    it("returns true for a translated copy", () => {
        // Arrange
        const translated: Coord[] = [
            [5, 5],
            [6, 5],
            [6, 6],
            [5, 6],
        ];

        // Act, Assert
        expect(similar(square, translated, 0.1)).toBe(true);
    });

    it("returns true for the same square listed from a different vertex", () => {
        // Arrange: exercises the rotation loop, which tries each starting
        // offset before giving up
        const rotated: Coord[] = [
            [1, 0],
            [1, 1],
            [0, 1],
            [0, 0],
        ];

        // Act, Assert
        expect(similar(square, rotated, 0.1)).toBe(true);
    });

    it("returns true for a reflected polygon", () => {
        // Arrange: exercises the i >= n half of the loop, which reverses
        // angles and sides to match mirrored polygons
        const reflected: Coord[] = [
            [0, 0],
            [0, 1],
            [1, 0],
        ];

        // Act, Assert
        expect(similar(triangle, reflected, 0.1)).toBe(true);
    });

    it("returns false for a scaled copy when the tolerance is tight", () => {
        // Arrange: same angles and proportional sides, so it is similar but
        // not congruent; the tolerance decides
        const scaled: Coord[] = [
            [0, 0],
            [2, 0],
            [2, 2],
            [0, 2],
        ];

        // Act, Assert
        expect(similar(square, scaled, 0.1)).toBe(false);
    });

    it("returns true for a scaled copy when the tolerance is loose", () => {
        // Arrange
        const scaled: Coord[] = [
            [0, 0],
            [2, 0],
            [2, 2],
            [0, 2],
        ];

        // Act, Assert
        expect(similar(square, scaled, 5)).toBe(true);
    });

    it("returns false for polygons with the same vertex count but different shapes", () => {
        // Arrange
        const rectangle: Coord[] = [
            [0, 0],
            [4, 0],
            [4, 1],
            [0, 1],
        ];
        const kite: Coord[] = [
            [0, 0],
            [2, 1],
            [0, 4],
            [-2, 1],
        ];

        // Act, Assert
        expect(similar(rectangle, kite, 0.1)).toBe(false);
    });
});

describe("lawOfCosines", () => {
    it("returns 90 degrees for a 3-4-5 right triangle", () => {
        // Arrange, Act, Assert: the angle opposite the hypotenuse
        expect(lawOfCosines(3, 4, 5)).toBeCloseTo(90);
    });

    it("returns 60 degrees for an equilateral triangle", () => {
        // Arrange, Act, Assert
        expect(lawOfCosines(1, 1, 1)).toBeCloseTo(60);
    });

    it("returns 180 degrees for a fully flattened triangle", () => {
        // Arrange, Act, Assert: side c equals a + b, so the points are
        // collinear
        expect(lawOfCosines(1, 1, 2)).toBeCloseTo(180);
    });

    it("returns 0 degrees when side c has no length", () => {
        // Arrange, Act, Assert
        expect(lawOfCosines(1, 1, 0)).toBeCloseTo(0);
    });

    it("returns an obtuse angle when side c is the longest", () => {
        // Arrange, Act, Assert
        expect(lawOfCosines(2, 2, 3)).toBeGreaterThan(90);
    });
});

describe("canonicalSineCoefficients", () => {
    it("returns already-canonical coefficients unchanged", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([1, 1, 0, 0]);

        // Assert
        expect(result).toEqual([1, 1, 0, 0]);
    });

    it("flips the signs of b and c to make the amplitude positive", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([-1, 1, 0, 0]);

        // Assert: a becomes positive, which flips b negative, and the
        // negative-b branch then shifts the phase by half a period
        expect(result[0]).toBeCloseTo(1);
        expect(result[1]).toBeCloseTo(1);
        expect(result[2]).toBeCloseTo(Math.PI);
        expect(result[3]).toBeCloseTo(0);
    });

    it("makes a negative angular frequency positive", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([1, -1, 0, 0]);

        // Assert
        expect(result[0]).toBeCloseTo(1);
        expect(result[1]).toBeCloseTo(1);
        expect(result[2]).toBeCloseTo(Math.PI);
    });

    it("reduces a phase larger than one period", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([1, 1, 7, 0]);

        // Assert
        expect(result[2]).toBeCloseTo(7 - 2 * Math.PI);
    });

    it("raises a negative phase into the positive range", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([2, 3, -1, 4]);

        // Assert
        expect(result[0]).toBeCloseTo(2);
        expect(result[1]).toBeCloseTo(3);
        expect(result[2]).toBeCloseTo(2 * Math.PI - 1);
        expect(result[3]).toBeCloseTo(4);
    });

    it("leaves a phase already within one period unchanged", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([1, 1, 1, 0]);

        // Assert
        expect(result[2]).toBeCloseTo(1);
    });

    it("preserves the vertical offset", () => {
        // Arrange, Act
        const result = canonicalSineCoefficients([-1, -1, 0, 9]);

        // Assert
        expect(result[3]).toBe(9);
    });
});

describe("getLineEquation", () => {
    it("returns an x = equation for a vertical line", () => {
        // Arrange, Act, Assert
        expect(getLineEquation([2, 0], [2, 5])).toBe("x = 2.000");
    });

    it("returns a y = equation for a line through the origin", () => {
        // Arrange, Act, Assert
        expect(getLineEquation([0, 0], [1, 1])).toBe("y = 1.000x + 0.000");
    });

    it("returns a negative slope and positive intercept", () => {
        // Arrange, Act, Assert
        expect(getLineEquation([0, 3], [1, 1])).toBe("y = -2.000x + 3.000");
    });

    it("returns a zero slope for a horizontal line", () => {
        // Arrange, Act, Assert
        expect(getLineEquation([0, 4], [5, 4])).toBe("y = 0.000x + 4.000");
    });

    it("treats x values within the tolerance as a vertical line", () => {
        // Arrange, Act, Assert
        expect(getLineEquation([2, 0], [2 + 1e-12, 5])).toBe("x = 2.000");
    });
});

describe("getLineIntersection", () => {
    it("returns the crossing point of two intersecting lines", () => {
        // Arrange, Act
        const result = getLineIntersection(
            [
                [0, 0],
                [2, 2],
            ],
            [
                [0, 2],
                [2, 0],
            ],
        );

        // Assert
        expect(result).toEqual([1, 1]);
    });

    it("returns the origin for the two axes", () => {
        // Arrange, Act
        const result = getLineIntersection(
            [
                [-1, 0],
                [1, 0],
            ],
            [
                [0, -1],
                [0, 1],
            ],
        );

        // Assert
        expect(result).toEqual([0, 0]);
    });

    it("returns null for parallel lines", () => {
        // Arrange, Act
        const result = getLineIntersection(
            [
                [0, 0],
                [1, 1],
            ],
            [
                [0, 1],
                [1, 2],
            ],
        );

        // Assert
        expect(result).toBeNull();
    });

    it("returns null for two copies of the same line", () => {
        // Arrange, Act: the determinant is zero, so this is reported as
        // parallel even though the lines coincide everywhere
        const result = getLineIntersection(
            [
                [0, 0],
                [1, 1],
            ],
            [
                [0, 0],
                [1, 1],
            ],
        );

        // Assert
        expect(result).toBeNull();
    });

    it("returns a point beyond the given segments' ends", () => {
        // Arrange, Act: the lines are treated as infinite, not as segments
        const result = getLineIntersection(
            [
                [0, 0],
                [1, 0],
            ],
            [
                [5, 1],
                [5, 2],
            ],
        );

        // Assert
        expect(result?.[0]).toBe(5);
        expect(result?.[1]).toBeCloseTo(0);
    });
});

describe("getLineIntersectionString", () => {
    it("describes the intersection point to three decimal places", () => {
        // Arrange, Act
        const result = getLineIntersectionString(
            [
                [0, 0],
                [2, 2],
            ],
            [
                [0, 2],
                [2, 0],
            ],
        );

        // Assert
        expect(result).toBe("Intersection: (1.000, 1.000)");
    });

    it("reports parallel lines instead of a point", () => {
        // Arrange, Act
        const result = getLineIntersectionString(
            [
                [0, 0],
                [1, 1],
            ],
            [
                [0, 1],
                [1, 2],
            ],
        );

        // Assert
        expect(result).toBe("Lines are parallel");
    });
});
