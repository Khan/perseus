import {
    boxContainsPoint,
    boxToCircleGap,
    boxToPointDistance,
    clampToBox,
    inset,
    overlapArea,
} from "./box";

import type {Box} from "./box";
import type {Interval} from "@khanacademy/perseus-core";
import type {vec} from "mafs";

describe("clampToBox", () => {
    const box: Box = [
        [0, 10],
        [0, 10],
    ];

    it("returns the point unchanged when it is inside the box", () => {
        // Arrange, Act
        const result = clampToBox(box, [3, 7]);

        // Assert
        expect(result).toEqual([3, 7]);
    });

    it("returns the point unchanged when it lies on the box's edges", () => {
        // Arrange, Act
        const result = clampToBox(box, [0, 10]);

        // Assert
        expect(result).toEqual([0, 10]);
    });

    it.each<[string, vec.Vector2, vec.Vector2]>([
        ["below the box's x range", [-5, 5], [0, 5]],
        ["above the box's x range", [15, 5], [10, 5]],
        ["below the box's y range", [5, -5], [5, 0]],
        ["above the box's y range", [5, 15], [5, 10]],
    ])("clamps a point %s", (_, point, expected) => {
        // Arrange, Act
        const result = clampToBox(box, point);

        // Assert
        expect(result).toEqual(expected);
    });

    it("clamps both coordinates when the point is past a corner", () => {
        // Arrange, Act
        const result = clampToBox(box, [-5, 15]);

        // Assert
        expect(result).toEqual([0, 10]);
    });

    it("does not mutate the given point", () => {
        // Arrange
        const point: vec.Vector2 = [-5, 15];

        // Act
        clampToBox(box, point);

        // Assert
        expect(point).toEqual([-5, 15]);
    });
});

describe("inset", () => {
    it("does nothing given amount [0, 0]", () => {
        const box: Box = [
            [1, 2],
            [3, 4],
        ];
        expect(inset([0, 0], box)).toEqual([
            [1, 2],
            [3, 4],
        ]);
    });

    it("does not mutate the given box", () => {
        const box: Box = [
            [0, 9],
            [1, 10],
        ];
        inset([1, 1], box);
        expect(box).toEqual([
            [0, 9],
            [1, 10],
        ]);
    });

    it("shrinks the box horizontally", () => {
        const box: Box = [
            [0, 9],
            [1, 10],
        ];
        expect(inset([1, 0], box)).toEqual([
            [1, 8],
            [1, 10],
        ]);
    });

    it("shrinks the box vertically", () => {
        const box: Box = [
            [0, 9],
            [1, 10],
        ];
        expect(inset([0, 1], box)).toEqual([
            [0, 9],
            [2, 9],
        ]);
    });

    it("shrinks in both dimensions", () => {
        const box: Box = [
            [0, 9],
            [1, 10],
        ];
        expect(inset([1, 1], box)).toEqual([
            [1, 8],
            [2, 9],
        ]);
    });

    it("expands the box given a negative amount", () => {
        const box: Box = [
            [0, 9],
            [1, 10],
        ];
        expect(inset([-1, -1], box)).toEqual([
            [-1, 10],
            [0, 11],
        ]);
    });

    it("does not create an invalid box if the amount is too big", () => {
        const box: Box = [
            [0, 1],
            [0, 1],
        ];
        expect(inset([9, 9], box)).toEqual([
            [0.5, 0.5],
            [0.5, 0.5],
        ]);
    });
});

describe("boxContainsPoint", () => {
    it("returns true when the point is within the box", () => {
        const box: [Interval, Interval] = [
            [-10, 10],
            [-10, 10],
        ];
        expect(boxContainsPoint(box, [0, 0])).toBeTruthy();
    });

    it.each([
        [20, 20],
        [-20, 20],
        [-20, -20],
        [20, -20],
    ])(
        "returns false when the point [%d, %d] is outside the box",
        (pointX, pointY) => {
            const box: [Interval, Interval] = [
                [-10, 10],
                [-10, 10],
            ];
            expect(boxContainsPoint(box, [pointX, pointY])).toBeFalsy();
        },
    );
});

describe("overlapArea", () => {
    const box: Box = [
        [0, 10],
        [0, 10],
    ];

    it("returns the area of the shared region when the boxes overlap", () => {
        // Arrange
        const other: Box = [
            [8, 20],
            [6, 20],
        ];

        // Act
        const result = overlapArea(box, other);

        // Assert: a 2-wide by 4-tall overlap
        expect(result).toBe(8);
    });

    it("returns the area of the smaller box when it is contained", () => {
        // Arrange
        const inner: Box = [
            [2, 5],
            [2, 4],
        ];

        // Act
        const result = overlapArea(box, inner);

        // Assert
        expect(result).toBe(6);
    });

    it("returns the area of the box when compared with itself", () => {
        // Arrange, Act
        const result = overlapArea(box, box);

        // Assert
        expect(result).toBe(100);
    });

    it("returns zero when the boxes are separated along x only", () => {
        // Arrange
        const other: Box = [
            [20, 30],
            [0, 10],
        ];

        // Act
        const result = overlapArea(box, other);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when the boxes are separated along y only", () => {
        // Arrange
        const other: Box = [
            [0, 10],
            [20, 30],
        ];

        // Act
        const result = overlapArea(box, other);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when the boxes touch along an edge", () => {
        // Arrange
        const other: Box = [
            [10, 20],
            [0, 10],
        ];

        // Act
        const result = overlapArea(box, other);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when the boxes touch at a corner", () => {
        // Arrange
        const other: Box = [
            [10, 20],
            [10, 20],
        ];

        // Act
        const result = overlapArea(box, other);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when a box has no width", () => {
        // Arrange
        const flat: Box = [
            [5, 5],
            [0, 10],
        ];

        // Act
        const result = overlapArea(box, flat);

        // Assert
        expect(result).toBe(0);
    });

    it("is symmetric in its arguments", () => {
        // Arrange
        const other: Box = [
            [8, 20],
            [6, 20],
        ];

        // Act, Assert
        expect(overlapArea(other, box)).toBe(overlapArea(box, other));
    });
});

describe("boxToPointDistance", () => {
    const box: Box = [
        [0, 10],
        [0, 10],
    ];

    it("returns zero when the point is inside the box", () => {
        // Arrange, Act
        const result = boxToPointDistance(box, [5, 5]);

        // Assert
        expect(result).toBe(0);
    });

    it("returns zero when the point lies on an edge", () => {
        // Arrange, Act
        const result = boxToPointDistance(box, [0, 5]);

        // Assert
        expect(result).toBe(0);
    });

    it.each<[string, vec.Vector2, number]>([
        ["left of", [-4, 5], 4],
        ["right of", [14, 5], 4],
        ["below", [5, -4], 4],
        ["above", [5, 14], 4],
    ])(
        "returns the distance to the nearest edge for a point %s the box",
        (_, point, expected) => {
            // Arrange, Act
            const result = boxToPointDistance(box, point);

            // Assert
            expect(result).toBe(expected);
        },
    );

    it("returns the diagonal distance for a point past a corner", () => {
        // Arrange, Act: 3 left of the box and 4 below it
        const result = boxToPointDistance(box, [-3, -4]);

        // Assert
        expect(result).toBe(5);
    });
});

describe("boxToCircleGap", () => {
    const box: Box = [
        [0, 10],
        [0, 10],
    ];

    it("returns a positive gap when the circle is clear of the box", () => {
        // Arrange, Act: centre 10 to the right of the box's edge
        const result = boxToCircleGap(box, [20, 5], 4);

        // Assert
        expect(result).toBe(6);
    });

    it("returns zero when the circle is tangent to the box", () => {
        // Arrange, Act
        const result = boxToCircleGap(box, [20, 5], 10);

        // Assert
        expect(result).toBe(0);
    });

    it("returns a negative gap when the circle overlaps the box", () => {
        // Arrange, Act
        const result = boxToCircleGap(box, [20, 5], 12);

        // Assert
        expect(result).toBe(-2);
    });

    it("returns the negated radius when the center is inside the box", () => {
        // Arrange, Act
        const result = boxToCircleGap(box, [5, 5], 3);

        // Assert
        expect(result).toBe(-3);
    });

    it("measures the gap diagonally when the circle is past a corner", () => {
        // Arrange, Act: center is 3 left and 4 below the corner, so 5 away
        const result = boxToCircleGap(box, [-3, -4], 2);

        // Assert
        expect(result).toBe(3);
    });
});
