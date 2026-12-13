import {
    describeCircleGraph,
    describeExponentialGraph,
    describeLinearGraph,
    describeLinearSystemGraph,
    describeLogarithmGraph,
    describePointGraph,
    describePolygonGraph,
    describeQuadraticGraph,
    describeRayGraph,
    describeSegmentGraph,
    describeSinusoidGraph,
    describeTangentGraph,
    describeVectorGraph,
    getAbsoluteValueCoefficients,
    srFormatNumber,
} from "@khanacademy/perseus-graph-logic";
import {UnreachableCaseError} from "@khanacademy/wonder-stuff-core";

import {strings} from "../../strings";

import {i18n} from "./figure-parts";

import type {GraphLayout} from "./graph-layout";
import type {InteractiveGraphState} from "@khanacademy/perseus-graph-logic";

/**
 * What the graph's interactive elements are and where they sit, as the web
 * reads after the graph's label.
 */
export function describeInteractiveElements(
    state: InteractiveGraphState,
    markings: GraphLayout["markings"],
): string | null {
    const {locale} = i18n;
    const format = (n: number) => srFormatNumber(n, locale);
    switch (state.type) {
        case "point":
            return describePointGraph(state, i18n);
        case "segment":
            return describeSegmentGraph(state, i18n)
                .srSegmentInteractiveElements;
        case "linear":
            return describeLinearGraph(state, i18n).srLinearInteractiveElement;
        case "linear-system":
            return describeLinearSystemGraph(state, i18n)
                .srLinearSystemInteractiveElements;
        case "ray":
            return describeRayGraph(state, i18n).srRayInteractiveElement;
        case "polygon":
            return describePolygonGraph(state, i18n, markings)
                .srPolygonInteractiveElements;
        case "circle":
            return describeCircleGraph(state, i18n).srCircleInteractiveElement;
        case "vector":
            return describeVectorGraph(state, i18n).srVectorInteractiveElement;
        case "quadratic":
            return describeQuadraticGraph(state, i18n)
                .srQuadraticInteractiveElements;
        case "sinusoid":
            return describeSinusoidGraph(state, i18n)
                .srSinusoidInteractiveElements;
        case "tangent":
            return describeTangentGraph(state, i18n)
                .srTangentInteractiveElements;
        case "exponential":
            return describeExponentialGraph(state, i18n)
                .srExponentialInteractiveElements;
        case "logarithm":
            return describeLogarithmGraph(state, i18n)
                .srLogarithmInteractiveElements;
        case "absolute-value": {
            // The web builds these two in the graphs' components.
            const [p1, p2] = state.coords;
            return i18n.strings.srInteractiveElements({
                elements: strings.srAbsoluteValueInteractiveElements({
                    point1X: format(p1[0]),
                    point1Y: format(p1[1]),
                    point2X: format(p2[0]),
                    point2Y: format(p2[1]),
                    slope: format(getAbsoluteValueCoefficients(state.coords).m),
                }),
            });
        }
        case "angle": {
            const [endingSide, vertex, startingSide] = state.coords;
            return i18n.strings.srInteractiveElements({
                elements: strings.srAngleInteractiveElements({
                    vertexX: format(vertex[0]),
                    vertexY: format(vertex[1]),
                    startingSideX: format(startingSide[0]),
                    startingSideY: format(startingSide[1]),
                    endingSideX: format(endingSide[0]),
                    endingSideY: format(endingSide[1]),
                }),
            });
        }
        case "none":
            return null;
        default:
            throw new UnreachableCaseError(state);
    }
}

/**
 * What a screen reader says for the whole graph: the author's label and
 * description, then its interactive elements, in the web's order.
 */
export function describeGraph(
    state: InteractiveGraphState,
    markings: GraphLayout["markings"],
    label: string | undefined,
    description: string | undefined,
): string {
    return [label, description, describeInteractiveElements(state, markings)]
        .filter((part): part is string => part != null && part !== "")
        .join(" ");
}
