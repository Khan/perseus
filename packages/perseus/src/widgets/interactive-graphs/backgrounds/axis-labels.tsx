import {
    X,
    Y,
    fontSize,
    getLabelTransform,
} from "@khanacademy/perseus-graph-logic";
import React from "react";

import {getDependencies} from "../../../dependencies";
import {replaceOutsideTeX} from "../../../util/math-only-parser";
import useGraphConfig from "../reducer/use-graph-config";

import type {I18nContextType} from "../../../components/i18n-context";

export default function AxisLabels({
    i18n,
    xAxisLabelLocation,
    yAxisLabelLocation,
}: {
    i18n: I18nContextType;
    xAxisLabelLocation: [number, number];
    yAxisLabelLocation: [number, number];
}) {
    const {labels, labelLocation} = useGraphConfig();

    const [xAxisLabelText, yAxisLabelText] = labels;

    // Get the transform for the labels
    const {xLabelTransform, yLabelTransform} = getLabelTransform(labelLocation);

    const {TeX} = getDependencies();

    return (
        <>
            <span
                // Reading the axis labels by themselves is mostly unhelpful
                // for screen reader users, so we should hide them to avoid
                // confusion. Instead, the axis labels should be included as
                // part of the graph description by content authors.
                aria-hidden={true}
                style={{
                    position: "absolute",
                    // eslint-disable-next-line @khanacademy/wonder-blocks/require-logical-properties-for-rtl -- physical X/Y: authored LTR coordinate (math/graph/image); content doesn't flip with page direction, so converting to logical insets would misplace/misalign it in RTL
                    left: xAxisLabelLocation[X],
                    // eslint-disable-next-line @khanacademy/wonder-blocks/require-logical-properties-for-rtl -- physical X/Y: authored LTR coordinate (math/graph/image); content doesn't flip with page direction, so converting to logical insets would misplace/misalign it in RTL
                    top: xAxisLabelLocation[Y],
                    // Using `fontSize` instead of semantic tokens here in
                    // order to stay consistent with our graph calculations.
                    fontSize: fontSize + "px",
                    transform: xLabelTransform,
                }}
            >
                <TeX>{replaceOutsideTeX(xAxisLabelText)}</TeX>
            </span>
            <span
                // Reading the axis labels by themselves is mostly unhelpful
                // for screen reader users, so we should hide them to avoid
                // confusion. Instead, the axis labels should be included as
                // part of the graph description by content authors.
                aria-hidden={true}
                style={{
                    position: "absolute",
                    // eslint-disable-next-line @khanacademy/wonder-blocks/require-logical-properties-for-rtl -- physical X/Y: authored LTR coordinate (math/graph/image); content doesn't flip with page direction, so converting to logical insets would misplace/misalign it in RTL
                    left: yAxisLabelLocation[X],
                    // eslint-disable-next-line @khanacademy/wonder-blocks/require-logical-properties-for-rtl -- physical X/Y: authored LTR coordinate (math/graph/image); content doesn't flip with page direction, so converting to logical insets would misplace/misalign it in RTL
                    top: yAxisLabelLocation[Y],
                    // Using `fontSize` instead of semantic tokens here in
                    // order to stay consistent with our graph calculations.
                    fontSize: fontSize + "px",
                    transform: yLabelTransform,
                }}
            >
                <TeX>{replaceOutsideTeX(yAxisLabelText)}</TeX>
            </span>
        </>
    );
}
