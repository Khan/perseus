import {
    countSignificantDecimals,
    divideByAndShowPi,
    generateTickLocations,
    getLabelPosition,
    shouldShowLabel,
} from "@khanacademy/perseus-graph-logic";
import {
    arrowhead,
    axes,
    getViewBox,
    gridLines,
    group,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import type {GraphLayout} from "./graph-layout";
import type {vec} from "@khanacademy/perseus-graph-logic";
import type {
    GraphTheme,
    LineNode,
    MathNode,
    SceneNode,
} from "@khanacademy/perseus-graph-scene";

/** The web's tick length and tick label size, in pixels. */
const TICK_SIZE = 10;
const TICK_LABEL_SIZE = 14;
/** The web's axis label size. */
const AXIS_LABEL_SIZE = 14;

/** The graph's border color: Wonder Blocks' neutral border. */
const BORDER_COLOR = "#21242c52";

/**
 * A tick's label, as TeX. The web writes it as text in the math font, with
 * a hyphen for minus, so it's text here too, not math, whose minus sign is
 * wider and spaced as an operator.
 */
function tickLabel(value: number, tickStep: number): string {
    // As on the web: multiples of π when the step is one, and otherwise
    // every label with the step's number of decimals.
    const label =
        tickStep % Math.PI === 0
            ? divideByAndShowPi(value)
            : value.toFixed(countSignificantDecimals(tickStep));
    return `\\text{${label}}`;
}

function mathLabel(
    id: string,
    position: vec.Vector2,
    tex: string,
    color: string,
    anchor: MathNode["anchor"],
    baseline: MathNode["baseline"],
    fontSize: number,
): MathNode {
    return {
        kind: "math",
        id,
        position,
        tex,
        fontSize,
        anchor,
        baseline,
        color,
    };
}

/**
 * The ticks on each axis, with their labels, as the web's `AxisTicks`
 * draws them: on the axis, or along the graph's edge when the axis is out
 * of range.
 */
function ticks(layout: GraphLayout, theme: GraphTheme): Array<SceneNode> {
    const {viewport, range, tickStep, showAxisTicks} = layout;
    const [[xMin, xMax], [yMin, yMax]] = range;
    const out: Array<SceneNode> = [];
    const tickPaint = {stroke: theme.foreground, strokeWidth: 1};

    if (showAxisTicks?.y ?? true) {
        const x = xMin > 0 ? xMin : xMax < 0 ? xMax : 0;
        for (const y of generateTickLocations(tickStep[1], yMin, yMax, xMin)) {
            const [px, py] = toPixels(viewport, [x, y]);
            out.push({
                kind: "line",
                id: `y-tick-${y}`,
                from: [px - TICK_SIZE / 2, py],
                to: [px + TICK_SIZE / 2, py],
                paint: tickPaint,
            } satisfies LineNode);
            if (shouldShowLabel(y, [range[0], range[1]], tickStep[1])) {
                const dx =
                    xMax <= 0 ? TICK_LABEL_SIZE * 1.5 : -TICK_LABEL_SIZE * 1.1;
                out.push(
                    mathLabel(
                        `y-tick-label-${y}`,
                        [px + dx, py + TICK_LABEL_SIZE * 0.25],
                        tickLabel(y, tickStep[1]),
                        theme.foreground,
                        "end",
                        "alphabetic",
                        TICK_LABEL_SIZE,
                    ),
                );
            }
        }
    }

    if (showAxisTicks?.x ?? true) {
        const y = yMin > 0 ? yMin : yMax < 0 ? yMax : 0;
        for (const x of generateTickLocations(tickStep[0], xMin, xMax, yMin)) {
            const [px, py] = toPixels(viewport, [x, y]);
            out.push({
                kind: "line",
                id: `x-tick-${x}`,
                from: [px, py + TICK_SIZE / 2],
                to: [px, py - TICK_SIZE / 2],
                paint: tickPaint,
            } satisfies LineNode);
            const dy = yMax < 0 ? -TICK_LABEL_SIZE : TICK_LABEL_SIZE * 1.75;
            const dx = x < 0 ? -2 : 0;
            out.push(
                mathLabel(
                    `x-tick-label-${x}`,
                    [px + dx, py + dy],
                    tickLabel(x, tickStep[0]),
                    theme.foreground,
                    "middle",
                    "alphabetic",
                    TICK_LABEL_SIZE,
                ),
            );
        }
    }
    return out;
}

/** The arrowheads at the ends of each axis the author turned on. */
function axisArrows(layout: GraphLayout, theme: GraphTheme): Array<SceneNode> {
    const {viewport, range, showAxisArrows} = layout;
    const [[xMin, xMax], [yMin, yMax]] = range;
    const out: Array<SceneNode> = [];
    const style = {color: theme.foreground};
    if (yMin <= 0 && yMax >= 0) {
        if (showAxisArrows.xMin) {
            out.push(arrowhead(viewport, "arrow-x-min", [xMin, 0], 180, style));
        }
        if (showAxisArrows.xMax) {
            out.push(arrowhead(viewport, "arrow-x-max", [xMax, 0], 0, style));
        }
    }
    if (xMin <= 0 && xMax >= 0) {
        if (showAxisArrows.yMin) {
            out.push(arrowhead(viewport, "arrow-y-min", [0, yMin], 90, style));
        }
        if (showAxisArrows.yMax) {
            out.push(arrowhead(viewport, "arrow-y-max", [0, yMax], 270, style));
        }
    }
    return out;
}

/**
 * TeX for an axis label as authored, such as `$x$ (cm)`: the parts in
 * dollar signs are TeX, and the rest text, as the web's
 * `replaceOutsideTeX` reads them.
 */
export function axisLabelTex(label: string): string {
    return label
        .split("$")
        .map((part, i) =>
            i % 2 === 1
                ? part
                : part === ""
                  ? ""
                  : `\\text{${part.replace(/\\/g, "").replace(/([{}])/g, "\\$1")}}`,
        )
        .join("");
}

/**
 * The axis labels, where the web's `AxisLabels` puts them. Labels along
 * the edge sit level; the web turns the y label on its side.
 */
function axisLabels(layout: GraphLayout, theme: GraphTheme): Array<SceneNode> {
    const {viewport, range, tickStep, labels} = layout;
    const box = getViewBox(viewport);
    const [xLabel, yLabel] = getLabelPosition(
        {
            range: [range[0], range[1]],
            width: viewport.width,
            height: viewport.height,
        },
        layout.labelLocation,
        tickStep,
    );
    const onAxis = layout.labelLocation !== "alongEdge";
    const out: Array<SceneNode> = [];
    const [xText, yText] = labels;
    if (xText != null && xText.trim() !== "") {
        out.push(
            mathLabel(
                "x-axis-label",
                onAxis
                    ? [box.x + xLabel[0] + 7, box.y + xLabel[1]]
                    : [box.x + xLabel[0], box.y + xLabel[1]],
                axisLabelTex(xText),
                theme.foreground,
                onAxis ? "start" : "middle",
                "middle",
                AXIS_LABEL_SIZE,
            ),
        );
    }
    if (yText != null && yText.trim() !== "") {
        out.push(
            mathLabel(
                "y-axis-label",
                [box.x + yLabel[0], box.y + yLabel[1]],
                axisLabelTex(yText),
                theme.foreground,
                "middle",
                onAxis ? "top" : "middle",
                AXIS_LABEL_SIZE,
            ),
        );
    }
    return out;
}

/**
 * The parts of a graph that don't move: its grid, border, axes, ticks,
 * arrows and axis labels, following the author's markings as the web's
 * graph does. "graph" shows them all; "grid" the grid and border;
 * "axes" the axes and their ticks; "none" nothing.
 */
export function buildBackground(
    layout: GraphLayout,
    theme: GraphTheme,
): SceneNode {
    const {viewport, range, gridStep, markings} = layout;
    const [[xMin, xMax], [yMin, yMax]] = range;
    const box = getViewBox(viewport);
    const showGrid = markings === "graph" || markings === "grid";
    const showAxes = markings === "graph" || markings === "axes";

    // An axis on the graph's edge keeps its full width: its clip grows by
    // half the stroke on that side, as on the web.
    const half = 1;
    const axisClip = {
        x: box.x - (xMin === 0 ? half : 0),
        y: box.y - (yMax === 0 ? half : 0),
        width: box.width + (xMin === 0 ? half : 0) + (xMax === 0 ? half : 0),
        height: box.height + (yMin === 0 ? half : 0) + (yMax === 0 ? half : 0),
    };

    return group("background", [
        showGrid &&
            group("grid-clip", [gridLines(viewport, {gridStep, theme})], {
                clip: box,
            }),
        showGrid && {
            kind: "polygon",
            id: "border",
            points: [
                [box.x, box.y],
                [box.x + box.width, box.y],
                [box.x + box.width, box.y + box.height],
                [box.x, box.y + box.height],
            ],
            paint: {stroke: BORDER_COLOR, strokeWidth: 1, fill: "none"},
        },
        showAxes &&
            group("axes-clip", [axes(viewport, {theme, overshoot: 0})], {
                clip: axisClip,
            }),
        showAxes && group("ticks", ticks(layout, theme)),
        showAxes && group("arrows", axisArrows(layout, theme)),
        showAxes && group("axis-labels", axisLabels(layout, theme)),
    ]);
}
