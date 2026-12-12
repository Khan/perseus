import {
    dimensionsToPixels,
    vectorsToPixels,
} from "@khanacademy/perseus-graph-logic";

import useGraphConfig from "../reducer/use-graph-config";

import type {vec} from "@khanacademy/perseus-graph-logic";

// The pure conversions are in perseus-graph-logic, shared with Perseus
// Native.
export {
    dimensionsToPixels,
    pixelsToVectors,
    pointToPixel,
} from "@khanacademy/perseus-graph-logic";

export const useTransformVectorsToPixels = (...vectors: vec.Vector2[]) => {
    const graphState = useGraphConfig();
    return vectorsToPixels(vectors, graphState);
};

export const useTransformDimensionsToPixels = (...dimens: vec.Vector2[]) => {
    const graphState = useGraphConfig();
    return dimensionsToPixels(dimens, graphState);
};
