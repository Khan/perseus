import {
    getGridStep,
    snapStepFromGridStep,
} from "@khanacademy/perseus-graph-logic";

import type {
    PerseusInteractiveGraphWidgetOptions,
    GraphRange,
    MarkingsType,
} from "@khanacademy/perseus-core";
import type {vec} from "@khanacademy/perseus-graph-logic";
import type {Viewport} from "@khanacademy/perseus-graph-scene";

/** The web's graph box: the most room a graph takes, in pixels. */
export const MAX_GRAPH_SIZE = 400;

/**
 * Space around the graph for tick labels, axis labels and arrows that
 * stick out of its range, on every side.
 */
export const GRAPH_MARGIN = 28;

/** Everything about a graph that doesn't change while it's dragged. */
export type GraphLayout = {
    readonly viewport: Viewport;
    readonly range: GraphRange;
    /** Where ticks and their labels go. */
    readonly tickStep: vec.Vector2;
    readonly gridStep: vec.Vector2;
    readonly snapStep: vec.Vector2;
    readonly markings: MarkingsType;
    readonly showAxisArrows: PerseusInteractiveGraphWidgetOptions["showAxisArrows"];
    readonly showAxisTicks: PerseusInteractiveGraphWidgetOptions["showAxisTicks"];
    /** TeX, as authored: `$x$`. */
    readonly labels: ReadonlyArray<string>;
    readonly labelLocation: PerseusInteractiveGraphWidgetOptions["labelLocation"];
};

/**
 * Lays a graph out in a square `size` pixels across, at most
 * {@link MAX_GRAPH_SIZE}. Grid and snap steps the author left out are
 * worked out as on the web, against the web's 400px box, so a graph snaps
 * the same at any size.
 */
export function getGraphLayout(
    options: PerseusInteractiveGraphWidgetOptions,
    size: number,
): GraphLayout {
    const side = Math.min(size, MAX_GRAPH_SIZE);
    const range = options.range;
    const tickStep = options.step;
    const gridStep =
        options.gridStep ?? getGridStep(range, tickStep, MAX_GRAPH_SIZE);
    const snapStep = options.snapStep ?? snapStepFromGridStep(gridStep);
    return {
        viewport: {range, width: side, height: side},
        range,
        tickStep,
        gridStep,
        snapStep,
        markings: options.markings,
        showAxisArrows: options.showAxisArrows,
        showAxisTicks: options.showAxisTicks,
        labels: options.labels ?? ["$x$", "$y$"],
        labelLocation: options.labelLocation,
    };
}
