import {coefficients as kmathCoefficients} from "@khanacademy/kmath";
import {
    getExponentialKeyboardConstraint,
    actions,
    describeExponentialGraph,
    getAsymptoteHandleCoord,
    skipAsymptoteKeyboardOverPoint,
} from "@khanacademy/perseus-graph-logic";
import * as React from "react";

import {
    usePerseusI18n,
    type I18nContextType,
} from "../../../components/i18n-context";
import {Plot} from "../graph-scene/index";
import useGraphConfig from "../reducer/use-graph-config";

import {ClipToGraphBounds} from "./components/clip-to-graph-bounds";
import {MovableAsymptote} from "./components/movable-asymptote";
import {MovablePoint} from "./components/movable-point";
import SRDescInSVG from "./components/sr-description-within-svg";
import {useTransformVectorsToPixels} from "./use-transform";

import type {
    ExponentialGraphState,
    MafsGraphProps,
    Dispatch,
    InteractiveGraphElementSuite,
} from "../types";
import type {ExponentialCoefficient} from "@khanacademy/kmath";
import type {vec} from "@khanacademy/perseus-graph-logic";

const {getExponentialCoefficients} = kmathCoefficients;

export function renderExponentialGraph(
    state: ExponentialGraphState,
    dispatch: Dispatch,
    i18n: I18nContextType,
): InteractiveGraphElementSuite {
    return {
        graph: <ExponentialGraph graphState={state} dispatch={dispatch} />,
        interactiveElementsDescription: describeExponentialGraph(state, i18n)
            .srExponentialInteractiveElements,
    };
}

type ExponentialGraphProps = MafsGraphProps<ExponentialGraphState>;

function ExponentialGraph(props: ExponentialGraphProps) {
    const {dispatch, graphState} = props;
    const {interactiveColor, range} = useGraphConfig();
    const i18n = usePerseusI18n();
    const id = React.useId();
    const descriptionId = id + "-description";

    const {coords, asymptote, snapStep} = graphState;

    // When the asymptote sits between the two points there is no valid
    // exponential that fits — coeffs will be undefined, and we skip
    // rendering the curve below.
    const coeffs = getExponentialCoefficients(coords, asymptote);

    const asymptoteY = asymptote;
    const yMin = range[1][0];
    const yMax = range[1][1];
    const yPadding = (yMax - yMin) * 4;

    // Aria strings
    const {
        srExponentialGraph,
        srExponentialDescription,
        srExponentialPoint1,
        srExponentialPoint2,
        srExponentialAsymptote,
    } = describeExponentialGraph(graphState, i18n);

    // The asymptote is a full-width horizontal line.
    const asymptoteLeft: vec.Vector2 = [range[0][0], asymptoteY];
    const asymptoteRight: vec.Vector2 = [range[0][1], asymptoteY];
    const handleCoord = getAsymptoteHandleCoord("horizontal", range, asymptote);

    const [leftPx, rightPx, midPx] = useTransformVectorsToPixels(
        asymptoteLeft,
        asymptoteRight,
        handleCoord,
    );

    return (
        <g aria-label={srExponentialGraph} aria-describedby={descriptionId}>
            <MovableAsymptote
                start={leftPx}
                end={rightPx}
                mid={midPx}
                point={handleCoord}
                onMove={(newPoint) =>
                    dispatch(actions.exponential.moveCenter(newPoint))
                }
                constrainKeyboardMovement={(p) =>
                    skipAsymptoteKeyboardOverPoint(
                        p,
                        asymptote,
                        coords,
                        handleCoord,
                        snapStep,
                        "horizontal",
                    )
                }
                orientation="horizontal"
                ariaLabel={srExponentialAsymptote}
            >
                {coeffs !== undefined && (
                    <ClipToGraphBounds>
                        <Plot.OfX
                            y={(x) => {
                                const y = computeExponential(x, coeffs);
                                if (
                                    y < yMin - yPadding ||
                                    y > yMax + yPadding
                                ) {
                                    return NaN;
                                }
                                return y;
                            }}
                            color={interactiveColor}
                            svgPathProps={{
                                "aria-hidden": true,
                                style: {pointerEvents: "none"},
                            }}
                        />
                    </ClipToGraphBounds>
                )}
            </MovableAsymptote>
            {coords.map((coord, i) => (
                <MovablePoint
                    ariaLabel={
                        i === 0 ? srExponentialPoint1 : srExponentialPoint2
                    }
                    key={"point-" + i}
                    point={coord}
                    sequenceNumber={i + 1}
                    constrain={getExponentialKeyboardConstraint(
                        coords,
                        asymptote,
                        snapStep,
                        i,
                        range,
                    )}
                    onMove={(destination) =>
                        dispatch(actions.exponential.movePoint(i, destination))
                    }
                />
            ))}
            <SRDescInSVG id={descriptionId}>
                {srExponentialDescription}
            </SRDescInSVG>
        </g>
    );
}

// Plot an exponential of the form: f(x) = a * e^(b * x) + c
const computeExponential = function (
    x: number,
    coefficients: ExponentialCoefficient,
) {
    const {a, b, c} = coefficients;
    return a * Math.exp(b * x) + c;
};
