import {
    getAbsoluteValueKeyboardConstraint,
    X,
    Y,
    actions,
    describeAbsoluteValueGraph,
    srFormatNumber,
    getAbsoluteValueCoefficients,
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
    AbsoluteValueGraphState,
    Dispatch,
    InteractiveGraphElementSuite,
    MafsGraphProps,
} from "../types";
import type {AbsoluteValueCoefficients} from "@khanacademy/perseus-graph-logic";

export function renderAbsoluteValueGraph(
    state: AbsoluteValueGraphState,
    dispatch: Dispatch,
    i18n: I18nContextType,
): InteractiveGraphElementSuite {
    return {
        graph: <AbsoluteValueGraph graphState={state} dispatch={dispatch} />,
        interactiveElementsDescription: getAbsoluteValueDescription(
            state,
            i18n,
        ),
    };
}

type AbsoluteValueGraphProps = MafsGraphProps<AbsoluteValueGraphState>;

function AbsoluteValueGraph(props: AbsoluteValueGraphProps) {
    const {dispatch, graphState} = props;
    const {interactiveColor} = useGraphConfig();
    const i18n = usePerseusI18n();
    const id = React.useId();
    const descriptionId = id + "-description";
    const slopeDescriptionId = id + "-slope";

    const {coords, snapStep} = graphState;

    // Cache last valid coefficients to protect against transient invalid
    // states that can occur mid-drag (e.g., both points on the same x).
    const coeffRef = React.useRef<AbsoluteValueCoefficients>({
        m: 1,
        h: 0,
        v: 0,
    });
    const coeffs = getAbsoluteValueCoefficients(coords);
    if (Number.isFinite(coeffs.m)) {
        coeffRef.current = coeffs;
    }

    const {m, h, v} = coeffRef.current;

    const {
        srAbsoluteValueGraph,
        srAbsoluteValueVertexPoint,
        srAbsoluteValueArmPoint,
        srAbsoluteValueDescription: srDescription,
        srAbsoluteValueSlope,
    } = describeAbsoluteValueGraph(graphState, i18n);

    return (
        <g aria-label={srAbsoluteValueGraph} aria-describedby={descriptionId}>
            <ClipToGraphBounds>
                <Plot.OfX
                    y={(x) => m * Math.abs(x - h) + v}
                    color={interactiveColor}
                    svgPathProps={{
                        "aria-hidden": true,
                    }}
                />
            </ClipToGraphBounds>
            {coords.map((coord, i) => (
                <MovablePoint
                    key={"point-" + i}
                    ariaLabel={
                        i === 0
                            ? srAbsoluteValueVertexPoint
                            : srAbsoluteValueArmPoint
                    }
                    // The arm point (index 1) determines the slope, so it
                    // carries the slope description; the vertex (index 0)
                    // does not.
                    ariaDescribedBy={i === 1 ? slopeDescriptionId : undefined}
                    point={coord}
                    sequenceNumber={i + 1}
                    constrain={getAbsoluteValueKeyboardConstraint(
                        coords,
                        snapStep,
                        i,
                    )}
                    onMove={(destination) =>
                        dispatch(
                            actions.absoluteValue.movePoint(i, destination),
                        )
                    }
                />
            ))}
            <SRDescInSVG id={descriptionId}>{srDescription}</SRDescInSVG>
            <SRDescInSVG id={slopeDescriptionId}>
                {srAbsoluteValueSlope}
            </SRDescInSVG>
        </g>
    );
}

function getAbsoluteValueDescription(
    state: AbsoluteValueGraphState,
    i18n: I18nContextType,
): string {
    const {strings} = i18n;
    const {coords} = state;
    const {locale} = i18n;
    const [p1, p2] = coords;
    const slope = getAbsoluteValueCoefficients(coords).m;

    return strings.srInteractiveElements({
        elements: strings.srAbsoluteValueInteractiveElements({
            point1X: srFormatNumber(p1[X], locale),
            point1Y: srFormatNumber(p1[Y], locale),
            point2X: srFormatNumber(p2[X], locale),
            point2Y: srFormatNumber(p2[Y], locale),
            slope: srFormatNumber(slope, locale),
        }),
    });
}
