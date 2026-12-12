import {angles} from "@khanacademy/kmath";
import {lockedFigureColors} from "@khanacademy/perseus-core";
import {
    vec,
    strokeWeights,
    getIntersectionOfRayWithBox,
    X,
    Y,
} from "@khanacademy/perseus-graph-logic";
import {semanticColor, spacing} from "@khanacademy/wonder-blocks-tokens";
import * as React from "react";

import {Point, Line} from "../graph-scene/index";
import {Arrowhead} from "../graphs/components/arrowhead";
import {Vector} from "../graphs/components/vector";
import {useTransformVectorsToPixels} from "../graphs/use-transform";

import {dashedStrokeStyle} from "./utils";

import type {LockedLineType} from "@khanacademy/perseus-core";
import type {Interval} from "@khanacademy/perseus-graph-logic";

const {calculateAngleInDegrees} = angles;

type Props = LockedLineType & {
    range: [Interval, Interval];
};

const LockedLine = (props: Props) => {
    const {
        color,
        lineStyle,
        kind,
        points,
        showPoint1,
        showPoint2,
        weight,
        ariaLabel,
        range,
    } = props;
    const [point1, point2] = points;

    const hasAria = !!ariaLabel;

    const [tailPx, tipPx] = useTransformVectorsToPixels(
        point2.coord,
        point1.coord,
    );

    function renderLine() {
        if (vec.squareDist(point1.coord, point2.coord) === 0) {
            // Two coincident points don't define a line.
            return null;
        }

        if (kind === "ray") {
            // Rays extend to the end of the graph in one direction.
            const extendedPoint = getIntersectionOfRayWithBox(
                point1.coord,
                point2.coord,
                range,
            );
            return (
                <Vector
                    tail={point1.coord}
                    tip={extendedPoint}
                    color={lockedFigureColors[color]}
                    strokeWidth={strokeWeights[weight]}
                    style={{
                        strokeDasharray:
                            lineStyle === "dashed"
                                ? "var(--mafs-line-stroke-dash-style)"
                                : undefined,
                    }}
                />
            );
        }

        // TODO(benchristel): Split up the segment and line cases into
        //  separate if (...) {} blocks. The ternaries and short-circuiting
        //  && here are confusing, and lead to unnecessary code running in
        //  the line case.
        const LineType = kind === "segment" ? Line.Segment : Line.ThroughPoints;

        let arrowTip =
            kind === "segment"
                ? point2.coord
                : getIntersectionOfRayWithBox(
                      point1.coord,
                      point2.coord,
                      range,
                  );
        const direction = vec.sub(tailPx, tipPx);
        let angle = calculateAngleInDegrees(direction);
        const startArrowHead = kind !== "segment" && (
            <Arrowhead
                angle={angle}
                tip={arrowTip}
                color={lockedFigureColors[color]}
                strokeWidth={strokeWeights[weight]}
            />
        );

        arrowTip =
            kind === "segment"
                ? point1.coord
                : getIntersectionOfRayWithBox(
                      point2.coord,
                      point1.coord,
                      range,
                  );
        angle = angle > 180 ? angle - 180 : angle + 180;
        const endArrowHead = kind !== "segment" && (
            <Arrowhead
                angle={angle}
                tip={arrowTip}
                color={lockedFigureColors[color]}
                strokeWidth={strokeWeights[weight]}
            />
        );

        return (
            <>
                {startArrowHead}
                <LineType
                    point1={point1.coord}
                    point2={point2.coord}
                    color={lockedFigureColors[color]}
                    weight={strokeWeights[weight]}
                    style={lineStyle}
                />
                {endArrowHead}
            </>
        );
    }

    return (
        <g
            className={kind === "ray" ? "locked-ray" : "locked-line"}
            aria-label={hasAria ? ariaLabel : undefined}
            aria-hidden={!hasAria}
            role="img"
            // Weight-scaled dash pattern for dashed figures (see dashedStrokeStyle).
            style={dashedStrokeStyle(lineStyle === "dashed", weight)}
        >
            {renderLine()}
            {showPoint1 && (
                <Point
                    x={point1.coord[X]}
                    y={point1.coord[Y]}
                    svgCircleProps={{
                        style: {
                            fill: point1.filled
                                ? lockedFigureColors[point1.color]
                                : semanticColor.core.background.base.default,
                            stroke: lockedFigureColors[point1.color],
                            strokeWidth: spacing.xxxxSmall_2,
                        },
                    }}
                />
            )}
            {showPoint2 && (
                <Point
                    x={point2.coord[X]}
                    y={point2.coord[Y]}
                    svgCircleProps={{
                        style: {
                            fill: point2.filled
                                ? lockedFigureColors[point2.color]
                                : semanticColor.core.background.base.default,
                            stroke: lockedFigureColors[point2.color],
                            strokeWidth: spacing.xxxxSmall_2,
                        },
                    }}
                />
            )}
        </g>
    );
};

export default LockedLine;
