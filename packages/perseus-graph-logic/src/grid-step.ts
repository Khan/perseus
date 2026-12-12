// How a graph's grid step and snap step default from its range and tick
// step, shared by web Perseus's graphs and Perseus Native.

import type {Coord} from "@khanacademy/perseus-core";

/**
 * Given the range, step, and boxSize, calculate the reasonable gridStep.
 * Used for when one was not given explicitly.
 *
 * Example:
 *      getGridStep([[-10, 10], [-10, 10]], [1, 1], 340)
 *
 * Returns: [1, 1]
 */
export function getGridStep(
    range: [Coord, Coord],
    step: Coord,
    boxSize: number,
): Coord {
    // @ts-expect-error - TS2322 - Type '(number | null | undefined)[]' is not assignable to type 'Coord'.
    return [0, 1].map((i) => {
        const scale = scaleFromExtent(range[i], boxSize);
        const gridStep = gridStepFromTickStep(step[i], scale);
        return gridStep;
    });
}

export function snapStepFromGridStep(
    gridStep: [number, number],
): [number, number] {
    return [gridStep[0] / 2, gridStep[1] / 2];
}

/**
 * Given the tickStep and the graph's scale, find a
 * grid step.
 * Example:
 *      gridStepFromTickStep(200, 0.2) // returns 100
 */
export function gridStepFromTickStep(
    tickStep: number,
    scale: number,
): number | null | undefined {
    const tickWidth = tickStep * scale;
    const x = tickStep;
    const y = Math.pow(10, Math.floor(Math.log(x) / Math.LN10));
    const leadingDigit = Math.floor(x / y);
    if (tickWidth < 25) {
        return tickStep;
    }
    if (tickWidth < 50) {
        if (leadingDigit === 5) {
            return tickStep;
        }
        return tickStep / 2;
    }
    if (leadingDigit === 1) {
        return tickStep / 2;
    }
    if (leadingDigit === 2) {
        return tickStep / 4;
    }
    if (leadingDigit === 5) {
        return tickStep / 5;
    }
}

/**
 * Given the range and a dimension, come up with the appropriate
 * scale.
 * Example:
 *      scaleFromExtent([-25, 25], 500) // returns 10
 */
export function scaleFromExtent(
    extent: Coord,
    dimensionConstraint: number,
): number {
    const span = extent[1] - extent[0];
    const scale = dimensionConstraint / span;
    return scale;
}
