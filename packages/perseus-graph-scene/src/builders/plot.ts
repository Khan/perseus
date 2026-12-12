import {pathFromRuns} from "../path";
import {sampleParametric} from "../sampler";
import {getScale, toPixels} from "../viewport";

import type {Paint, PathNode} from "../scene";
import type {Viewport} from "../viewport";
import type {Interval, vec} from "@khanacademy/perseus-graph-logic";

type PlotOptions = {
    readonly paint: Paint;
    /** Limits the curve to part of the axis. */
    readonly domain?: Interval;
    readonly minDepth?: number;
    readonly maxDepth?: number;
};

/** mafs's error threshold: a tenth of a square pixel, in graph units. */
function threshold(viewport: Viewport): number {
    const [sx, sy] = getScale(viewport);
    return 0.1 / (sx * sy);
}

function plot(
    viewport: Viewport,
    id: string,
    fn: (t: number) => vec.Vector2,
    domain: readonly [number, number],
    {paint, minDepth = 8, maxDepth = 14}: PlotOptions,
): PathNode {
    const runs = sampleParametric(fn, domain, {
        minDepth,
        maxDepth,
        threshold: threshold(viewport),
    });
    return {
        kind: "path",
        id,
        d: pathFromRuns(
            runs.map((run) => run.map((p) => toPixels(viewport, p))),
        ),
        paint: {fill: "none", lineCap: "round", lineJoin: "round", ...paint},
    };
}

/** y = f(x) across the graph, as mafs's `Plot.OfX`. */
export function plotOfX(
    viewport: Viewport,
    id: string,
    y: (x: number) => number,
    options: PlotOptions,
): PathNode {
    const [[xMin, xMax]] = viewport.range;
    const [dMin, dMax] = options.domain ?? [-Infinity, Infinity];
    return plot(
        viewport,
        id,
        (x) => [x, y(x)],
        [Math.max(xMin, dMin), Math.min(xMax, dMax)],
        options,
    );
}

/** x = f(y) across the graph, as mafs's `Plot.OfY`. */
export function plotOfY(
    viewport: Viewport,
    id: string,
    x: (y: number) => number,
    options: PlotOptions,
): PathNode {
    const [, [yMin, yMax]] = viewport.range;
    const [dMin, dMax] = options.domain ?? [-Infinity, Infinity];
    return plot(
        viewport,
        id,
        (y) => [x(y), y],
        [Math.max(yMin, dMin), Math.min(yMax, dMax)],
        options,
    );
}
