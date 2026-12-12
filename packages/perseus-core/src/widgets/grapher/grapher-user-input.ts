import invariant from "tiny-invariant";

import {functionForType} from "../../utils/grapher-util";

import type {GrapherPublicWidgetOptions} from "./grapher-util";
import type {Coord, PerseusGrapherWidgetOptions} from "../../data-schema";
import type {FunctionTypeMappingKeys} from "../../utils/grapher-util";
import type {PerseusGrapherUserInput} from "../../validation.types";

// The same as kmath's `point.roundTo`, which perseus-core can't depend on
// (kmath depends on perseus-core).
function roundPointTo(point: Coord, increment: [number, number]): Coord {
    return [
        Math.round(point[0] / increment[0]) * increment[0],
        Math.round(point[1] / increment[1]) * increment[1],
    ];
}

function pointsFromNormalized(
    coordsList: ReadonlyArray<Coord>,
    range: [Coord, Coord],
    step: [number, number],
    snapStep: [number, number],
): Coord[] {
    const numSteps = function (range: Coord, step: number) {
        return Math.floor((range[1] - range[0]) / step);
    };

    return coordsList.map((coords) => {
        const snap = (i: 0 | 1) => {
            const currRange = range[i];
            const currStep = step[i];
            const nSteps = numSteps(currRange, currStep);
            const tick = Math.round(coords[i] * nSteps);
            return currRange[0] + currStep * tick;
        };
        const unsnappedPoint: Coord = [snap(0), snap(1)];
        // The points must already be snapped so that the plot that goes
        // through them is correct.
        return roundPointTo(unsnappedPoint, snapStep);
    });
}

/**
 * Given a plot type, return the default value for a grapher widget's plot
 * props: type, default coords, default asymptote.
 *
 * The coords are null by default, to indicate that the user has not moved
 * them from the default position, and that this widget should therefore be
 * considered empty and ineligible for grading. The default asymptote is
 * filled in, because some questions want it left where it is.
 */
export function getGrapherDefaultPlot(
    type: FunctionTypeMappingKeys,
    graph: {range: [Coord, Coord]; step: [number, number]},
): any {
    const model = functionForType(type);
    const defaultAsymptote =
        "defaultAsymptote" in model ? model.defaultAsymptote : null;
    // Half the grid step, as in the web renderer's `snapStepFromGridStep`.
    const snapStep: [number, number] = [0.5, 0.5];
    return {
        type,
        asymptote: defaultAsymptote
            ? pointsFromNormalized(
                  defaultAsymptote,
                  graph.range,
                  graph.step,
                  snapStep,
              )
            : defaultAsymptote,
        coords: null,
    };
}

export function getGrapherStartUserInput(
    options: GrapherPublicWidgetOptions,
): PerseusGrapherUserInput {
    // If there's only one type, the graph type is deterministic
    if (options.availableTypes.length === 1) {
        const type = options.availableTypes[0];
        if (type) {
            return getGrapherDefaultPlot(type, options.graph);
        }
    }

    // The web renderer's default plot has an `asymptote` key even for a
    // linear plot, which its type doesn't allow.
    // eslint-disable-next-line no-restricted-syntax
    return {type: "linear", asymptote: null, coords: null} as any;
}

export function getGrapherCorrectUserInput(
    options: PerseusGrapherWidgetOptions,
): PerseusGrapherUserInput {
    invariant(
        options.correct,
        "getCorrectUserInput should only be called for static widgets",
    );
    return options.correct;
}
