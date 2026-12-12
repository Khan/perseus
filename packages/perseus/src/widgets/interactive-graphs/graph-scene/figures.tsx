import {
    axes,
    ellipse,
    gridLines,
    line,
    plotOfX,
    plotOfY,
    point,
    polygon,
    polyline,
    text,
} from "@khanacademy/perseus-graph-scene";
import {SvgNode} from "@khanacademy/perseus-graph-scene/svg";
import * as React from "react";

import {useViewport} from "./graph-view";

import type {Interval, vec} from "@khanacademy/perseus-graph-logic";
import type {
    GraphTheme,
    Paint,
    TextAnchor,
    TextBaseline,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

/*
 * Replacements for the mafs figures Perseus used, with the same props and
 * defaults. Each builds a scene node with perseus-graph-scene and draws it
 * with its SVG renderer. Strokes are in pixels, so mafs's
 * `vector-effect: non-scaling-stroke` isn't needed.
 */

/** mafs's default figure color. */
const FOREGROUND = "var(--mafs-fg)";
const DASHED = {strokeDasharray: "var(--mafs-line-stroke-dash-style)"};

type StrokeStyle = "solid" | "dashed";

function dashStyle(style: StrokeStyle | undefined) {
    return style === "dashed" ? DASHED : undefined;
}

type PlotProps = {
    readonly domain?: Interval;
    readonly color?: string;
    readonly style?: StrokeStyle;
    readonly weight?: number;
    readonly opacity?: number;
    readonly minSamplingDepth?: number;
    readonly maxSamplingDepth?: number;
    readonly svgPathProps?: React.SVGProps<SVGPathElement>;
};

function plotPaint({color, weight = 2, opacity = 1}: PlotProps): Paint {
    return {
        stroke: color ?? FOREGROUND,
        strokeWidth: weight,
        strokeOpacity: opacity,
    };
}

function plotElementProps({style, svgPathProps}: PlotProps) {
    return {
        ...svgPathProps,
        style: {...dashStyle(style), ...svgPathProps?.style},
    };
}

function OfX(props: PlotProps & {readonly y: (x: number) => number}) {
    const viewport = useViewport();
    const node = plotOfX(viewport, "plot", props.y, {
        paint: plotPaint(props),
        domain: props.domain,
        minDepth: props.minSamplingDepth,
        maxDepth: props.maxSamplingDepth,
    });
    return <SvgNode node={node} elementProps={plotElementProps(props)} />;
}

function OfY(props: PlotProps & {readonly x: (y: number) => number}) {
    const viewport = useViewport();
    const node = plotOfY(viewport, "plot", props.x, {
        paint: plotPaint(props),
        domain: props.domain,
        minDepth: props.minSamplingDepth,
        maxDepth: props.maxSamplingDepth,
    });
    return <SvgNode node={node} elementProps={plotElementProps(props)} />;
}

/** mafs's `Plot.OfX` and `Plot.OfY`. */
export const Plot = {OfX, OfY};

type PointProps = {
    readonly x: number;
    readonly y: number;
    readonly color?: string;
    readonly opacity?: number;
    readonly svgCircleProps?: React.SVGProps<SVGCircleElement>;
};

/** mafs's `Point`: a dot 6px in radius. */
export function Point({
    x,
    y,
    color = FOREGROUND,
    opacity = 1,
    svgCircleProps,
}: PointProps) {
    const viewport = useViewport();
    const node = point(viewport, "point", [x, y], {color, opacity});
    return <SvgNode node={node} elementProps={svgCircleProps} />;
}

type PolyProps = {
    readonly points: ReadonlyArray<vec.Vector2>;
    readonly color?: string;
    readonly weight?: number;
    readonly fillOpacity?: number;
    readonly strokeOpacity?: number;
    readonly strokeStyle?: StrokeStyle;
};

function polyPaint(
    {color = FOREGROUND, weight = 2, strokeOpacity = 1}: PolyProps,
    fillOpacity: number,
): Paint {
    return {
        stroke: color,
        strokeWidth: weight,
        strokeOpacity,
        fill: color,
        fillOpacity,
        lineJoin: "round",
    };
}

/** mafs's `Polygon`. */
export function Polygon(
    props: PolyProps & {
        readonly svgPolygonProps?: React.SVGProps<SVGPolygonElement>;
    },
) {
    const viewport = useViewport();
    const {svgPolygonProps, strokeStyle, fillOpacity = 0.15} = props;
    const node = polygon(
        viewport,
        "polygon",
        props.points,
        polyPaint(props, fillOpacity),
    );
    return (
        <SvgNode
            node={node}
            elementProps={{
                ...svgPolygonProps,
                style: {...dashStyle(strokeStyle), ...svgPolygonProps?.style},
            }}
        />
    );
}

/** mafs's `Polyline`. */
export function Polyline(
    props: PolyProps & {
        readonly svgPolylineProps?: React.SVGProps<SVGPolylineElement>;
    },
) {
    const viewport = useViewport();
    const {svgPolylineProps, strokeStyle, fillOpacity = 0} = props;
    const node = polyline(
        viewport,
        "polyline",
        props.points,
        polyPaint(props, fillOpacity),
    );
    return (
        <SvgNode
            node={node}
            elementProps={{
                ...svgPolylineProps,
                style: {...dashStyle(strokeStyle), ...svgPolylineProps?.style},
            }}
        />
    );
}

type LineProps = {
    readonly point1: vec.Vector2;
    readonly point2: vec.Vector2;
    readonly color?: string;
    readonly style?: StrokeStyle;
    readonly weight?: number;
    readonly opacity?: number;
};

function makeLine(kind: "segment" | "line") {
    return function LineFigure({
        point1,
        point2,
        color = FOREGROUND,
        style,
        weight = 2,
        opacity = 1,
    }: LineProps) {
        const viewport = useViewport();
        const node = line(viewport, kind, point1, point2, kind, {
            stroke: color,
            strokeWidth: weight,
            opacity,
        });
        if (node == null) {
            return null;
        }
        return <SvgNode node={node} elementProps={{style: dashStyle(style)}} />;
    };
}

/** mafs's `Line.Segment` and `Line.ThroughPoints`. */
export const Line = {
    Segment: makeLine("segment"),
    ThroughPoints: makeLine("line"),
};

type EllipseProps = {
    readonly center: vec.Vector2;
    readonly radius: vec.Vector2;
    /** Radians. mafs turns the ellipse clockwise on screen by this. */
    readonly angle?: number;
    readonly strokeStyle?: StrokeStyle;
    readonly strokeOpacity?: number;
    readonly weight?: number;
    readonly color?: string;
    readonly fillOpacity?: number;
    readonly svgEllipseProps?: React.SVGProps<SVGEllipseElement>;
};

/** mafs's `Ellipse`. */
export function Ellipse({
    center,
    radius,
    angle = 0,
    strokeStyle,
    strokeOpacity = 1,
    weight = 2,
    color = FOREGROUND,
    fillOpacity = 0.15,
    svgEllipseProps,
}: EllipseProps) {
    const viewport = useViewport();
    // The scene's angle is counterclockwise in the graph; mafs's turns the
    // other way on screen, so its sign flips.
    const node = ellipse(
        viewport,
        "ellipse",
        center,
        radius,
        {
            stroke: color,
            strokeWidth: weight,
            strokeOpacity,
            fill: color,
            fillOpacity,
        },
        -angle,
    );
    return (
        <SvgNode
            node={node}
            elementProps={{
                ...svgEllipseProps,
                style: {...dashStyle(strokeStyle), ...svgEllipseProps?.style},
            }}
        />
    );
}

type CardinalDirection = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

export type TextProps = {
    readonly children?: React.ReactNode;
    readonly x: number;
    readonly y: number;
    readonly color?: string;
    readonly size?: number;
    readonly attach?: CardinalDirection;
    readonly attachDistance?: number;
    readonly svgTextProps?: React.SVGProps<SVGTextElement>;
};

/** mafs's `Text`, with its `attach` placement. */
export function Text({
    children,
    x,
    y,
    color = FOREGROUND,
    size = 30,
    attach,
    attachDistance = 0,
    svgTextProps,
}: TextProps) {
    const viewport = useViewport();
    let anchor: TextAnchor = "middle";
    let xOffset = 0;
    if (attach?.includes("w")) {
        anchor = "end";
        xOffset = -1;
    } else if (attach?.includes("e")) {
        anchor = "start";
        xOffset = 1;
    }
    let baseline: TextBaseline = "middle";
    let yOffset = 0;
    // mafs's signs, kept as they were: "n" moves the text down.
    if (attach?.includes("n")) {
        baseline = "alphabetic";
        yOffset = 1;
    } else if (attach?.includes("s")) {
        baseline = "top";
        yOffset = -1;
    }
    const length = Math.hypot(xOffset, yOffset);
    const offset: vec.Vector2 =
        length === 0
            ? [0, 0]
            : [
                  (xOffset / length) * attachDistance,
                  (yOffset / length) * attachDistance,
              ];
    const node = text(viewport, "text", [x, y], "", {
        color,
        fontSize: size,
        anchor,
        baseline,
        offset,
    });
    // Drawn here rather than by SvgNode, since the content can be markup.
    return (
        <text
            x={node.position[0]}
            y={node.position[1]}
            fontSize={size}
            dominantBaseline={
                baseline === "alphabetic"
                    ? "baseline"
                    : baseline === "top"
                      ? "hanging"
                      : "middle"
            }
            textAnchor={anchor}
            style={{fill: color}}
            className="mafs-shadow"
            {...svgTextProps}
        >
            {children}
        </text>
    );
}

type AxisOptions = {
    readonly axis?: boolean;
    readonly lines?: number | false;
};

/**
 * mafs's `Coordinates.Cartesian`, as Perseus used it: grid lines at a step,
 * or the axes, never labels.
 */
function Cartesian({xAxis, yAxis}: {xAxis: AxisOptions; yAxis: AxisOptions}) {
    const viewport = useViewport();
    const theme: GraphTheme = {
        foreground: "var(--mafs-origin-color)",
        gridLine: "var(--mafs-line-color)",
        interactive: "var(--mafs-blue)",
        background: "var(--mafs-bg)",
    };
    const showGrid = xAxis.lines !== false || yAxis.lines !== false;
    const showAxes = Boolean(xAxis.axis || yAxis.axis);
    return (
        <g fill="none">
            {showGrid && (
                <SvgNode
                    node={gridLines(viewport, {
                        gridStep: [
                            xAxis.lines === false ? Infinity : xAxis.lines ?? 1,
                            yAxis.lines === false ? Infinity : yAxis.lines ?? 1,
                        ],
                        theme,
                    })}
                />
            )}
            {showAxes && (
                <g style={{strokeWidth: "var(--mafs-axis-stroke-width)"}}>
                    {/* The axes run well past the range, as mafs's do, so
                        whatever clips them decides where they end. */}
                    {axisLines(viewport, theme)}
                </g>
            )}
        </g>
    );
}

/** The axes, with their width left to the CSS variable around them. */
function axisLines(viewport: Viewport, theme: GraphTheme) {
    const node = axes(viewport, {theme, overshoot: viewport.width});
    return node.children.map(
        (child) =>
            child.kind === "line" && (
                <SvgNode
                    key={child.id}
                    node={{...child, paint: {stroke: theme.foreground}}}
                />
            ),
    );
}

/** mafs's `Coordinates`. */
export const Coordinates = {Cartesian};
