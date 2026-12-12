import {clipLine} from "../clip";
import {group} from "../scene";
import {getViewBox, inflate, toPixels} from "../viewport";

import type {GroupNode, LineNode} from "../scene";
import type {GraphTheme} from "../theme";
import type {Viewport} from "../viewport";
import type {vec} from "@khanacademy/perseus-graph-logic";

/**
 * The multiples of `step` in [min, max], counting out from 0 so values are
 * exact multiples, not accumulated sums.
 */
export function multiplesInRange(
    min: number,
    max: number,
    step: number,
): Array<number> {
    if (!(step > 0) || !Number.isFinite(step)) {
        return [];
    }
    const out: Array<number> = [];
    const first = Math.ceil(min / step - 1e-9);
    const last = Math.floor(max / step + 1e-9);
    for (let i = first; i <= last; i++) {
        // Avoid -0 and float noise such as 0.30000000000000004.
        out.push(Number((i * step).toPrecision(12)) + 0);
    }
    return out;
}

export type GridOptions = {
    readonly gridStep: vec.Vector2;
    readonly theme: GraphTheme;
    readonly strokeWidth?: number;
};

/**
 * Grid lines at each multiple of the grid step, as mafs's
 * `Coordinates.Cartesian` draws them with its axes turned off. The lines at
 * 0 are included; the axes are drawn over them.
 */
export function gridLines(
    viewport: Viewport,
    {gridStep, theme, strokeWidth = 1}: GridOptions,
): GroupNode {
    const [[xMin, xMax], [yMin, yMax]] = viewport.range;
    const paint = {stroke: theme.gridLine, strokeWidth};
    const lines: Array<LineNode> = [];
    for (const x of multiplesInRange(xMin, xMax, gridStep[0])) {
        lines.push({
            kind: "line",
            id: `grid-x-${x}`,
            from: toPixels(viewport, [x, yMin]),
            to: toPixels(viewport, [x, yMax]),
            paint,
        });
    }
    for (const y of multiplesInRange(yMin, yMax, gridStep[1])) {
        lines.push({
            kind: "line",
            id: `grid-y-${y}`,
            from: toPixels(viewport, [xMin, y]),
            to: toPixels(viewport, [xMax, y]),
            paint,
        });
    }
    return group("grid", lines);
}

/**
 * The x and y axes, where 0 is in range, as mafs draws them: from edge to
 * edge of the range.
 */
export function axes(
    viewport: Viewport,
    {
        theme,
        strokeWidth = 2,
        overshoot = 0,
    }: {
        theme: GraphTheme;
        strokeWidth?: number;
        /** How far past the range, in pixels, the axes go. */
        overshoot?: number;
    },
): GroupNode {
    const box = inflate(getViewBox(viewport), overshoot);
    const paint = {stroke: theme.foreground, strokeWidth};
    const x = clipLine([0, 0], [1, 0], box, "both");
    const y = clipLine([0, 0], [0, 1], box, "both");
    return group("axes", [
        x && {kind: "line", id: "axis-x", from: x[0], to: x[1], paint},
        y && {kind: "line", id: "axis-y", from: y[0], to: y[1], paint},
    ]);
}
