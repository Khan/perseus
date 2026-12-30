import type {Ellipse} from "../math";
import type {GraphDimensions} from "../types";
import type {
    Coord,
    MarkingsType,
    ShowAxisTicks,
} from "@khanacademy/perseus-core";
import type {vec} from "mafs";

/**
 * The graph information that label placement needs: its range and pixel size,
 * plus enough of the markings config to know whether axis tick labels are on
 * screen. The marking fields are optional so callers that only have a
 * `GraphDimensions` can still place labels.
 */
export type AutoLabelGraphInfo = GraphDimensions & {
    markings?: MarkingsType;
    showAxisTicks?: ShowAxisTicks;
    tickStep?: vec.Vector2;
};

/** A position being considered for a label, with the box it would occupy. */
export type Candidate = {
    rect: Rect;
};

/**
 * A drawn ellipse from which labels have to stay clear.
 * This is the raw ellipse data, in graph units, that the placement algorithm
 * uses to build its pixel-space obstacles.
 */
export type EllipseObstacleInput = {
    /** The center, in graph units. */
    center: Coord;
    /** Radii along the ellipse's own axes, in graph units. */
    radius: [x: number, y: number];
    /** Rotation of the x-radius from horizontal, in radians. */
    angle: number;
    /** Stroke width in pixels; the stroke straddles the outline. */
    strokeWidth: number;
};

/** A drawn ellipse in pixel space, ready to measure against. */
export type EllipseObstacle = Ellipse & {
    strokeWidth: number;
};

/** Where to draw a label: the top-left corner of its box, in pixels. */
export type LabelPlacement = {
    cornerPx: [number, number];
};

/** The rendered size of a label, in pixels. */
export type LabelSize = {
    width: number;
    height: number;
};

/** A label to place, and the point to which it belongs. */
export type LabelToPlace = {
    /** Identifies this label amongst all labels to be placed. */
    key: string;
    /** The owning point, in graph units. */
    anchorCoord: Coord;
    /** The rendered size, or an assumed one before measurement. */
    size: LabelSize;
    /**
     * The line to which this label belongs — either because it labels the line
     * itself, or because it labels one of its endpoints. Such a label is
     * exempt from that one segment's clearance near its own anchor; it is
     * meant to sit beside the line, not be pushed away from it.
     */
    ownerSegment?: SegmentObstacleInput;
    /**
     * Whether this label names the line itself rather than one of its points.
     * A line's own label is placed beside the line; an endpoint's label still
     * radiates from its point like any other.
     */
    labelsTheLine?: boolean;
};

/**
 * A `LabelToPlace` in pixel space: its anchor converted, and narrowed to the
 * fields placement reads once the coordinate conversion is done.
 */
export type LabelToPlacePx = {
    /** Identifies this label, so it can skip the point it names. */
    key: string;
    /** The rendered size, or an assumed one before measurement. */
    size: LabelSize;
    /**
     * The line this label belongs to, if any. Matched by reference against a
     * segment's `owner`, so this has to stay the caller's own object.
     */
    ownerSegment?: SegmentObstacleInput;
    /** The point this label names, in pixels. */
    anchorPx: [number, number];
};

/** Everything a candidate position has to avoid. */
export type Obstacles = {
    /** Labels already positioned, with the sizes that set their gaps. */
    placedLabels: ReadonlyArray<{rect: Rect; size: LabelSize}>;
    points: ReadonlyArray<PointObstacle>;
    tickZones: ReadonlyArray<Rect>;
    segments: ReadonlyArray<SegmentObstacle>;
    ellipses: ReadonlyArray<EllipseObstacle>;
    polygons: ReadonlyArray<PolygonObstacle>;
};

/**
 * A drawn point that labels have to stay clear of.
 * This is the raw point data, in graph units, that the placement algorithm uses
 * to build its pixel-space obstacles.
 */
export type PointObstacleInput = {
    /** Where the point sits, in graph units. */
    coord: Coord;
    /**
     * Keys of the labels belonging to this point, if any. A label should sit
     * close to its own point, not be pushed away from it. This property helps
     * the placement algorithm know when to push and when not to push.
     */
    ownerKeys?: ReadonlyArray<string>;
    /**
     * How much space the drawn mark takes up, in pixels. Defaults to a locked
     * point's own radius; a vector's arrowhead, for instance, is larger.
     */
    radiusPx?: number;
};

/** A point that labels have to stay clear of, in pixel space. */
export type PointObstacle = {
    centerPx: [number, number];
    radiusPx: number;
    /** Which labels own this point, so each can skip its own. */
    ownerKeys: Set<string>;
};

/**
 * A drawn polygon that labels have to stay out of.
 * This is the raw polygon data, in graph units, that the placement algorithm
 * uses to build its pixel-space obstacles.
 */
export type PolygonObstacleInput = {
    /** The polygon's vertices, in graph units. */
    points: ReadonlyArray<Coord>;
};

/** A drawn polygon in pixel space, ready to measure against. */
export type PolygonObstacle = {
    pointsPx: ReadonlyArray<[number, number]>;
};

/**
 * A rectangle in pixel space, used for the label's own box and for the
 * keep-out zones around the axis tick labels.
 */
export type Rect = {
    left: number;
    top: number;
    right: number;
    bottom: number;
};

/** A drawn line from which labels should stay clear.
 * This is the raw line data, in graph units, that the placement algorithm uses
 * to build its pixel-space obstacles.
 */
export type SegmentObstacleInput = {
    /** The segment's ends, in graph units. */
    from: Coord;
    to: Coord;
    /** Stroke width in pixels. */
    strokeWidth: number;
};

/** A drawn line in pixel space, ready to measure against. */
export type SegmentObstacle = {
    fromPx: [number, number];
    toPx: [number, number];
    strokeWidth: number;
    /** The input this was built from, so a label can recognize its own line. */
    source?: SegmentObstacleInput;
};
