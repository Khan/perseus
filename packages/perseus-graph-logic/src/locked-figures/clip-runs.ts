import type {LockedFigure} from "@khanacademy/perseus-core";

/**
 * A contiguous run of locked figures sharing the same clipping treatment.
 * Points render unclipped (a boundary point would otherwise be sliced in half
 * by the clip); every other figure is clipped to the graph's visible range.
 */
export interface LockedFigureClipRun {
    clipped: boolean;
    figures: LockedFigure[];
}

/**
 * Group locked figures into contiguous runs by clipping treatment, preserving
 * author order. Rendering all points in one pass would push them after every
 * other figure, so the DOM (and screen-reader) order would no longer match the
 * authored order; grouping into ordered runs keeps them interleaved as authored.
 *
 * Label figures are skipped: they render in GraphLockedLabelsLayer, not this
 * layer, so including them would emit empty clip wrappers and split point runs.
 */
export function getLockedFigureClipRuns(
    lockedFigures: ReadonlyArray<LockedFigure>,
): ReadonlyArray<LockedFigureClipRun> {
    const runs: LockedFigureClipRun[] = [];
    for (const figure of lockedFigures) {
        if (figure.type === "label") {
            continue;
        }
        const clipped = figure.type !== "point";
        const lastRun = runs[runs.length - 1];
        if (lastRun?.clipped === clipped) {
            lastRun.figures.push(figure);
        } else {
            runs.push({clipped, figures: [figure]});
        }
    }
    return runs;
}
