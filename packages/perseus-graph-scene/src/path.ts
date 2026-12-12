import type {vec} from "@khanacademy/perseus-graph-logic";

/** Rounds pixels to 2 places, which keeps paths short and stable. */
function r(n: number): number {
    return Math.round(n * 100) / 100;
}

/**
 * Builds an SVG path's `d`. Both renderers read it: the browser directly,
 * and Skia with `Skia.Path.MakeFromSVGString`.
 */
export class PathBuilder {
    private parts: Array<string> = [];

    moveTo([x, y]: vec.Vector2): this {
        this.parts.push(`M${r(x)} ${r(y)}`);
        return this;
    }

    lineTo([x, y]: vec.Vector2): this {
        this.parts.push(`L${r(x)} ${r(y)}`);
        return this;
    }

    curveTo(c1: vec.Vector2, c2: vec.Vector2, end: vec.Vector2): this {
        this.parts.push(
            `C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ` +
                `${r(end[0])} ${r(end[1])}`,
        );
        return this;
    }

    /** An SVG elliptical arc to `end`, with both radii `radius`. */
    arcTo(
        radius: number,
        end: vec.Vector2,
        {largeArc = false, sweep = false} = {},
    ): this {
        this.parts.push(
            `A${r(radius)} ${r(radius)} 0 ${largeArc ? 1 : 0} ` +
                `${sweep ? 1 : 0} ${r(end[0])} ${r(end[1])}`,
        );
        return this;
    }

    close(): this {
        this.parts.push("Z");
        return this;
    }

    build(): string {
        return this.parts.join("");
    }
}

export function pathBuilder(): PathBuilder {
    return new PathBuilder();
}

/**
 * A path through each run of points, as from a sampled curve that breaks
 * where the function isn't defined.
 */
export function pathFromRuns(
    runs: ReadonlyArray<ReadonlyArray<vec.Vector2>>,
): string {
    const path = pathBuilder();
    for (const run of runs) {
        if (run.length < 2) {
            continue;
        }
        path.moveTo(run[0]);
        for (let i = 1; i < run.length; i++) {
            path.lineTo(run[i]);
        }
    }
    return path.build();
}
