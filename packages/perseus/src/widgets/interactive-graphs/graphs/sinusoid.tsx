import {
    getSinusoidCoefficients,
    computeSine,
    getSinusoidKeyboardConstraint,
    actions,
    describeSinusoidGraph,
} from "@khanacademy/perseus-graph-logic";
import * as React from "react";

import {
    usePerseusI18n,
    type I18nContextType,
} from "../../../components/i18n-context";
import {Plot} from "../graph-scene/index";
import useGraphConfig from "../reducer/use-graph-config";

import {ClipToGraphBounds} from "./components/clip-to-graph-bounds";
import {MovablePoint} from "./components/movable-point";
import SRDescInSVG from "./components/sr-description-within-svg";

import type {
    SinusoidGraphState,
    MafsGraphProps,
    Dispatch,
    InteractiveGraphElementSuite,
} from "../types";
import type {NamedSineCoefficient} from "@khanacademy/kmath";

export function renderSinusoidGraph(
    state: SinusoidGraphState,
    dispatch: Dispatch,
    i18n: I18nContextType,
): InteractiveGraphElementSuite {
    return {
        graph: <SinusoidGraph graphState={state} dispatch={dispatch} />,
        interactiveElementsDescription: describeSinusoidGraph(state, i18n)
            .srSinusoidInteractiveElements,
    };
}

type SinusoidGraphProps = MafsGraphProps<SinusoidGraphState>;

function SinusoidGraph(props: SinusoidGraphProps) {
    const {dispatch, graphState} = props;
    const {interactiveColor} = useGraphConfig();
    const i18n = usePerseusI18n();
    const id = React.useId();
    const descriptionId = id + "-description";

    // Destructure the coordinates from the graph state
    // Note: The order of the coordinates is important:
    // The coords[0] is the root and the coords[1] is the first peak
    const {coords, snapStep} = graphState;

    // The coefficients are used to calculate the sinusoid equation, plot the graph, and to indicate
    // to content creators the currently selected "correct answer" in the Content Editor.
    // While we should technically never have invalid coordinates, we want to ensure that
    // we have a fallback so that the graph can still be plotted without crashing.
    const coeffRef = React.useRef<NamedSineCoefficient>({
        amplitude: 1,
        angularFrequency: 1,
        phase: 1,
        verticalOffset: 0,
    });
    const coeffs = getSinusoidCoefficients(coords);

    // If the coefficients are valid, update the reference
    if (coeffs !== undefined) {
        coeffRef.current = coeffs;
    }

    // Aria strings
    const {
        srSinusoidGraph,
        srSinusoidDescription,
        srSinusoidRootPoint,
        srSinusoidPeakPoint,
    } = describeSinusoidGraph(graphState, i18n);

    return (
        <g
            // Outer graph minimal description
            aria-label={srSinusoidGraph}
            aria-describedby={descriptionId}
        >
            <ClipToGraphBounds>
                <Plot.OfX
                    y={(x) => computeSine(x, coeffRef.current)}
                    color={interactiveColor}
                    svgPathProps={{
                        // Use aria-hidden to hide the line from screen readers
                        // so it doesn't read as "image" with no context.
                        // This is okay because the graph has its own aria-label.
                        "aria-hidden": true,
                    }}
                />
            </ClipToGraphBounds>
            {coords.map((coord, i) => (
                <MovablePoint
                    ariaLabel={
                        i === 0 ? srSinusoidRootPoint : srSinusoidPeakPoint
                    }
                    key={"point-" + i}
                    point={coord}
                    sequenceNumber={i + 1}
                    constrain={getSinusoidKeyboardConstraint(
                        coords,
                        snapStep,
                        i,
                    )}
                    onMove={(destination) =>
                        dispatch(actions.sinusoid.movePoint(i, destination))
                    }
                />
            ))}
            <SRDescInSVG id={descriptionId}>
                {srSinusoidDescription}
            </SRDescInSVG>
        </g>
    );
}
