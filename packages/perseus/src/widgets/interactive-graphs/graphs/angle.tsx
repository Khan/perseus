import {
    getAngleSideConstraint,
    X,
    Y,
    actions,
    trimRange,
    describeAngleGraph,
    srFormatNumber,
    getIntersectionOfRayWithBox,
} from "@khanacademy/perseus-graph-logic";
import * as React from "react";

import {usePerseusI18n} from "../../../components/i18n-context";
import useGraphConfig from "../reducer/use-graph-config";

import {Angle} from "./components/angle-indicators";
import {MovablePoint} from "./components/movable-point";
import SRDescInSVG from "./components/sr-description-within-svg";
import {SVGLine} from "./components/svg-line";
import {Vector} from "./components/vector";
import {useTransformVectorsToPixels} from "./use-transform";

import type {I18nContextType} from "../../../components/i18n-context";
import type {
    AngleGraphState,
    Dispatch,
    InteractiveGraphElementSuite,
    MafsGraphProps,
} from "../types";
import type {CollinearTuple} from "@khanacademy/perseus-core";
import type {vec} from "@khanacademy/perseus-graph-logic";

type AngleGraphProps = MafsGraphProps<AngleGraphState>;

export function renderAngleGraph(
    state: AngleGraphState,
    dispatch: Dispatch,
    i18n: I18nContextType,
): InteractiveGraphElementSuite {
    return {
        graph: <AngleGraph graphState={state} dispatch={dispatch} />,
        interactiveElementsDescription: getAngleGraphDescription(state, i18n),
    };
}

function AngleGraph(props: AngleGraphProps) {
    const {dispatch, graphState} = props;
    const {graphDimensionsInPixels, interactiveColor} = useGraphConfig();
    const i18n = usePerseusI18n();
    const id = React.useId();
    const descriptionId = id + "-description";

    const {coords, showAngles, range, allowReflexAngles, snapDegrees} =
        graphState;

    // Break the coords into the two end points and the center point
    const endPoints: [vec.Vector2, vec.Vector2] = [coords[0], coords[2]];
    const centerPoint = coords[1];

    // Convert the vectors to pixels for rendering the svg lines
    const angleLines: CollinearTuple[] = [
        [centerPoint, endPoints[0]],
        [centerPoint, endPoints[1]],
    ];

    // eslint-disable-next-line no-restricted-syntax
    const linePixelCoords = [
        useTransformVectorsToPixels(centerPoint, endPoints[0]),
        useTransformVectorsToPixels(centerPoint, endPoints[1]),
    ] as CollinearTuple[];

    // Create the SVG lines for the angle
    const svgLines = linePixelCoords.map(([startPtPx, endPtPx], i) => {
        const trimmedRange = trimRange(range, graphDimensionsInPixels);
        const endExtend = getIntersectionOfRayWithBox(
            angleLines[i][0],
            angleLines[i][1],
            trimmedRange,
        );

        return (
            <g key={`line-${i}`}>
                <SVGLine
                    start={startPtPx}
                    end={endPtPx}
                    style={{
                        stroke: interactiveColor,
                        strokeWidth: "var(--movable-line-stroke-weight)",
                    }}
                    testId="angle-graph__line"
                />
                <Vector
                    tail={angleLines[i][1]}
                    tip={endExtend}
                    testId="angle-graph__vector"
                />
            </g>
        );
    });

    // Create the angle indicator parameters
    const angleParams = {
        vertex: centerPoint,
        coords: endPoints,
        allowReflexAngles: allowReflexAngles || false, // Whether to allow reflex angles or not
        snapDegrees: snapDegrees || 1, // The multiple of degrees to snap to
        range: range,
        showAngles: showAngles || false, // Whether to show the angle or not
    };

    // Aria strings
    const {
        srAngleGraphAriaLabel,
        srAngleGraphAriaDescription,
        srAngleStartingSide,
        srAngleEndingSide,
        srAngleVertex,
    } = describeAngleGraph(graphState, i18n);

    // Render the lines, angle, and then movable points
    return (
        <g aria-label={srAngleGraphAriaLabel} aria-describedby={descriptionId}>
            {svgLines}
            <Angle {...angleParams} />
            {/* vertex */}
            <MovablePoint
                point={coords[1]}
                sequenceNumber={1}
                constrain={(p) => p}
                onMove={(destination: vec.Vector2) =>
                    dispatch(actions.angle.movePoint(1, destination))
                }
                ariaLabel={srAngleVertex}
            />
            {/* side 1 */}
            <MovablePoint
                point={coords[0]}
                sequenceNumber={2}
                constrain={getAngleSideConstraint(
                    coords[0],
                    coords[1],
                    snapDegrees || 1,
                )}
                onMove={(destination: vec.Vector2) =>
                    dispatch(actions.angle.movePoint(0, destination))
                }
                ariaLabel={srAngleEndingSide}
            />
            {/* side 2 */}
            <MovablePoint
                point={coords[2]}
                sequenceNumber={3}
                constrain={getAngleSideConstraint(
                    coords[2],
                    coords[1],
                    snapDegrees || 1,
                )}
                onMove={(destination: vec.Vector2) =>
                    dispatch(actions.angle.movePoint(2, destination))
                }
                ariaLabel={srAngleStartingSide}
            />
            <SRDescInSVG id={descriptionId}>
                {srAngleGraphAriaDescription}
            </SRDescInSVG>
        </g>
    );
}

function getAngleGraphDescription(
    state: AngleGraphState,
    i18n: I18nContextType,
): string {
    const {strings, locale} = i18n;
    const {coords} = state;

    return strings.srInteractiveElements({
        elements: strings.srAngleInteractiveElements({
            vertexX: srFormatNumber(coords[1][X], locale),
            vertexY: srFormatNumber(coords[1][Y], locale),
            startingSideX: srFormatNumber(coords[2][X], locale),
            startingSideY: srFormatNumber(coords[2][Y], locale),
            endingSideX: srFormatNumber(coords[0][X], locale),
            endingSideY: srFormatNumber(coords[0][Y], locale),
        }),
    });
}
