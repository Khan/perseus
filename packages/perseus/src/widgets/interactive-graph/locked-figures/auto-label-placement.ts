import {vec} from "mafs";

import {pointToPixel} from "../graphs/use-transform";
import {
    boxToCircleGap,
    boxToEllipseDistance,
    boxToPointDistance,
    boxToPolygonDepth,
    inset,
    overlapArea,
    pointToEllipseDistance,
    polygonContainsPoint,
    segmentToBoxDistance,
    X,
    Y,
} from "../math";

import type {
    AutoLabelGraphInfo,
    Candidate,
    LabelPlacement,
    LabelSize,
    LabelToPlace,
    LabelToPlacePx,
    Obstacles,
    PointObstacle,
    PointObstacleInput,
    Rect,
    SegmentObstacle,
    SegmentObstacleInput,
} from "./auto-label-placement-types";
import type {Box, Segment} from "../math";
import type {GraphDimensions} from "../types";

/**
 * Distance, in pixels, from a point's center to the nearest corner of its
 * label.
 */
const LABEL_OFFSET_PX = 10;

/* NOTE ABOUT EXPORTS:
 * Callers use `getAutoLabelPlacements`; it is the only entry point this
 * module is meant to be driven through. The other exports below are here so
 * their own behavior can be tested directly — placement composes them into a
 * single scored result, which makes each one's contribution hard to pin down
 * from the outside. Treat them as internal: nothing outside this module and
 * its tests should import them.
 */

/**
 * Adjusts a label's offset so the label stays within the graph, moving it to
 * the other side of its point depending upon which graph edge is breached.
 *
 * Growing the box back from its existing corner isn't enough: that corner
 * sits only `LABEL_OFFSET_PX` from its point, so the box would cover the point
 * itself. Mirroring the offset instead puts the label on the opposite side
 * with the same gap, which keeps it clear of the point and still on the
 * ideal line through it.
 *
 * Each axis is handled separately, and only when mirroring actually helps —
 * for a label too large to fit on either side, the original placement stands.
 * Uses the label's real dimensions, so it reacts to how wide the text renders
 * rather than guessing from the point's coordinate.
 */
export function fitOffsetWithinGraph(
    pointPx: [number, number],
    offsetPx: [number, number],
    size: LabelSize,
    graphInfo: AutoLabelGraphInfo,
): [number, number] {
    let horizontalOffset = offsetPx[X];
    let verticalOffset = offsetPx[Y];

    const fitsHorizontally = (offset: number) => {
        const corner = pointPx[X] + offset;
        const left = offset < 0 ? corner - size.width : corner;
        return left >= 0 && left + size.width <= graphInfo.width;
    };

    const fitsVertically = (offset: number) => {
        const corner = pointPx[Y] + offset;
        const top = offset < 0 ? corner - size.height : corner;
        return top >= 0 && top + size.height <= graphInfo.height;
    };

    if (
        !fitsHorizontally(horizontalOffset) &&
        fitsHorizontally(-horizontalOffset)
    ) {
        horizontalOffset = -horizontalOffset;
    }
    if (!fitsVertically(verticalOffset) && fitsVertically(-verticalOffset)) {
        verticalOffset = -verticalOffset;
    }

    return [horizontalOffset, verticalOffset];
}

export function getCandidates(
    label: LabelToPlacePx,
    referencePointPx: [number, number],
    graphInfo: AutoLabelGraphInfo,
    ownerSegmentPx: SegmentObstacle | undefined,
): Candidate[] {
    // Fractions along a segment to try when a label can't sit at its midpoint.
    const slidePositions = [0.3, 0.7];
    // Multiples of `LABEL_OFFSET_PX` to try when the ideal position is blocked.
    // Each step trades proximity for room, so a label only travels as far as
    // it needs to.
    const candidateRadiusScales = [1, 1.5, 2, 3];

    const {size, anchorPx: pointPx} = label;
    const toCandidate = (offsetPx: [number, number]): Candidate => {
        // Run every candidate through the bounds check, so a position that
        // would hang off an edge is moved to the point's other side first.
        const fittedOffset = fitOffsetWithinGraph(
            pointPx,
            offsetPx,
            size,
            graphInfo,
        );
        return {rect: getLabelRect(pointPx, fittedOffset, size)};
    };

    const candidates: Candidate[] = [];

    if (ownerSegmentPx) {
        // A line label belongs beside its line, so perpendicular positions
        // come first; the radial ones below are the fallback when those are
        // taken. Prefer the side facing away from the middle of the graph.
        const {fromPx: a, toPx: b} = ownerSegmentPx;
        const midpoint: vec.Vector2 = [(a[X] + b[X]) / 2, (a[Y] + b[Y]) / 2];
        const perpendicular = perpendicularTo([a, b]);
        // Which way the perpendicular leans relative to the middle of the
        // graph. A segment pointing straight away from the reference gives no
        // preference either way, and either side reads equally well.
        const outward: 1 | -1 =
            vec.dot(perpendicular, vec.sub(midpoint, referencePointPx)) >= 0
                ? 1
                : -1;
        const sides: Array<1 | -1> = [outward, outward === 1 ? -1 : 1];

        for (const side of sides) {
            candidates.push(
                getPerpendicularCandidate(
                    ownerSegmentPx,
                    0.5,
                    side,
                    size,
                    graphInfo,
                ),
            );
        }

        const segmentLength = vec.dist(a, b);
        // Minimum on-screen length, in pixels, for sliding to be worthwhile:
        // below it the slide positions land within a label's width of each
        // other. A tuned value, not one derived from the numbers above.
        if (segmentLength > 75) {
            for (const slidePosition of slidePositions) {
                for (const side of sides) {
                    candidates.push(
                        getPerpendicularCandidate(
                            ownerSegmentPx,
                            slidePosition,
                            side,
                            size,
                            graphInfo,
                        ),
                    );
                }
            }
        }
    } else {
        candidates.push(
            toCandidate(getLabelOffsetInPixels(pointPx, referencePointPx)),
        );
    }

    /**
     * This loop generates candidates in a circle around the point,
     * radiating outward - the 8 cardinal directions, scaled to the 4 distance
     * variations of each.
     */
    for (const scale of candidateRadiusScales) {
        const distance = LABEL_OFFSET_PX * scale;

        for (const dx of [-1, 0, 1]) {
            for (const dy of [-1, 0, 1]) {
                if (dx === 0 && dy === 0) {
                    // Not a direction, so there's nothing to normalize.
                    continue;
                }
                const length = Math.hypot(dx, dy);
                candidates.push(
                    toCandidate([
                        (dx / length) * distance,
                        (dy / length) * distance,
                    ]),
                );
            }
        }
    }

    return candidates;
}

/**
 * Offset, in pixels, from a point to the nearest corner of its label.
 *
 * The label is placed along the ideal line running from the graph's
 * reference point (see `getReferencePointInPixels`) out through the point, so
 * it reads as belonging to that point and sits away from the middle of the
 * graph. The offset is a fixed distance along that line. The label is anchored
 * by the corner facing its point, so clearance doesn't depend on how wide the
 * text turns out to be once the TeX is typeset.
 *
 * A point sitting exactly on the reference has no direction to follow. It gets
 * pushed up and to the right, which is clear of the tick numbers on both axes
 * when the reference is the origin.
 */
export function getLabelOffsetInPixels(
    pointPx: [number, number],
    referencePointPx: [number, number],
): [number, number] {
    const dx = pointPx[X] - referencePointPx[X];
    const dy = pointPx[Y] - referencePointPx[Y];

    const distance = Math.hypot(dx, dy);
    if (distance === 0) {
        // Pixel y grows downward, so a negative offset places the label above.
        const diagonal = LABEL_OFFSET_PX / Math.SQRT2;
        return [diagonal, -diagonal];
    }

    return [
        (dx / distance) * LABEL_OFFSET_PX,
        (dy / distance) * LABEL_OFFSET_PX,
    ];
}

/**
 * The box a label would occupy when offset from its point by `offsetPx`.
 *
 * The offset lands on the box's corner nearest the point, and the box extends
 * away from there — so a negative offset on an axis puts the box on the
 * negative side, growing further in that direction.
 */
function getLabelRect(
    pointPx: [number, number],
    offsetPx: [number, number],
    size: LabelSize,
): Rect {
    const cornerX = pointPx[X] + offsetPx[X];
    const cornerY = pointPx[Y] + offsetPx[Y];

    const left = offsetPx[X] < 0 ? cornerX - size.width : cornerX;
    const top = offsetPx[Y] < 0 ? cornerY - size.height : cornerY;

    return {
        left,
        top,
        right: left + size.width,
        bottom: top + size.height,
    };
}

/**
 * A position beside a line: the given fraction of the way along it, offset
 * perpendicular to it on the given `side`.
 *
 * Used for the label that names a line, which belongs next to the stroke
 * rather than radiating out of the middle of the graph the way a point's label
 * does.
 */
function getPerpendicularCandidate(
    segmentPx: SegmentObstacle,
    positionAlongSegment: number,
    side: 1 | -1,
    size: LabelSize,
    graphInfo: AutoLabelGraphInfo,
): Candidate {
    const {fromPx: a, toPx: b, strokeWidth} = segmentPx;
    const dx = b[X] - a[X];
    const dy = b[Y] - a[Y];

    const anchorPx: [number, number] = [
        a[X] + dx * positionAlongSegment,
        a[Y] + dy * positionAlongSegment,
    ];

    const distance = LABEL_OFFSET_PX + strokeWidth / 2;
    const offsetPx = vec.scale(perpendicularTo([a, b]), side * distance);

    const fittedOffset = fitOffsetWithinGraph(
        anchorPx,
        offsetPx,
        size,
        graphInfo,
    );

    return {rect: getLabelRect(anchorPx, fittedOffset, size)};
}

/**
 * Where the ideal line through each point starts.
 *
 * The origin is the natural center of a graph that shows it, so labels radiate
 * away from it and away from the axes that cross there. A graph whose range
 * excludes the origin — or puts it right on an edge — has no such center, so
 * the middle of the visible area stands in for it.
 */
export function getReferencePointInPixels(
    graphInfo: AutoLabelGraphInfo,
): [number, number] {
    const [[xMin, xMax], [yMin, yMax]] = graphInfo.range;

    const originIsVisible = xMin < 0 && xMax > 0 && yMin < 0 && yMax > 0;

    if (originIsVisible) {
        return pointToPixel([0, 0], graphInfo);
    }

    return [graphInfo.width / 2, graphInfo.height / 2];
}

/**
 * The keep-out zones around the axis tick labels, in pixel space.
 *
 * Each is a rectangle running the full extent of the graph along its axis: the
 * x-axis zone is a horizontal band below the axis, the y-axis zone a vertical
 * strip to its left. Both start at the outer edge of the tick marks, which
 * overhang the axis line itself.
 */
export function getTickZones(graphInfo: AutoLabelGraphInfo): Rect[] {
    // Half a tick mark. Ticks are centered on their axis, so they stick out by
    // this much on the far side, and the zones start there rather than at the
    // axis itself.
    const tickOverhangPx = 5;
    // Depth of the zone below the x-axis: the tick marks plus the numbers
    // beneath them, measured from the tick marks' outer edge.
    const xTickZoneDepthPx = 30;

    const zones: Rect[] = [];
    const originPx = pointToPixel([0, 0], graphInfo);

    if (hasTickLabels(graphInfo, "x")) {
        // Pixel y grows downward, so the numbers sit below the axis.
        const top = originPx[Y] - tickOverhangPx;
        zones.push({
            left: 0,
            right: graphInfo.width,
            top,
            bottom: top + xTickZoneDepthPx,
        });
    }

    if (hasTickLabels(graphInfo, "y")) {
        // The numbers are right-aligned against the axis, extending leftward.
        const right = originPx[X] + tickOverhangPx;
        zones.push({
            left: right - getYTickZoneWidth(graphInfo),
            right,
            top: 0,
            bottom: graphInfo.height,
        });
    }

    return zones;
}

/**
 * Width of the widest tick label on the y-axis, which sets how far its
 * keep-out zone extends from the axis.
 *
 * The tick values are known from the range and step, so the widest can be
 * worked out arithmetically — no text measurement needed.
 */
export function getYTickZoneWidth(graphInfo: AutoLabelGraphInfo): number {
    // Derived from measurements of the rendered ticks: a positive single digit
    // occupies 27px, each additional digit adds 6px, and a minus sign adds
    // 5px. A decimal point or comma is narrower, adding half what a digit
    // does.
    const baseWidthPx = 27;
    const digitWidthPx = 6;
    const minusWidthPx = 5;
    const narrowCharacterWidthPx = 3;

    const [, [yMin, yMax]] = graphInfo.range;
    // Without a step there's no way to know which values are drawn; assume the
    // range's own bounds are the widest labels.
    const tickValues = [yMin, yMax];

    const step = graphInfo.tickStep?.[Y];
    if (step && step > 0) {
        // The extremes of the range produce the longest numbers, so the
        // widest label is at one end or the other.
        tickValues.push(Math.floor(yMax / step) * step);
        tickValues.push(Math.ceil(yMin / step) * step);
    }

    const widest = tickValues.reduce((max, value) => {
        const text = Math.abs(value).toString();
        const narrowCharacterCount = (text.match(/[.,]/g) ?? []).length;
        // The base width covers the first digit, so only the rest are added.
        const digitCount = text.length - narrowCharacterCount - 1;

        const width =
            baseWidthPx +
            digitCount * digitWidthPx +
            narrowCharacterCount * narrowCharacterWidthPx +
            (value < 0 ? minusWidthPx : 0);
        return Math.max(max, width);
    }, baseWidthPx);

    return widest;
}

/**
 * Whether the graph is showing labeled ticks along the given axis. Ticks only
 * render when the markings include axes, and then only for the axes
 * `showAxisTicks` enables.
 */
export function hasTickLabels(
    graphInfo: AutoLabelGraphInfo,
    axis: "x" | "y",
): boolean {
    const {markings, showAxisTicks} = graphInfo;
    const marksAxes = markings === "graph" || markings === "axes";
    return marksAxes && !!showAxisTicks?.[axis];
}

/**
 * How much room a label demands around itself, as half its diagonal.
 * Large labels need more clearance than small ones to better help differentiate
 * them from other labels and obstacles. Using the diagonal as a singular
 * measure of size representation.
 */
function labelClearance(size: LabelSize): number {
    return Math.hypot(size.width, size.height) / 2;
}

// The unit vector at right angles to a segment. A zero-length segment has no
// direction to turn from, so it reports straight up.
export function perpendicularTo([a, b]: Segment): [number, number] {
    const dx = b[X] - a[X];
    const dy = b[Y] - a[Y];
    const length = Math.hypot(dx, dy);

    if (length === 0) {
        return [0, -1];
    }
    return [-dy / length, dx / length];
}

// A label's box as a `Box`, so it can be measured against the shared geometry
// in `math/`. Note the box is in pixel space, where y grows downward — so its
// y interval runs [top, bottom], and `yMin` is the box's *top* edge.
function rectToBox(rect: Rect): Box {
    return [
        [rect.left, rect.right],
        [rect.top, rect.bottom],
    ];
}

/**
 * The penalty cost for a label — lower is better.
 *
 * Distance from the ideal position is measured in offset-steps so that it
 * stays on a comparable scale to the overlap terms, all of which are
 * normalized by the same area.
 */
export function getCandidateCost(
    candidateRect: Rect,
    label: LabelToPlacePx,
    idealRect: Rect,
    obstacles: Obstacles,
    graphSizePx: GraphDimensions,
): number {
    // How much each kind of problem counts against a candidate position.
    //
    // Collisions outrank distance: a label that sits a long way from its point
    // still reads correctly, whereas one overlapping a point or another label
    // does not. `deviation` tops out around 4 (the furthest candidate), so any
    // real overlap outweighs every distance difference.
    //
    // Within the collisions: running off the graph is worst, since the label
    // is then partly unreadable. Covering a point destroys the figure's
    // meaning, while clipping a tick number is merely untidy. A line is as
    // much a part of a figure as a point is, so the two count the same.
    //
    // These are the knob for tuning how tightly labels pack.
    const weightDeviation = 1;
    const weightLabelOverlap = 60;
    const weightPointOverlap = 40;
    const weightTickOverlap = 25;
    const weightSegmentOverlap = 40;
    const weightEllipseOverlap = 40;
    const weightPolygonInterior = 40;
    const weightOutOfBounds = 100;

    const {anchorPx} = label;
    const offsetStepArea = LABEL_OFFSET_PX * LABEL_OFFSET_PX;
    const ownClearance = labelClearance(label.size);

    const centerOf = (r: Rect): vec.Vector2 => [
        (r.left + r.right) / 2,
        (r.top + r.bottom) / 2,
    ];
    const deviation =
        vec.dist(centerOf(candidateRect), centerOf(idealRect)) /
        LABEL_OFFSET_PX;

    // The shared geometry in `math/` works in boxes, so convert once here.
    const candidateBox = rectToBox(candidateRect);
    // `inset` shrinks a box; a negative amount grows it instead.
    const inflate = (by: number) => inset([-by, -by], candidateBox);

    const labelPenalty = obstacles.placedLabels.reduce(
        (penalty, otherLabel) => {
            // The clearance the pair needs is set by whichever label is larger.
            const requiredClearance = Math.max(
                ownClearance,
                labelClearance(otherLabel.size),
            );
            const inflatedCandidateBox = inflate(requiredClearance);
            const otherLabelBox = rectToBox(otherLabel.rect);

            return (
                penalty +
                overlapArea(inflatedCandidateBox, otherLabelBox) /
                    offsetStepArea
            );
        },
        0,
    );

    const pointPenalty = obstacles.points.reduce((penalty, point) => {
        // A label sits close to its own point by design, so it only has to
        // clear the others.
        if (point.ownerKeys.has(label.key)) {
            return penalty;
        }

        const gap = boxToCircleGap(
            inflate(ownClearance),
            point.centerPx,
            point.radiusPx,
        );
        // When there is space between the label and the point, there is no
        // additional penalty.
        if (gap >= 0) {
            return penalty;
        }

        // The point has intruded into the label's clearance. Penalize by
        // penetration depth rather than area: depth pushes the label out
        // along the shortest way clear. Note that `gap` is negative, so
        // subtracting it adds to the penalty.
        return penalty - gap / LABEL_OFFSET_PX;
    }, 0);

    const tickPenalty = obstacles.tickZones.reduce(
        (penalty, zone) =>
            penalty +
            overlapArea(candidateBox, rectToBox(zone)) / offsetStepArea,
        0,
    );

    const segmentPenalty = obstacles.segments.reduce((penalty, segment) => {
        // Ownership is declared, not derived from position: an unrelated
        // point can sit on a line, and its label is still held the full
        // distance away.
        const isOwnLine =
            segment.source != null && segment.source === label.ownerSegment;

        // Without the distance test, every candidate for this label would get
        // the reduced clearance — including ones far along the line.
        const besideOwnLine =
            isOwnLine &&
            boxToPointDistance(candidateBox, anchorPx) <= ownClearance;

        // A label beside its own line only has to clear the stroke.
        const distance = besideOwnLine
            ? strokeDistanceIgnoringAnchor(segment, candidateBox, anchorPx)
            : segmentToBoxDistance(
                  [segment.fromPx, segment.toPx],
                  candidateBox,
              );
        const requiredClearance = besideOwnLine
            ? LABEL_OFFSET_PX + segment.strokeWidth / 2
            : ownClearance + segment.strokeWidth / 2;

        if (distance >= requiredClearance) {
            return penalty;
        }
        return penalty + (requiredClearance - distance) / LABEL_OFFSET_PX;
    }, 0);

    const ellipsePenalty = obstacles.ellipses.reduce((penalty, ellipse) => {
        const distance = boxToEllipseDistance(candidateBox, ellipse);

        // A label whose own point the ellipse encloses stays inside with it;
        // pushing it out would strand it far from what it names. It still has
        // to clear the outline, just from the inside.
        const anchorIsEnclosed = pointToEllipseDistance(anchorPx, ellipse) < 0;

        // Any other label inside the ellipse reads as naming the ellipse, so
        // keep it out. Penalize by depth rather than a flat amount, so the
        // scorer is pushed toward the nearest edge instead of reading every
        // position inside as equally bad.
        if (distance < 0 && !anchorIsEnclosed) {
            return penalty - distance / LABEL_OFFSET_PX;
        }

        const gap = Math.abs(distance);
        const requiredClearance = ownClearance + ellipse.strokeWidth / 2;
        if (gap >= requiredClearance) {
            return penalty;
        }
        return penalty + (requiredClearance - gap) / LABEL_OFFSET_PX;
    }, 0);

    const polygonPenalty = obstacles.polygons.reduce((penalty, polygon) => {
        const {pointsPx} = polygon;

        // A label whose own point the polygon encloses stays inside with it,
        // for the same reason as the ellipse above.
        if (polygonContainsPoint(pointsPx, anchorPx)) {
            return penalty;
        }

        // Depth rather than a flat amount, so the scorer is pushed toward the
        // nearest edge instead of reading every position inside as equally
        // bad.
        return (
            penalty +
            boxToPolygonDepth(candidateBox, pointsPx) / LABEL_OFFSET_PX
        );
    }, 0);

    // The graph's own bounds, in pixels. Both intervals run from 0 because the
    // origin of pixel space is the graph's top-left corner.
    const graphBox: Box = [
        [0, graphSizePx.width],
        [0, graphSizePx.height],
    ];
    const candidateArea =
        (candidateRect.right - candidateRect.left) *
        (candidateRect.bottom - candidateRect.top);
    const outOfBounds =
        (candidateArea - overlapArea(candidateBox, graphBox)) / offsetStepArea;

    return (
        weightDeviation * deviation +
        weightLabelOverlap * labelPenalty +
        weightPointOverlap * pointPenalty +
        weightTickOverlap * tickPenalty +
        weightSegmentOverlap * segmentPenalty +
        weightEllipseOverlap * ellipsePenalty +
        weightPolygonInterior * polygonPenalty +
        weightOutOfBounds * outOfBounds
    );
}

/**
 * How far a label's box sits from a drawn line, skipping the stretch of that
 * line running through the point the label names.
 *
 * A label is placed `LABEL_OFFSET_PX` from its own anchor, and that anchor lies
 * on the line — so measuring against the whole line returns that same gap
 * rather than the distance to any stroke the label has to avoid. Skipping the
 * stretch around the anchor makes the measurement reach the rest of the line.
 *
 * The skip only applies where the anchor is an end of the line. An anchor
 * partway along — a ray's second point, or either point defining an infinite
 * line — has stroke running past it on both sides, and that stroke is a real
 * obstacle, so the whole line is measured.
 */
export function strokeDistanceIgnoringAnchor(
    segment: SegmentObstacle,
    box: Box,
    anchorPx: [number, number],
): number {
    const {fromPx: a, toPx: b} = segment;
    const length = vec.dist(a, b);
    const fromA = vec.dist(anchorPx, a);
    const fromB = vec.dist(anchorPx, b);

    const anchorIsAtAnEnd = Math.min(fromA, fromB) <= LABEL_OFFSET_PX;
    if (length === 0 || length <= LABEL_OFFSET_PX || !anchorIsAtAnEnd) {
        return segmentToBoxDistance([a, b], box);
    }

    const trimFraction = LABEL_OFFSET_PX / length;
    const trimmedSegment: Segment =
        fromA <= fromB
            ? [vec.lerp(a, b, trimFraction), b]
            : [a, vec.lerp(b, a, trimFraction)];

    return segmentToBoxDistance(trimmedSegment, box);
}

/**
 * Picks where to draw every label on a graph, so that labels avoid each
 * other, the points, the axis tick numbers, and the graph's edges.
 *
 * Each label is placed once, against the labels already placed, so the pass
 * always terminates — there's no settling or iteration to converge. Labels are
 * placed from the outside in: a label near an edge has fewer directions open
 * to it, so it picks first, while labels nearer the middle have room to give
 * way.
 *
 * Every label still starts on the ideal line out through its point, and
 * only moves when something is in the way.
 *
 * Positions are returned as the top-left corner of the label's box, keyed by
 * `LabelToPlace.key`.
 */
export function getAutoLabelPlacements(
    labels: ReadonlyArray<LabelToPlace>,
    graphInfo: AutoLabelGraphInfo,
    segments: ReadonlyArray<SegmentObstacleInput> = [],
    points: ReadonlyArray<PointObstacleInput> = [],
): ReadonlyMap<string, LabelPlacement> {
    // A graph with no range has no pixel geometry to reason about — every
    // coordinate maps to the same place. Leave each label on its point.
    if (graphInfo.width === 0 || graphInfo.height === 0) {
        return new Map(
            labels.map((label) => [
                label.key,
                {cornerPx: pointToPixel(label.anchorCoord, graphInfo)},
            ]),
        );
    }

    const placements = new Map<string, LabelPlacement>();

    const referencePointPx = getReferencePointInPixels(graphInfo);
    const tickZones = getTickZones(graphInfo);
    const segmentsPx: SegmentObstacle[] = segments.map((segment) => ({
        fromPx: pointToPixel(segment.from, graphInfo),
        toPx: pointToPixel(segment.to, graphInfo),
        strokeWidth: segment.strokeWidth,
        source: segment,
    }));

    // Radius of a rendered locked point: mafs draws the circle at 6px and
    // Perseus strokes it at 2px, half of which falls outside.
    const pointRadiusPx = 7;

    // One obstacle per distinct coordinate, since points can coincide.
    const pointsByCoord = new Map<string, PointObstacle>();
    for (const point of points) {
        const coordKey = `${point.coord[X]},${point.coord[Y]}`;
        const existing = pointsByCoord.get(coordKey);
        const owners = existing ? existing.ownerKeys : new Set<string>();

        point.ownerKeys?.forEach((key) => owners.add(key));

        if (existing) {
            // Coinciding marks: keep whichever reserves the most space.
            existing.radiusPx = Math.max(
                existing.radiusPx,
                point.radiusPx ?? pointRadiusPx,
            );
        } else {
            pointsByCoord.set(coordKey, {
                centerPx: pointToPixel(point.coord, graphInfo),
                radiusPx: point.radiusPx ?? pointRadiusPx,
                ownerKeys: owners,
            });
        }
    }
    const pointObstacles = [...pointsByCoord.values()];

    // Farthest from the reference point first: those labels have the fewest
    // directions open to them.
    const sortedLabels = [...labels].sort((a, b) => {
        const distance = (label: LabelToPlace) => {
            const px = pointToPixel(label.anchorCoord, graphInfo);
            return vec.dist(px, referencePointPx);
        };
        const difference = distance(b) - distance(a);
        // Break ties on key, so reordering the figures never changes which
        // label picks first.
        return difference === 0 ? a.key.localeCompare(b.key) : difference;
    });

    const placedLabels: Array<{rect: Rect; size: LabelSize}> = [];
    for (const label of sortedLabels) {
        const labelToPlacePx: LabelToPlacePx = {
            key: label.key,
            size: label.size,
            ownerSegment: label.ownerSegment,
            anchorPx: pointToPixel(label.anchorCoord, graphInfo),
        };

        const candidates = getCandidates(
            labelToPlacePx,
            referencePointPx,
            graphInfo,
            label.labelsTheLine && label.ownerSegment
                ? segmentsPx.find((s) => s.source === label.ownerSegment)
                : undefined,
        );
        const idealRect = candidates[0].rect;
        const obstacles: Obstacles = {
            placedLabels,
            points: pointObstacles,
            tickZones,
            segments: segmentsPx,
            ellipses: [],
            polygons: [],
        };

        const candidateCosts = candidates.map((candidate) => ({
            candidate,
            cost: getCandidateCost(
                candidate.rect,
                labelToPlacePx,
                idealRect,
                obstacles,
                graphInfo,
            ),
        }));

        // Strictly cheaper, so ties keep the earlier (more ideal) position.
        const bestCandidate = candidateCosts.reduce((best, entry) =>
            entry.cost < best.cost ? entry : best,
        ).candidate;

        placements.set(label.key, {
            cornerPx: [bestCandidate.rect.left, bestCandidate.rect.top],
        });
        placedLabels.push({rect: bestCandidate.rect, size: label.size});
    }

    return placements;
}
