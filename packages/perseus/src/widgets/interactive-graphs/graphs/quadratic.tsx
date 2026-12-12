import {
    getQuadraticKeyboardConstraint,
    actions,
    resolvePointLabel,
    getQuadraticPointString,
    describeQuadraticGraph,
    getQuadraticCoefficients,
} from "@khanacademy/perseus-graph-logic";
import * as React from "react";

import {usePerseusI18n} from "../../../components/i18n-context";
import {Plot} from "../graph-scene/index";
import useGraphConfig from "../reducer/use-graph-config";

import {ClipToGraphBounds} from "./components/clip-to-graph-bounds";
import {MovablePoint} from "./components/movable-point";
import SRDescInSVG from "./components/sr-description-within-svg";

import type {I18nContextType} from "../../../components/i18n-context";
import type {
    QuadraticGraphState,
    MafsGraphProps,
    Dispatch,
    InteractiveGraphElementSuite,
} from "../types";
import type {QuadraticCoefficient} from "@khanacademy/kmath";

export function renderQuadraticGraph(
    state: QuadraticGraphState,
    dispatch: Dispatch,
    i18n: I18nContextType,
): InteractiveGraphElementSuite {
    return {
        graph: <QuadraticGraph graphState={state} dispatch={dispatch} />,
        interactiveElementsDescription: describeQuadraticGraph(state, i18n)
            .srQuadraticInteractiveElements,
    };
}

type QuadraticGraphProps = MafsGraphProps<QuadraticGraphState>;

function QuadraticGraph(props: QuadraticGraphProps) {
    const {dispatch, graphState} = props;

    const {coords, pointLabels, snapStep} = graphState;
    const {interactiveColor} = useGraphConfig();

    const {strings, locale} = usePerseusI18n();
    const id = React.useId();
    const quadraticDirectionId = id + "-direction";
    const quadraticVertexId = id + "-vertex";
    const quadraticInterceptsId = id + "-intercepts";

    // The coefficients are used to calculate the quadratic equation, plot the graph, and to indicate
    // to content creators the currently selected "correct answer". ex: y = 0.200x^2 + 0.000x + 0.000
    // While we should technically never have invalid coordinates, we want to ensure that we have a fallback
    const coeffRef = React.useRef<QuadraticCoefficient>([0, 0, 0]);
    const coeffs = getQuadraticCoefficients(coords);
    if (coeffs !== undefined) {
        coeffRef.current = coeffs;
    }

    // Destructure the coefficients for calculating the quadratic equation
    const [a, b, c] = coeffRef.current;

    // Calculate the y value based on the current x value
    const y = (x) => (a * x + b) * x + c;

    // Aria strings
    const {
        srQuadraticGraph,
        srQuadraticDirection,
        srQuadraticVertex,
        srQuadraticXIntercepts,
        srQuadraticYIntercept,
    } = describeQuadraticGraph(graphState, {strings, locale});

    return (
        <g
            // Outer graph minimal description
            aria-label={srQuadraticGraph}
            aria-describedby={`${quadraticDirectionId} ${quadraticVertexId} ${quadraticInterceptsId}`}
        >
            <ClipToGraphBounds>
                <Plot.OfX
                    y={y}
                    color={interactiveColor}
                    svgPathProps={{
                        // Use aria-hidden to hide the line from screen readers
                        // so it doesn't read as "image" with no context.
                        // This is okay because the graph has its own aria-label.
                        "aria-hidden": true,
                    }}
                />
            </ClipToGraphBounds>
            {coords.map((coord, i) => {
                const srQuadraticPoint = getQuadraticPointString(
                    resolvePointLabel(pointLabels, i),
                    coord,
                    strings,
                    locale,
                );
                // Vertex might not exist if the quadratic graph is a line
                const srVertex = srQuadraticVertex
                    ? ` ${srQuadraticVertex}`
                    : "";

                return (
                    <MovablePoint
                        key={"point-" + i}
                        ariaLabel={`${srQuadraticPoint}${srVertex}`}
                        point={coord}
                        sequenceNumber={i + 1}
                        constrain={getQuadraticKeyboardConstraint(
                            coords,
                            snapStep,
                            i,
                        )}
                        onMove={(destination) =>
                            dispatch(
                                actions.quadratic.movePoint(i, destination),
                            )
                        }
                    />
                );
            })}
            {/* Hidden elements to provide the descriptions for the
                `aria-describedby` properties */}
            {srQuadraticDirection && (
                <SRDescInSVG id={quadraticDirectionId}>
                    {srQuadraticDirection}
                </SRDescInSVG>
            )}
            {srQuadraticVertex && (
                <SRDescInSVG id={quadraticVertexId}>
                    {srQuadraticVertex}
                </SRDescInSVG>
            )}
            <SRDescInSVG id={quadraticInterceptsId}>
                {srQuadraticXIntercepts
                    ? `${srQuadraticXIntercepts} ${srQuadraticYIntercept}`
                    : `${srQuadraticYIntercept}`}
            </SRDescInSVG>
        </g>
    );
}
