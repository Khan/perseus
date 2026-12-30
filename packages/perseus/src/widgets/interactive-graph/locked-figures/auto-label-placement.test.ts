import {pointToPixel} from "../graphs/use-transform";
import {boxToCircleGap, overlapArea, segmentToBoxDistance} from "../math";

import {
    fitOffsetWithinGraph,
    getAutoLabelPlacements,
    getCandidateCost,
    getCandidates,
    getLabelOffsetInPixels,
    getReferencePointInPixels,
    getTickZones,
    getYTickZoneWidth,
    hasTickLabels,
    perpendicularTo,
    strokeDistanceIgnoringAnchor,
} from "./auto-label-placement";

import type {
    AutoLabelGraphInfo,
    EllipseObstacle,
    LabelSize,
    LabelToPlace,
    LabelToPlacePx,
    Obstacles,
    PointObstacle,
    PointObstacleInput,
    PolygonObstacle,
    Rect,
    SegmentObstacle,
    SegmentObstacleInput,
} from "./auto-label-placement-types";
import type {Box} from "../math";
import type {Coord} from "@khanacademy/perseus-core";

/**
 * A 400x400 graph spanning -10..10 on both axes, so one graph unit is 20
 * pixels and the origin sits at pixel (200, 200).
 */
const graph: AutoLabelGraphInfo = {
    range: [
        [-10, 10],
        [-10, 10],
    ],
    width: 400,
    height: 400,
    markings: "graph",
    showAxisTicks: {x: true, y: true},
    tickStep: [1, 1],
};

const size: LabelSize = {width: 24, height: 19};

/** Distance, in pixels, from a point to the nearest corner of its label. */
const labelOffsetPx = 10;

/** How far a label's center sits from its point when nothing displaces it. */
const idealDistancePx = Math.hypot(
    labelOffsetPx / Math.SQRT2 + size.width / 2,
    labelOffsetPx / Math.SQRT2 + size.height / 2,
);

/** The pixel a graph coordinate maps to on `graph`. */
function toPixel(coord: Coord): [number, number] {
    return [200 + coord[0] * 20, 200 - coord[1] * 20];
}

function label(
    key: string,
    anchorCoord: Coord,
    extra: Partial<LabelToPlace> = {},
): LabelToPlace {
    return {key, anchorCoord, size, ...extra};
}

function segment(
    from: Coord,
    to: Coord,
    strokeWidth = 2,
): SegmentObstacleInput {
    return {from, to, strokeWidth};
}

/** Where a placed label's box sits, as [left, top, right, bottom] in pixels. */
function boxOf(
    placements: ReadonlyMap<string, {cornerPx: [number, number]}>,
    key: string,
): [number, number, number, number] {
    const [left, top] = placements.get(key)!.cornerPx;
    return [left, top, left + size.width, top + size.height];
}

function centerOf(
    placements: ReadonlyMap<string, {cornerPx: [number, number]}>,
    key: string,
): [number, number] {
    const [left, top, right, bottom] = boxOf(placements, key);
    return [(left + right) / 2, (top + bottom) / 2];
}

/** Pixel distance between a placed label's center and a graph coordinate. */
function distanceToCoord(
    placements: ReadonlyMap<string, {cornerPx: [number, number]}>,
    key: string,
    coord: Coord,
): number {
    const [cx, cy] = centerOf(placements, key);
    const [px, py] = toPixel(coord);
    return Math.hypot(cx - px, cy - py);
}

/**
 * How far a placed label's box sits from a horizontal line, in pixels.
 * Zero when the box straddles the line.
 */
function verticalGapTo(
    placements: ReadonlyMap<string, {cornerPx: [number, number]}>,
    key: string,
    lineYPx: number,
): number {
    const [, top, , bottom] = boxOf(placements, key);
    return Math.max(top - lineYPx, 0, lineYPx - bottom);
}

/**
 * How much of a placed label's box lies inside one axis's tick zone.
 *
 * The zone for an axis is asked for on its own, so a measurement of the
 * x-axis zone never picks up the strip reserved along the y-axis.
 */
function tickZoneOverlap(
    placements: ReadonlyMap<string, {cornerPx: [number, number]}>,
    key: string,
    graphInfo: AutoLabelGraphInfo,
    axis: "x" | "y",
): number {
    const [left, top, right, bottom] = boxOf(placements, key);
    const labelBox: Box = [
        [left, right],
        [top, bottom],
    ];
    const [zone] = getTickZones({
        ...graphInfo,
        showAxisTicks: {x: axis === "x", y: axis === "y"},
    });
    if (zone == null) {
        return 0;
    }
    return overlapArea(labelBox, [
        [zone.left, zone.right],
        [zone.top, zone.bottom],
    ]);
}

function boxesOverlap(
    a: [number, number, number, number],
    b: [number, number, number, number],
): boolean {
    return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
}

describe("perpendicularTo", () => {
    // Coordinates are in pixel space, so negative y values are upward from the
    // origin of the graph.

    it.each<[string, [number, number], [number, number], [number, number]]>([
        ["points down for a rightward segment", [0, 0], [10, 0], [0, 1]],
        ["points up for a leftward segment", [10, 0], [0, 0], [0, -1]],
        ["points left for a downward segment", [0, 0], [0, 10], [-1, 0]],
        ["points right for an upward segment", [0, 10], [0, 0], [1, 0]],
    ])("%s", (_, from, to, expected) => {
        // Arrange, Act
        const result = perpendicularTo([from, to]);

        // Assert
        expect(result[0]).toBeCloseTo(expected[0], 10);
        expect(result[1]).toBeCloseTo(expected[1], 10);
    });

    it("returns a unit vector for a diagonal segment", () => {
        // Arrange, Act
        const result = perpendicularTo([
            [0, 0],
            [3, 4],
        ]);

        // Assert
        expect(Math.hypot(...result)).toBeCloseTo(1, 10);
    });

    it("points straight up when the segment has no length", () => {
        // Arrange, Act: there is no direction to turn away from, so it falls
        // back to a fixed one rather than dividing by zero.
        const result = perpendicularTo([
            [5, 5],
            [5, 5],
        ]);

        // Assert: result is a unit vector pointing straight up, so its x is
        // zero and its y is negative.
        expect(result).toEqual([0, -1]);
    });
});

describe("getReferencePointInPixels", () => {
    it.each<[string, [number, number], [number, number], [number, number]]>([
        ["at the center", [-10, 10], [-10, 10], [200, 200]],
        ["left of center", [-5, 15], [-10, 10], [100, 200]],
        ["below center", [-10, 10], [-5, 15], [200, 300]],
        ["left of and below center", [-5, 15], [-15, 5], [100, 100]],
    ])(
        "returns the origin itself when the graph shows it %s",
        (_, xRange, yRange, expected) => {
            // Arrange: an asymmetric range puts the origin somewhere other
            // than the middle of the graph, so the two possible answers are
            // distinguishable.
            const graphInfo: AutoLabelGraphInfo = {
                ...graph,
                range: [xRange, yRange],
            };

            // Act
            const result = getReferencePointInPixels(graphInfo);

            // Assert
            expect(result).toEqual(expected);
        },
    );

    it.each<[string, [number, number], [number, number]]>([
        ["off the right of the graph", [1, 11], [-10, 10]],
        ["off the top of the graph", [-10, 10], [1, 11]],
        ["off the left of the graph", [-11, -1], [-10, 10]],
        ["off the bottom of the graph", [-10, 10], [-11, -1]],
        ["on the left edge", [0, 10], [-10, 10]],
        ["on the right edge", [-10, 0], [-10, 10]],
        ["on the bottom edge", [-10, 10], [0, 10]],
        ["on the top edge", [-10, 10], [-10, 0]],
    ])(
        "returns the middle of the graph when the origin sits %s",
        (_, xRange, yRange) => {
            // Arrange: an origin on an edge is no more a center than one off
            // the graph entirely, so both fall back the same way.
            const graphInfo: AutoLabelGraphInfo = {
                ...graph,
                range: [xRange, yRange],
            };

            // Act
            const result = getReferencePointInPixels(graphInfo);

            // Assert
            expect(result).toEqual([200, 200]);
        },
    );
});

describe("getLabelOffsetInPixels", () => {
    it.each<[string, [number, number], "left" | "right", "up" | "down"]>([
        ["up and right", [300, 100], "right", "up"],
        ["up and left", [100, 100], "left", "up"],
        ["down and left", [100, 300], "left", "down"],
        ["down and right", [300, 300], "right", "down"],
    ])(
        "offsets %s for a point in that direction from the reference",
        (_, pointPx, horizontally, vertically) => {
            // Arrange, Act
            const [dx, dy] = getLabelOffsetInPixels(pointPx, [200, 200]);

            // Assert: pixel y grows downward, so "up" is a negative dy.
            expect(vertically === "up" ? dy < 0 : dy > 0).toBe(true);
            expect(horizontally === "right" ? dx > 0 : dx < 0).toBe(true);
        },
    );

    it("offsets by one step whatever direction the point lies in", () => {
        // Arrange
        const directions: Array<[number, number]> = [
            [300, 100],
            [100, 100],
            [100, 300],
            [300, 300],
            [200, 100],
            [320, 200],
        ];

        // Act, Assert
        for (const pointPx of directions) {
            const offset = getLabelOffsetInPixels(pointPx, [200, 200]);
            expect(Math.hypot(...offset)).toBeCloseTo(10, 10);
        }
    });

    it("offsets up and to the right for a point on the reference", () => {
        // Arrange, Act: there is no direction to follow, so it picks the one
        // clear of the tick numbers on both axes.
        const [dx, dy] = getLabelOffsetInPixels([200, 200], [200, 200]);

        // Assert
        expect(dx).toBeGreaterThan(0);
        expect(dy).toBeLessThan(0);
        expect(Math.hypot(dx, dy)).toBeCloseTo(10, 10);
    });
});

describe("fitOffsetWithinGraph", () => {
    it("leaves an offset alone when the label already fits", () => {
        // Arrange, Act
        const result = fitOffsetWithinGraph([200, 200], [10, -10], size, graph);

        // Assert
        expect(result).toEqual([10, -10]);
    });

    it.each<[string, [number, number], [number, number], [number, number]]>([
        ["the right edge", [390, 200], [10, -10], [-10, -10]],
        ["the left edge", [10, 200], [-10, -10], [10, -10]],
        ["the top edge", [200, 5], [10, -10], [10, 10]],
        ["the bottom edge", [200, 395], [10, 10], [10, -10]],
    ])(
        "mirrors the offset that would push the label past %s",
        (_, pointPx, offsetPx, expected) => {
            // Arrange, Act
            const result = fitOffsetWithinGraph(pointPx, offsetPx, size, graph);

            // Assert
            expect(result).toEqual(expected);
        },
    );

    it("mirrors both axes for a point in a corner", () => {
        // Arrange, Act: each axis is decided on its own, so a corner flips
        // both.
        const result = fitOffsetWithinGraph([390, 5], [10, -10], size, graph);

        // Assert
        expect(result).toEqual([-10, 10]);
    });

    it("leaves the offset alone when the label fits on neither side", () => {
        // Arrange: a label wider than the graph has nowhere better to go.
        const hugeLabel: LabelSize = {width: 500, height: 19};

        // Act
        const result = fitOffsetWithinGraph(
            [200, 200],
            [10, -10],
            hugeLabel,
            graph,
        );

        // Assert
        expect(result).toEqual([10, -10]);
    });
});

describe("hasTickLabels", () => {
    it.each<[string, AutoLabelGraphInfo["markings"]]>([
        ["a graph with axes and grid lines", "graph"],
        ["a graph with axes only", "axes"],
    ])("reports tick labels on %s", (_, markings) => {
        // Arrange, Act
        const result = hasTickLabels({...graph, markings}, "x");

        // Assert
        expect(result).toBe(true);
    });

    it.each<[string, AutoLabelGraphInfo["markings"]]>([
        ["a graph with grid lines only", "grid"],
        ["a graph with no markings", "none"],
    ])("reports NO tick labels on %s", (_, markings) => {
        // Arrange, Act
        const result = hasTickLabels({...graph, markings}, "x");

        // Assert
        expect(result).toBe(false);
    });

    it.each<["x" | "y", boolean, boolean]>([
        ["x", true, true],
        ["x", false, false],
        ["y", true, true],
        ["y", false, false],
    ])("follows the %s axis flag when it is %s", (axis, flag, expected) => {
        // Arrange
        const graphInfo: AutoLabelGraphInfo = {
            ...graph,
            showAxisTicks: {x: false, y: false, [axis]: flag},
        };

        // Act
        const result = hasTickLabels(graphInfo, axis);

        // Assert
        expect(result).toBe(expected);
    });

    it("reports no ticks when the flags are missing entirely", () => {
        // Arrange, Act
        const result = hasTickLabels({...graph, showAxisTicks: undefined}, "x");

        // Assert
        expect(result).toBe(false);
    });
});

describe("getYTickZoneWidth", () => {
    it("reserves the base width for a single positive digit", () => {
        // Arrange: nothing negative and nothing longer than one digit.
        const graphInfo: AutoLabelGraphInfo = {
            ...graph,
            range: [
                [-10, 10],
                [0, 9],
            ],
            tickStep: [1, 1],
        };

        // Act, Assert
        expect(getYTickZoneWidth(graphInfo)).toBe(27);
    });

    it.each<[string, [number, number], number, number]>([
        ["a second digit", [0, 99], 1, 27 + 6],
        ["a third digit", [0, 999], 100, 27 + 6 + 6],
    ])("adds width for %s", (_, yRange, step, expected) => {
        // Arrange
        const graphInfo: AutoLabelGraphInfo = {
            ...graph,
            range: [[-10, 10], yRange],
            tickStep: [1, step],
        };

        // Act, Assert
        expect(getYTickZoneWidth(graphInfo)).toBe(expected);
    });

    it("adds width for a minus sign", () => {
        // Arrange: the same single digit, negative rather than positive.
        const negative: AutoLabelGraphInfo = {
            ...graph,
            range: [
                [-10, 10],
                [-9, 0],
            ],
            tickStep: [1, 1],
        };

        // Act, Assert
        expect(getYTickZoneWidth(negative)).toBe(27 + 5);
    });

    it("adds less width for a decimal point than for a digit", () => {
        // Arrange: a bound of 1.5 is three characters, two of them digits.
        // Only the range's own bounds and the outermost whole steps are
        // measured, so a fractional bound is what brings a decimal point in.
        const fractional: AutoLabelGraphInfo = {
            ...graph,
            range: [
                [-10, 10],
                [0, 1.5],
            ],
            tickStep: [1, 1],
        };

        // Act, Assert
        expect(getYTickZoneWidth(fractional)).toBe(27 + 6 + 3);
    });

    it("falls back to the range's bounds when there is no tick step", () => {
        // Arrange: without a step there is no way to know which values are
        // drawn, so the bounds stand in as the widest labels.
        const graphInfo: AutoLabelGraphInfo = {
            ...graph,
            range: [
                [-10, 10],
                [-100, 100],
            ],
            tickStep: undefined,
        };

        // Act, Assert: three digits and a minus sign.
        expect(getYTickZoneWidth(graphInfo)).toBe(27 + 6 + 6 + 5);
    });
});

describe("getTickZones", () => {
    it("returns a zone for each axis showing ticks", () => {
        // Arrange, Act
        const zones = getTickZones(graph);

        // Assert
        expect(zones).toHaveLength(2);
    });

    it("returns no zones when the graph draws no tick labels", () => {
        // Arrange, Act
        const zones = getTickZones({...graph, markings: "none"});

        // Assert
        expect(zones).toHaveLength(0);
    });

    it("spans the graph's full width below the x-axis", () => {
        // Arrange, Act
        const [xZone] = getTickZones({
            ...graph,
            showAxisTicks: {x: true, y: false},
        });

        // Assert: pixel y grows downward, so the numbers sit below the axis.
        expect(xZone.left).toBe(0);
        expect(xZone.right).toBe(graph.width);
        expect(xZone.top).toBeLessThan(200);
        expect(xZone.bottom).toBeGreaterThan(200);
    });

    it("spans the graph's full height left of the y-axis", () => {
        // Arrange, Act
        const [yZone] = getTickZones({
            ...graph,
            showAxisTicks: {x: false, y: true},
        });

        // Assert: the numbers are right-aligned against the axis.
        expect(yZone.top).toBe(0);
        expect(yZone.bottom).toBe(graph.height);
        expect(yZone.left).toBeLessThan(200);
        expect(yZone.right).toBeGreaterThan(200);
    });
});

describe("strokeDistanceIgnoringAnchor", () => {
    /** A label box 20px square, centered on the given pixel. */
    function boxAt(x: number, y: number): Box {
        return [
            [x - 10, x + 10],
            [y - 10, y + 10],
        ];
    }

    function segmentBetween(
        fromPx: [number, number],
        toPx: [number, number],
    ): SegmentObstacle {
        return {fromPx, toPx, strokeWidth: 2};
    }

    /** 200px of horizontal stroke, from (100, 200) to (300, 200). */
    const longLine = segmentBetween([100, 200], [300, 200]);

    /** The distance the label would read if the line were not trimmed. */
    function wholeLineDistance(segment: SegmentObstacle, box: Box): number {
        return segmentToBoxDistance([segment.fromPx, segment.toPx], box);
    }

    describe("trims the line before measuring", () => {
        it.each<[string, [number, number], Box]>([
            ["where the line starts", [100, 200], boxAt(85, 185)],
            ["where the line ends", [300, 200], boxAt(315, 185)],
        ])("when the anchor is at the end %s", (_, anchorPx, box) => {
            // Arrange, Act: a label radiating outward from an endpoint
            // lands off the end of its own line, where a trim is measurable.
            const result = strokeDistanceIgnoringAnchor(
                longLine,
                box,
                anchorPx,
            );

            // Assert: the trimmed line starts further from the label than
            // the whole line does.
            expect(result).toBeGreaterThan(wholeLineDistance(longLine, box));
        });
    });

    describe("does NOT trim the line", () => {
        it("when the anchor sits partway along it", () => {
            // Arrange: stroke runs past this anchor in both directions, so
            // there is no end to trim. The label sits off the line's start,
            // where a trim would be measurable if one were taken.
            const box = boxAt(85, 185);

            // Act
            const result = strokeDistanceIgnoringAnchor(
                longLine,
                box,
                [200, 200],
            );

            // Assert
            expect(result).toBe(wholeLineDistance(longLine, box));
        });

        it.each<[string, [number, number]]>([
            ["exactly one offset step long", [110, 200]],
            ["shorter than one offset step", [105, 200]],
            ["of no length at all", [100, 200]],
        ])("when the line is %s", (_, toPx) => {
            // Arrange: there is not enough line to trim a whole step from.
            const shortLine = segmentBetween([100, 200], toPx);
            const box = boxAt(85, 185);

            // Act
            const result = strokeDistanceIgnoringAnchor(
                shortLine,
                box,
                [100, 200],
            );

            // Assert
            expect(result).toBe(wholeLineDistance(shortLine, box));
        });
    });
});

describe("getCandidates", () => {
    const pointLabel: LabelToPlacePx = {
        key: "a",
        size,
        anchorPx: [300, 100],
    };

    /** The 8 compass directions at each of 4 radius scales. */
    const radialCandidateCount = 32;

    it("generates a preferred position and the radial alternatives", () => {
        // Arrange, Act
        const candidates = getCandidates(
            pointLabel,
            [200, 200],
            graph,
            undefined,
        );

        // Assert
        expect(candidates).toHaveLength(radialCandidateCount + 1);
    });

    it("puts the preferred position first, along the ideal line", () => {
        // Arrange, Act
        const [preferred] = getCandidates(
            pointLabel,
            [200, 200],
            graph,
            undefined,
        );

        // Assert: up and to the right of its point, since the point sits up
        // and to the right of the reference.
        expect(preferred.rect.left).toBeGreaterThan(300);
        expect(preferred.rect.top).toBeLessThan(100);
    });

    /** A horizontal stroke at pixel y = 200, too short to slide along. */
    const shortOwnerSegment: SegmentObstacle = {
        fromPx: [180, 200],
        toPx: [220, 200],
        strokeWidth: 2,
    };

    const lineLabel: LabelToPlacePx = {
        key: "line",
        size,
        anchorPx: [200, 200],
    };

    it("generates two preferred positions for a line and the radial alternatives", () => {
        // Arrange, Act
        const candidates = getCandidates(
            lineLabel,
            [200, 300],
            graph,
            shortOwnerSegment,
        );

        // Assert
        expect(candidates).toHaveLength(radialCandidateCount + 2);
    });

    it("puts one preferred position on each side of the line", () => {
        // Arrange, Act: the reference sits below the stroke, so the side
        // facing away from it comes first.
        const [awayFromReference, towardReference] = getCandidates(
            lineLabel,
            [200, 300],
            graph,
            shortOwnerSegment,
        );

        // Assert: the stroke runs along pixel y = 200, with one position
        // wholly above it and the other wholly below.
        expect(awayFromReference.rect.bottom).toBeLessThan(200);
        expect(towardReference.rect.top).toBeGreaterThan(200);
    });

    it("generates additional positions when a line is long enough", () => {
        // Arrange: 200px long, comfortably over the threshold.
        const ownerSegment: SegmentObstacle = {
            fromPx: [100, 200],
            toPx: [300, 200],
            strokeWidth: 2,
        };
        const lineLabel: LabelToPlacePx = {
            key: "line",
            size,
            anchorPx: [200, 200],
        };

        // Act
        const candidates = getCandidates(
            lineLabel,
            [200, 300],
            graph,
            ownerSegment,
        );

        // Assert: both sides at the midpoint, plus both sides at each of two
        // positions along the line.
        expect(candidates).toHaveLength(radialCandidateCount + 6);

        // The perpendicular positions come first, in pairs: one above the
        // stroke and one below it, at each of three points along the line.
        const [
            aboveMiddle,
            belowMiddle,
            aboveNearStart,
            belowNearStart,
            aboveNearEnd,
            belowNearEnd,
        ] = candidates;

        // Since the segment tested is horizontal, we only need to test the
        // x-coordinate to confirm that the positions differ.
        expect(aboveNearStart.rect.left).toBeLessThan(aboveMiddle.rect.left);
        expect(belowNearStart.rect.left).toBeLessThan(belowMiddle.rect.left);
        expect(aboveNearEnd.rect.left).toBeGreaterThan(aboveMiddle.rect.left);
        expect(belowNearEnd.rect.left).toBeGreaterThan(belowMiddle.rect.left);
    });
});

describe("getCandidateCost", () => {
    /**
     * The assertions compare two candidates rather than pinning a magnitude,
     * so they hold however the weights are tuned.
     */
    const noObstacles: Obstacles = {
        placedLabels: [],
        points: [],
        tickZones: [],
        segments: [],
        ellipses: [],
        polygons: [],
    };

    /** A label box 24x19, with its top-left corner at the given pixel. */
    function rectAt(left: number, top: number): Rect {
        return {
            left,
            top,
            right: left + size.width,
            bottom: top + size.height,
        };
    }

    const costedLabel: LabelToPlacePx = {
        key: "a",
        size,
        anchorPx: [200, 200],
    };

    /** Where this label would sit with nothing in its way. */
    const idealRect = rectAt(207, 174);

    function cost(
        candidateRect: Rect,
        obstacles: Obstacles = noObstacles,
    ): number {
        return getCandidateCost(
            candidateRect,
            costedLabel,
            idealRect,
            obstacles,
            graph,
        );
    }

    it("costs the ideal position nothing when nothing is in the way", () => {
        // Arrange, Act, Assert
        expect(cost(idealRect)).toBe(0);
    });

    describe("costs based upon distance from the ideal position", () => {
        it("costs more for positions further from the ideal than a nearer one", () => {
            // Arrange, Act
            const near = cost(rectAt(217, 174));
            const far = cost(rectAt(247, 174));

            // Assert
            expect(far).toBeGreaterThan(near);
        });

        it("costs the same for distances that are the same from the ideal", () => {
            // Arrange, Act: one 20px left of the ideal, one 20px right.
            const toTheLeft = cost(rectAt(187, 174));
            const toTheRight = cost(rectAt(227, 174));

            // Assert
            expect(toTheLeft).toBeCloseTo(toTheRight, 10);
        });
    });

    describe("costs based upon overlapping another label", () => {
        it("costs more than a clear label", () => {
            // Arrange: a label already placed 80px below the ideal position.
            const obstacles: Obstacles = {
                ...noObstacles,
                placedLabels: [{rect: rectAt(207, 254), size}],
            };

            // Act: both candidates sit 60px from the ideal, one of them onto
            // the placed label, so only the overlap separates them.
            const overlapping = cost(rectAt(207, 234), obstacles);
            const clear = cost(rectAt(207, 114), obstacles);

            // Assert
            expect(overlapping).toBeGreaterThan(clear);
        });

        it("costs more when it overlaps more", () => {
            // Arrange: one placed label to each side of the ideal position,
            // the right-hand one closer in than the left.
            const obstacles: Obstacles = {
                ...noObstacles,
                placedLabels: [
                    {rect: rectAt(133, 174), size},
                    {rect: rectAt(253, 174), size},
                ],
            };

            // Act: two candidates mirrored about the ideal, so they sit the
            // same distance from it and only their overlap differs.
            const lessOverlap = cost(rectAt(167, 174), obstacles);
            const moreOverlap = cost(rectAt(247, 174), obstacles);

            // Assert
            expect(moreOverlap).toBeGreaterThan(lessOverlap);
        });
    });

    describe("costs based upon proximity to a drawn point", () => {
        it("costs more for a position closer to an unrelated point than away from it", () => {
            // Arrange: a point 40px below the label's own anchor.
            const unrelatedPoint: PointObstacle = {
                centerPx: [200, 240],
                radiusPx: 7,
                ownerKeys: new Set<string>(),
            };
            const obstacles: Obstacles = {
                ...noObstacles,
                points: [unrelatedPoint],
            };

            // Act: equal distances from the ideal, one toward the
            // unrelated point.
            const towardPoint = cost(rectAt(207, 214), obstacles);
            const awayFromPoint = cost(rectAt(207, 134), obstacles);

            // Assert
            expect(towardPoint).toBeGreaterThan(awayFromPoint);
        });

        it("costs nothing extra for a position beside the point the label names", () => {
            // Arrange: a point close enough to the candidate that an
            // unrelated one would be penalized, but named by this label.
            const namedPoint: PointObstacle = {
                centerPx: [200, 240],
                radiusPx: 7,
                ownerKeys: new Set([costedLabel.key]),
            };
            const candidateRect = rectAt(207, 214);

            // Act, Assert: the same as if the point were not there at all.
            expect(
                cost(candidateRect, {...noObstacles, points: [namedPoint]}),
            ).toBe(cost(candidateRect));
        });
    });

    describe("costs based upon covering axis tick numbers", () => {
        it("costs more when overlapping a tick zone than when clear of it", () => {
            // Arrange: a band across the graph, below the label's anchor.
            const obstacles: Obstacles = {
                ...noObstacles,
                tickZones: [
                    {left: 0, top: 210, right: graph.width, bottom: 240},
                ],
            };

            // Act: equal distances from the ideal, one into the band.
            const overZone = cost(rectAt(207, 214), obstacles);
            const clear = cost(rectAt(207, 134), obstacles);

            // Assert
            expect(overZone).toBeGreaterThan(clear);
        });

        it("costs more when it covers more of a tick zone", () => {
            // Arrange: a shallow band above the ideal position and a deep one
            // below it, so two mirrored candidates cover different amounts.
            const shallowZone: Rect = {
                left: 0,
                top: 148,
                right: graph.width,
                bottom: 153,
            };
            const deepZone: Rect = {
                left: 0,
                top: 214,
                right: graph.width,
                bottom: 233,
            };
            const obstacles: Obstacles = {
                ...noObstacles,
                tickZones: [shallowZone, deepZone],
            };

            // Act: both candidates sit the same distance from the ideal, so
            // only how much of a zone they cover differs.
            const coversLess = cost(rectAt(207, 134), obstacles);
            const coversMore = cost(rectAt(207, 214), obstacles);

            // Assert
            expect(coversMore).toBeGreaterThan(coversLess);
        });
    });

    describe("costs based upon proximity to a drawn line", () => {
        it("costs more for a position closer to an unrelated line than away from it", () => {
            // Arrange: a horizontal stroke below the label's anchor.
            const stroke: SegmentObstacle = {
                fromPx: [0, 240],
                toPx: [400, 240],
                strokeWidth: 2,
            };
            const obstacles: Obstacles = {...noObstacles, segments: [stroke]};

            // Act: equal distances from the ideal, one toward the stroke.
            const nearStroke = cost(rectAt(207, 214), obstacles);
            const awayFromStroke = cost(rectAt(207, 134), obstacles);

            // Assert
            expect(nearStroke).toBeGreaterThan(awayFromStroke);
        });

        it("costs less for a position beside its own line than it does beside an unrelated one", () => {
            // Arrange: the same stroke, once owned by this label's line and
            // once belonging to some other figure.
            const source: SegmentObstacleInput = {
                from: [-10, -2],
                to: [10, -2],
                strokeWidth: 2,
            };
            const ownLine: SegmentObstacle = {
                fromPx: [0, 240],
                toPx: [400, 240],
                strokeWidth: 2,
                source,
            };
            const otherLine: SegmentObstacle = {
                fromPx: [0, 240],
                toPx: [400, 240],
                strokeWidth: 2,
            };
            const labelOnItsOwnLine: LabelToPlacePx = {
                ...costedLabel,
                anchorPx: [200, 240],
                ownerSegment: source,
            };
            const candidateRect = rectAt(207, 214);

            // Act
            const besideOwnLine = getCandidateCost(
                candidateRect,
                labelOnItsOwnLine,
                idealRect,
                {...noObstacles, segments: [ownLine]},
                graph,
            );
            const besideAnotherLine = getCandidateCost(
                candidateRect,
                labelOnItsOwnLine,
                idealRect,
                {...noObstacles, segments: [otherLine]},
                graph,
            );

            // Assert: a label is meant to sit beside the line it names, so it
            // only has to clear that stroke rather than keep full clearance.
            expect(besideOwnLine).toBeLessThan(besideAnotherLine);
        });
    });

    describe("costs based upon running off the graph", () => {
        it("costs more when a position is hanging off the edge than when inside", () => {
            // Arrange, Act: both are the same distance from the ideal.
            const offTheEdge = cost(rectAt(390, 174));
            const inside = cost(rectAt(24, 174));

            // Assert
            expect(offTheEdge).toBeGreaterThan(inside);
        });

        it("costs more for a position further off the edge than for one barely off", () => {
            // Arrange, Act
            const barelyOff = cost(rectAt(390, 174));
            const furtherOff = cost(rectAt(398, 174));

            // Assert
            expect(furtherOff).toBeGreaterThan(barelyOff);
        });
    });

    describe("costs based upon overlapping a drawn ellipse", () => {
        /** Below the label's anchor, 120 across and 80 tall. */
        const drawnEllipse: EllipseObstacle = {
            center: [200, 300],
            xAxis: [60, 0],
            yAxis: [0, 40],
            strokeWidth: 2,
        };
        const obstacles: Obstacles = {
            ...noObstacles,
            ellipses: [drawnEllipse],
        };

        it("costs more for a position inside the ellipse than clear of it", () => {
            // Arrange, Act: two candidates mirrored about the ideal position,
            // so they sit the same distance from it and only one is inside.
            const inside = cost(rectAt(207, 270), obstacles);
            const clear = cost(rectAt(207, 78), obstacles);

            // Assert
            expect(inside).toBeGreaterThan(clear);
        });

        it("costs more the further inside the ellipse a position sits", () => {
            // Arrange: wide enough that both candidates land inside it, at
            // different depths.
            const wideEllipse: EllipseObstacle = {
                center: [180, 305],
                xAxis: [150, 0],
                yAxis: [0, 60],
                strokeWidth: 2,
            };
            const wideObstacles: Obstacles = {
                ...noObstacles,
                ellipses: [wideEllipse],
            };

            // Act: mirrored about the ideal position, so deviation cancels
            // and only the depth inside differs.
            const deepInside = cost(rectAt(127, 290), wideObstacles);
            const shallowInside = cost(rectAt(287, 290), wideObstacles);

            // Assert
            expect(deepInside).toBeGreaterThan(shallowInside);
        });

        it("costs more when clear, but too close, than when well clear", () => {
            // Arrange, Act: mirrored about the ideal position, so deviation
            // cancels. The nearer one sits outside the ellipse but closer to
            // the outline than the label's own clearance allows.
            const crowdingOutline = cost(rectAt(207, 234), obstacles);
            const wellClear = cost(rectAt(207, 114), obstacles);

            // Assert
            expect(crowdingOutline).toBeGreaterThan(wellClear);
        });

        it("costs more to crowd a thickly drawn outline than a thin one", () => {
            // Arrange: the same ellipse twice, differing only in how thickly
            // its outline is drawn. The stroke straddles the outline, so half
            // of it adds to the clearance a label has to keep.
            const thicklyDrawn: Obstacles = {
                ...noObstacles,
                ellipses: [{...drawnEllipse, strokeWidth: 20}],
            };

            // Act
            const candidateRect = rectAt(207, 234);
            const nearThickOutline = cost(candidateRect, thicklyDrawn);
            const nearThinOutline = cost(candidateRect, obstacles);

            // Assert
            expect(nearThickOutline).toBeGreaterThan(nearThinOutline);
        });

        it("costs nothing extra when the label's point is within the ellipse", () => {
            // Arrange: the anchor sits inside the ellipse, so the label stays
            // in with it rather than being stranded away from what it names.
            const enclosedLabel: LabelToPlacePx = {
                ...costedLabel,
                anchorPx: [200, 300],
            };
            const candidateRect = rectAt(188, 290);
            const enclosedIdealRect = rectAt(207, 274);

            // Act
            const withEllipse = getCandidateCost(
                candidateRect,
                enclosedLabel,
                enclosedIdealRect,
                obstacles,
                graph,
            );
            const withoutEllipse = getCandidateCost(
                candidateRect,
                enclosedLabel,
                enclosedIdealRect,
                noObstacles,
                graph,
            );

            // Assert: the same as if the ellipse were not there at all.
            expect(withEllipse).toBe(withoutEllipse);
        });
    });

    describe("costs based upon overlapping a drawn polygon", () => {
        /** A 100-pixel square below the label's anchor. */
        const drawnPolygon: PolygonObstacle = {
            pointsPx: [
                [150, 250],
                [250, 250],
                [250, 350],
                [150, 350],
            ],
        };
        const obstacles: Obstacles = {
            ...noObstacles,
            polygons: [drawnPolygon],
        };

        it("costs more for a position inside the polygon than clear of it", () => {
            // Arrange, Act: two candidates mirrored about the ideal position,
            // so they sit the same distance from it and only one is inside.
            const inside = cost(rectAt(207, 270), obstacles);
            const clear = cost(rectAt(207, 78), obstacles);

            // Assert
            expect(inside).toBeGreaterThan(clear);
        });

        it("costs more the further inside the polygon a position sits", () => {
            // Arrange: wide enough that both candidates land inside it, at
            // different depths.
            const widePolygon: PolygonObstacle = {
                pointsPx: [
                    [60, 250],
                    [330, 250],
                    [330, 360],
                    [60, 360],
                ],
            };
            const wideObstacles: Obstacles = {
                ...noObstacles,
                polygons: [widePolygon],
            };

            // Act: mirrored about the ideal position, so deviation cancels
            // and only the depth inside differs.
            const deepInside = cost(rectAt(127, 290), wideObstacles);
            const shallowInside = cost(rectAt(287, 290), wideObstacles);

            // Assert
            expect(deepInside).toBeGreaterThan(shallowInside);
        });

        it("costs nothing extra when the label's point is within the polygon", () => {
            // Arrange: the anchor sits inside the polygon, so the label stays
            // in with it rather than being stranded away from what it names.
            const enclosedLabel: LabelToPlacePx = {
                ...costedLabel,
                anchorPx: [200, 300],
            };
            const candidateRect = rectAt(188, 290);
            const enclosedIdealRect = rectAt(207, 274);

            // Act
            const withPolygon = getCandidateCost(
                candidateRect,
                enclosedLabel,
                enclosedIdealRect,
                obstacles,
                graph,
            );
            const withoutPolygon = getCandidateCost(
                candidateRect,
                enclosedLabel,
                enclosedIdealRect,
                noObstacles,
                graph,
            );

            // Assert: the same as if the polygon were not there at all.
            expect(withPolygon).toBe(withoutPolygon);
        });
    });
});

describe("getAutoLabelPlacements", () => {
    it("returns one placement per label, keyed by the label's key", () => {
        // Arrange
        const labels = [
            label("first", [1, 1]),
            label("second", [-3, 4]),
            label("third", [5, -5]),
        ];

        // Act
        const placements = getAutoLabelPlacements(labels, graph);

        // Assert
        expect([...placements.keys()].sort()).toEqual([
            "first",
            "second",
            "third",
        ]);
    });

    it("returns an empty map when given no labels", () => {
        // Arrange, Act
        const placements = getAutoLabelPlacements([], graph);

        // Assert
        expect(placements.size).toBe(0);
    });

    /**
     * A graph is sized all at once, so in practice both dimensions are zero
     * together, before layout has measured it. However, each dimension is
     * tested separately, so these cover one dimension at a time as well.
     */
    describe("when a graph dimension is zero", () => {
        it("label placements are still generated", () => {
            // Arrange
            const labels = [label("a", [1, 1]), label("b", [2, 2])];

            // Act
            const placements = getAutoLabelPlacements(labels, {
                ...graph,
                width: 0,
                height: 0,
            });

            // Assert
            expect(placements.size).toBe(2);
        });

        it("places every label at the same pixel when both dimensions are zero", () => {
            // Arrange
            const labels = [label("a", [3, -2]), label("b", [-5, 5])];

            // Act
            const placements = getAutoLabelPlacements(labels, {
                ...graph,
                width: 0,
                height: 0,
            });

            // Assert: with no size on either axis every coordinate collapses
            // to the same pixel, and no offset is applied on top of it.
            expect(placements.get("a")?.cornerPx).toEqual([0, 0]);
            expect(placements.get("b")?.cornerPx).toEqual([0, 0]);
        });

        it.each<[string, Partial<AutoLabelGraphInfo>, 0 | 1, number]>([
            // The anchor is [3, -2], and pixel y grows downward.
            ["height", {height: 0}, 0, 200 + 3 * 20],
            ["width", {width: 0}, 1, 200 + 2 * 20],
        ])(
            "maps coordinates normally along the other axis when only the %s is zero",
            (_, zeroedDimension, survivingAxis, expected) => {
                // Arrange
                const labels = [label("a", [3, -2])];

                // Act
                const placements = getAutoLabelPlacements(labels, {
                    ...graph,
                    ...zeroedDimension,
                });

                // Assert
                expect(placements.get("a")?.cornerPx[survivingAxis]).toBe(
                    expected,
                );
            },
        );
    });

    describe("placing a label relative to its point", () => {
        it("puts an unobstructed label one offset step from its point", () => {
            // Arrange
            const labels = [label("a", [5, 5])];

            // Act
            const placements = getAutoLabelPlacements(labels, graph);

            // Assert
            expect(distanceToCoord(placements, "a", [5, 5])).toBeCloseTo(
                idealDistancePx,
                10,
            );
        });

        it.each<[string, Coord, "left" | "right", "above" | "below"]>([
            ["up and right", [4, 4], "right", "above"],
            ["up and left", [-4, 4], "left", "above"],
            ["down and left", [-4, -4], "left", "below"],
            ["down and right", [4, -4], "right", "below"],
        ])(
            "places a label %s of a point in that quadrant, away from the origin",
            (_, coord, horizontally, vertically) => {
                // Arrange
                const labels = [label("a", coord)];
                const [px, py] = toPixel(coord);

                // Act
                const placements = getAutoLabelPlacements(labels, graph);

                // Assert
                const [cx, cy] = centerOf(placements, "a");
                expect(horizontally === "right" ? cx > px : cx < px).toBe(true);
                // Pixel y grows downward, so "above" is a smaller y.
                expect(vertically === "above" ? cy < py : cy > py).toBe(true);
            },
        );

        it.each<[string, Coord, "left" | "right", "above" | "below"]>([
            ["top right", [9.8, 9.8], "left", "below"],
            ["top left", [-9.8, 9.8], "right", "below"],
            ["bottom left", [-9.8, -9.8], "right", "above"],
            ["bottom right", [9.8, -9.8], "left", "above"],
        ])(
            "turns a label back inside the graph at the %s corner",
            (_, coord, horizontally, vertically) => {
                // Arrange
                const labels = [label("a", coord)];
                const [px, py] = toPixel(coord);

                // Act
                const placements = getAutoLabelPlacements(labels, graph);

                // Assert: inside the graph, and on the side of its point that
                // puts it there.
                const [left, top, right, bottom] = boxOf(placements, "a");
                expect(left).toBeGreaterThanOrEqual(0);
                expect(top).toBeGreaterThanOrEqual(0);
                expect(right).toBeLessThanOrEqual(graph.width);
                expect(bottom).toBeLessThanOrEqual(graph.height);

                const [cx, cy] = centerOf(placements, "a");
                expect(horizontally === "right" ? cx > px : cx < px).toBe(true);
                expect(vertically === "above" ? cy < py : cy > py).toBe(true);
            },
        );
    });

    describe("avoiding other labels", () => {
        it("does NOT overlap two labels whose points nearly coincide", () => {
            // Arrange
            const labels = [label("a", [0, 0]), label("b", [0.2, 0.2])];

            // Act
            const placements = getAutoLabelPlacements(labels, graph);

            // Assert
            expect(
                boxesOverlap(boxOf(placements, "a"), boxOf(placements, "b")),
            ).toBe(false);
        });

        it("does NOT overlap any pair in a cluster of labels", () => {
            // Arrange
            const keys = ["a", "b", "c", "d", "e"];
            const labels = keys.map((key, index) =>
                label(key, [(index % 3) - 1, Math.floor(index / 3) - 0.5]),
            );

            // Act
            const placements = getAutoLabelPlacements(labels, graph);

            // Assert
            for (let i = 0; i < keys.length; i++) {
                for (let j = i + 1; j < keys.length; j++) {
                    expect(
                        boxesOverlap(
                            boxOf(placements, keys[i]),
                            boxOf(placements, keys[j]),
                        ),
                    ).toBe(false);
                }
            }
        });
    });

    describe("avoiding drawn points", () => {
        it("moves a label away from an unrelated point sitting in its preferred position", () => {
            // Arrange
            const labels = [label("a", [0, 0])];
            const crowding: PointObstacleInput[] = [
                {coord: [0, 0], ownerKeys: ["a"]},
                {coord: [0.6, 0.6]},
            ];

            // Act
            const withoutCrowding = getAutoLabelPlacements(labels, graph);
            const withCrowding = getAutoLabelPlacements(
                labels,
                graph,
                [],
                crowding,
            );

            // Assert
            expect(withCrowding.get("a")?.cornerPx).not.toEqual(
                withoutCrowding.get("a")?.cornerPx,
            );
        });

        it("keeps a label beside the point it names when an obstacle is present", () => {
            // Arrange: the label owns this point, so it is not pushed away.
            const labels = [label("a", [2, 2])];
            const points: PointObstacleInput[] = [
                {coord: [2, 2], ownerKeys: ["a"]},
            ];

            // Act
            const placements = getAutoLabelPlacements(
                labels,
                graph,
                [],
                points,
            );

            // Assert: unmoved, exactly where it would sit with no point there.
            expect(distanceToCoord(placements, "a", [2, 2])).toBeCloseTo(
                idealDistancePx,
                10,
            );
        });

        it.each<[string, boolean]>([
            ["the wider mark comes first", true],
            ["the plain point comes first", false],
        ])(
            "merges coinciding obstacles, keeping the largest reserved space when %s",
            (_, widerFirst) => {
                // Arrange: a wide mark and a plain point share one coordinate,
                // beside a label that owns neither and so has to clear both.
                const crowdedCoord: Coord = [0.5, 0.5];
                const wideRadiusPx = 40;
                const crowd: PointObstacleInput[] = [
                    {coord: crowdedCoord, radiusPx: wideRadiusPx},
                    {coord: crowdedCoord},
                ];
                const points: PointObstacleInput[] = [
                    {coord: [0, 0], ownerKeys: ["a"]},
                    ...(widerFirst ? crowd : [...crowd].reverse()),
                ];

                // Act
                const placements = getAutoLabelPlacements(
                    [label("a", [0, 0])],
                    graph,
                    [],
                    points,
                );

                // Assert: clear of the wider radius, not the plain point's.
                const [left, top, right, bottom] = boxOf(placements, "a");
                const labelBox: Box = [
                    [left, right],
                    [top, bottom],
                ];
                expect(
                    boxToCircleGap(
                        labelBox,
                        toPixel(crowdedCoord),
                        wideRadiusPx,
                    ),
                ).toBeGreaterThanOrEqual(0);
            },
        );
    });

    describe("avoiding drawn lines", () => {
        it.each<[string, boolean]>([
            ["it owns", true],
            ["it does NOT own", false],
        ])(
            "moves a label that overlaps a line %s to be clear of it",
            (_, ownsTheLine) => {
                // Arrange: the anchor sits close enough to the line that the
                // undisturbed label would straddle it.
                const strokeCoordY = 3;
                const drawnLine = segment(
                    [-10, strokeCoordY],
                    [10, strokeCoordY],
                );
                const strokeYPx = toPixel([0, strokeCoordY])[1];
                const labels = [
                    label("a", [0, 2.5], {
                        ...(ownsTheLine ? {ownerSegment: drawnLine} : {}),
                    }),
                ];

                // Act
                const placements = getAutoLabelPlacements(labels, graph, [
                    drawnLine,
                ]);

                // Assert: a straddling box would report no gap at all.
                expect(
                    verticalGapTo(placements, "a", strokeYPx),
                ).toBeGreaterThan(0);
            },
        );

        it("moves an unrelated label further from a line than it would otherwise sit", () => {
            // Arrange: a horizontal line at pixel y = 140, close enough to the
            // label's point that the undisturbed position nearly grazes it.
            const labels = [label("a", [0, 2.7])];
            const strokeYPx = 140;
            const segments = [segment([-10, 3], [10, 3])];

            // Act
            const withoutLine = getAutoLabelPlacements(labels, graph);
            const withLine = getAutoLabelPlacements(labels, graph, segments);

            // Assert
            expect(verticalGapTo(withLine, "a", strokeYPx)).toBeGreaterThan(
                verticalGapTo(withoutLine, "a", strokeYPx),
            );
        });

        it.each<[string, Coord, Coord, Coord]>([
            ["where the line starts", [-8, 0], [8, 0], [-8, 0]],
            ["where the line ends", [-8, 0], [8, 0], [8, 0]],
        ])("keeps a label near an endpoint %s", (_, from, to, anchorCoord) => {
            // Arrange
            const ownSegment = segment(from, to);
            const labels = [
                label("e", anchorCoord, {ownerSegment: ownSegment}),
            ];

            // Act
            const placements = getAutoLabelPlacements(labels, graph, [
                ownSegment,
            ]);

            // Assert: unmoved — a label at an endpoint radiates from its
            // point like any other, since the line it owns is not an obstacle.
            expect(distanceToCoord(placements, "e", anchorCoord)).toBeCloseTo(
                idealDistancePx,
                10,
            );
        });

        // Where the line sits, its graph y, and the side its label belongs on.
        it.each<[string, number, "above" | "below"]>([
            ["below", -3, "below"],
            ["above", 3, "above"],
        ])(
            "places a line's label on the side facing away from the graph's reference point, for a line %s it",
            (_, lineCoordY, expectedSide) => {
                // Arrange: a horizontal line either side of the origin, with
                // its label anchored at the midpoint.
                const anchorCoord: Coord = [0, lineCoordY];
                const ownSegment = segment([-6, lineCoordY], [6, lineCoordY]);
                const labels = [
                    label("p", anchorCoord, {
                        ownerSegment: ownSegment,
                        labelsTheLine: true,
                    }),
                ];

                // Act
                const placements = getAutoLabelPlacements(labels, graph, [
                    ownSegment,
                ]);

                // Assert: pixel y grows downward, so "below" is a larger y.
                const [, cy] = centerOf(placements, "p");
                const [, linePy] = toPixel(anchorCoord);
                expect(
                    expectedSide === "below" ? cy > linePy : cy < linePy,
                ).toBe(true);
            },
        );

        it("places a label for a line whose two points coincide, rather than NaN coordinates", () => {
            // Arrange: a segment with no length, so there is no perpendicular
            // direction to place the label along.
            const ownSegment = segment([2, 2], [2, 2]);
            const labels = [
                label("z", [2, 2], {
                    ownerSegment: ownSegment,
                    labelsTheLine: true,
                }),
            ];

            // Act
            const placements = getAutoLabelPlacements(labels, graph, [
                ownSegment,
            ]);

            // Assert: no calculations should produce NaN values.
            const [left, top] = placements.get("z")!.cornerPx;
            expect(Number.isFinite(left)).toBe(true);
            expect(Number.isFinite(top)).toBe(true);
        });
    });

    describe("avoiding axis tick zones", () => {
        it("ignores tick zones when the graph has no markings", () => {
            // Arrange
            const labels = [label("a", [3, 0.2])];

            // Act
            const noMarkings = getAutoLabelPlacements(labels, {
                ...graph,
                markings: "none",
            });
            const noTicks = getAutoLabelPlacements(labels, {
                ...graph,
                showAxisTicks: {x: false, y: false},
            });

            // Assert
            expect(noMarkings.get("a")?.cornerPx).toEqual(
                noTicks.get("a")?.cornerPx,
            );
        });

        it("moves a label off the x-axis tick zone when ticks are shown", () => {
            // Arrange: a point close enough above the x-axis that its label
            // would sit well inside the tick zone reserved below.
            const labels = [label("a", [3, 0.1])];

            // Act
            const withTicks = getAutoLabelPlacements(labels, graph);
            const withoutTicks = getAutoLabelPlacements(labels, {
                ...graph,
                showAxisTicks: {x: false, y: false},
            });

            // Assert: clear of the zone entirely, and only because ticks
            // are shown — without them the label does sit on the zone.
            expect(tickZoneOverlap(withTicks, "a", graph, "x")).toBe(0);
            expect(
                tickZoneOverlap(withoutTicks, "a", graph, "x"),
            ).toBeGreaterThan(0);
        });
    });

    describe("graphs that do not show the origin", () => {
        const offsetGraph: AutoLabelGraphInfo = {
            ...graph,
            range: [
                [1, 11],
                [1, 11],
            ],
        };

        it.each<[string, Coord, "left" | "right", "above" | "below"]>([
            ["up and right", [9, 9], "right", "above"],
            ["down and left", [3, 3], "left", "below"],
            ["down and right", [9, 3], "right", "below"],
            ["up and left", [3, 9], "left", "above"],
        ])(
            "offsets a label %s for a point in that direction from the graph's center",
            (_, anchorCoord, horizontally, vertically) => {
                // Arrange
                const labels = [label("a", anchorCoord)];

                // Act
                const placements = getAutoLabelPlacements(labels, offsetGraph);

                // Assert
                const [cx, cy] = centerOf(placements, "a");
                const [anchorX, anchorY] = pointToPixel(
                    anchorCoord,
                    offsetGraph,
                );
                expect(
                    horizontally === "right" ? cx > anchorX : cx < anchorX,
                ).toBe(true);
                // pixel y grows downward, so "above" is a smaller y.
                expect(
                    vertically === "above" ? cy < anchorY : cy > anchorY,
                ).toBe(true);
            },
        );
    });

    describe("determinism", () => {
        it("places each label the same way however the labels are ordered", () => {
            // Arrange: close enough together that each one's placement
            // depends on where its neighbors went.
            const labels = [
                label("a", [0, 0]),
                label("b", [0.3, 0.3]),
                label("c", [0.6, 0]),
            ];

            // Act
            const forwards = getAutoLabelPlacements(labels, graph);
            const backwards = getAutoLabelPlacements(
                [...labels].reverse(),
                graph,
            );

            // Assert
            for (const {key} of labels) {
                expect(backwards.get(key)?.cornerPx).toEqual(
                    forwards.get(key)?.cornerPx,
                );
            }
        });

        it("places each label the same way when two are equally far out", () => {
            // Arrange: two labels on the same point, so they are exactly as
            // far out as each other and compete for the same space. Only the
            // tie-break on key decides which picks first.
            const labels = [label("a", [1, 1]), label("b", [1, 1])];

            // Act
            const forwards = getAutoLabelPlacements(labels, graph);
            const backwards = getAutoLabelPlacements(
                [...labels].reverse(),
                graph,
            );

            // Assert
            expect(backwards.get("a")?.cornerPx).toEqual(
                forwards.get("a")?.cornerPx,
            );
            expect(backwards.get("b")?.cornerPx).toEqual(
                forwards.get("b")?.cornerPx,
            );
        });

        it("settles a tie between equally distant labels by name order", () => {
            // Arrange
            const labels = [label("a", [1, 1]), label("b", [1, 1])];

            // Act
            const placements = getAutoLabelPlacements(labels, graph);
            const aAlone = getAutoLabelPlacements([label("a", [1, 1])], graph);

            // Assert: "a" sorts before "b", so it picks first and keeps the
            // position it would have had on its own.
            expect(placements.get("a")?.cornerPx).toEqual(
                aAlone.get("a")?.cornerPx,
            );
            expect(placements.get("b")?.cornerPx).not.toEqual(
                aAlone.get("a")?.cornerPx,
            );
        });

        it("places the outermost label first when labels compete", () => {
            // Arrange: two labels close enough to collide, one further out,
            // and where each one sits with nothing to compete against.
            const innerLabel = label("inner", [0, 0]);
            const outerLabel = label("outer", [0.4, 0.4]);
            const innerAlone = getAutoLabelPlacements([innerLabel], graph);
            const outerAlone = getAutoLabelPlacements([outerLabel], graph);

            // Act
            const placements = getAutoLabelPlacements(
                [innerLabel, outerLabel],
                graph,
            );

            // Assert: the outer label keeps the position it would have had
            // alone; the inner one is the one that gives way.
            expect(placements.get("outer")?.cornerPx).toEqual(
                outerAlone.get("outer")?.cornerPx,
            );
            expect(placements.get("inner")?.cornerPx).not.toEqual(
                innerAlone.get("inner")?.cornerPx,
            );
        });
    });
});
