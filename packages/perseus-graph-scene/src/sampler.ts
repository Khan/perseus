import {vec} from "@khanacademy/perseus-graph-logic";

/*
 * Adaptive curve sampling, ported from mafs 0.19.0 (src/display/Plot/
 * PlotUtils.tsx), MIT licensed, Copyright 2021 Steven Petryk. It samples more
 * densely where the curve bends, so steep curves and asymptotes look as they
 * do in mafs's `Plot.OfX`.
 */

/** A pseudo-random split point in [0.4, 0.6], so samples don't alias. */
function cheapHash(min: number, max: number): number {
    const result = Math.sin(min * 12.9898 + max * 78.233) * 43758.5453;
    return 0.4 + 0.2 * (result - Math.floor(result));
}

export type SampleOptions = {
    /** Always split this many times. mafs: 8 for parametric curves. */
    readonly minDepth?: number;
    /** Never split more than this many times. mafs: 14. */
    readonly maxDepth?: number;
    /** The squared distance, in graph units, that counts as a bend. */
    readonly threshold: number;
};

/**
 * Samples `fn` over `domain`, returning the points in order, split into
 * runs where a point isn't finite (such as at an asymptote).
 */
export function sampleParametric(
    fn: (t: number) => vec.Vector2,
    domain: readonly [number, number],
    {minDepth = 8, maxDepth = 14, threshold}: SampleOptions,
): Array<Array<vec.Vector2>> {
    const runs: Array<Array<vec.Vector2>> = [[]];
    function onPoint(p: vec.Vector2) {
        if (Number.isFinite(p[0]) && Number.isFinite(p[1])) {
            runs[runs.length - 1].push(p);
        } else if (runs[runs.length - 1].length > 0) {
            runs.push([]);
        }
    }
    function subdivide(
        min: number,
        max: number,
        depth: number,
        pMin: vec.Vector2,
        pMax: vec.Vector2,
    ) {
        const t = cheapHash(min, max);
        const mid = min + (max - min) * t;
        const pMid = fn(mid);
        function deepen() {
            subdivide(min, mid, depth + 1, pMin, pMid);
            onPoint(pMid);
            subdivide(mid, max, depth + 1, pMid, pMax);
        }
        if (depth < minDepth) {
            deepen();
        } else if (depth < maxDepth) {
            const expected = vec.lerp(pMin, pMax, t);
            if (vec.squareDist(pMid, expected) > threshold) {
                deepen();
            }
        }
    }
    const [min, max] = domain;
    onPoint(fn(min));
    subdivide(min, max, 0, fn(min), fn(max));
    onPoint(fn(max));
    return runs.filter((run) => run.length > 0);
}
