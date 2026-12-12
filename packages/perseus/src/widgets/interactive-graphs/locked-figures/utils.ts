import {getDashArrayForWeight} from "@khanacademy/perseus-graph-logic";

import type {StrokeWeight} from "@khanacademy/perseus-core";
import type * as React from "react";

/**
 * Inline `<g>` style that sets `--mafs-line-stroke-dash-style` to the
 * weight-scaled dash pattern; mafs reads that variable for every dashed
 * primitive (Line, Vector, Polygon, Ellipse, Plot) below. `undefined` for solid
 * figures, so no inline style is emitted.
 */
export function dashedStrokeStyle(
    isDashed: boolean,
    weight: StrokeWeight,
): React.CSSProperties | undefined {
    if (!isDashed) {
        return undefined;
    }
    // Custom properties aren't part of React.CSSProperties, so cast.
    // eslint-disable-next-line no-restricted-syntax
    return {
        "--mafs-line-stroke-dash-style": getDashArrayForWeight(weight),
    } as React.CSSProperties;
}
