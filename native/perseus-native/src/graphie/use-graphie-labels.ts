import {useFontData} from "@math-blocks/react-common";
import * as React from "react";

import {useTextFonts} from "../ui/text-fonts";

import {recordGraphieLabels} from "./graphie-labels";

import type {GraphieData} from "./graphie-data";
import type {GraphieLabels} from "./graphie-labels";

/**
 * A graphie's labels as a picture, recorded again when the data or size
 * changes. A replaced picture is disposed of a frame later, once the canvas
 * has stopped drawing it.
 */
export function useGraphieLabels(
    data: GraphieData | null,
    width: number,
    height: number,
    scale: number,
): GraphieLabels | null {
    const fontData = useFontData("Graphie");
    const textFonts = useTextFonts();
    const labels = React.useMemo(
        () =>
            data == null || width <= 0 || height <= 0
                ? null
                : recordGraphieLabels(
                      data,
                      {width, height, scale},
                      fontData,
                      textFonts,
                  ),
        [data, width, height, scale, fontData, textFonts],
    );
    React.useEffect(() => {
        if (labels == null) {
            return;
        }
        return () => {
            requestAnimationFrame(() => labels.picture.dispose());
        };
    }, [labels]);
    return labels;
}
