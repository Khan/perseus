import * as KAS from "@khanacademy/kas";
import {lockedFigureColors} from "@khanacademy/perseus-core";
import {
    clampDomain,
    strokeWeights,
    clamp,
    X,
    Y,
} from "@khanacademy/perseus-graph-logic";
import * as React from "react";
import {useState, useEffect} from "react";

import {expand, intervalSize} from "../../../util/interval";
import {Plot} from "../graph-scene/index";
import useGraphConfig from "../reducer/use-graph-config";

import {dashedStrokeStyle} from "./utils";

import type {LockedFunctionType} from "@khanacademy/perseus-core";

const LockedFunction = (props: LockedFunctionType) => {
    const {range} = useGraphConfig();
    type Equation = {
        [k: string]: any;
        eval: (number) => number;
    };
    const [equation, setEquation]: [
        Equation | undefined,
        React.Dispatch<React.SetStateAction<Equation | undefined>>,
    ] = useState();
    const {color, strokeStyle, weight, directionalAxis, domain} = props;
    const plotProps = {
        color: lockedFigureColors[color],
        style: strokeStyle,
        weight: strokeWeights[weight],
    };

    const hasAria = !!props.ariaLabel;

    useEffect(() => {
        // Parsing the equation in a "useEffect" hook saves about 2ms each frame
        //    when the learner is interacting with the graph (i.e. moving points).
        setEquation(KAS.parse(props.equation).expr);
    }, [props.equation]);

    if (typeof equation === "undefined") {
        return null;
    }

    const clampedDomain =
        directionalAxis === "x"
            ? clampDomain(domain, range[X])
            : clampDomain(domain, range[Y]);

    // The domain entirely is outside the bounds of the graph. Don't render.
    if (clampedDomain === null) {
        return null;
    }

    // Clamp the range of the graphed function to a reasonable interval which
    // is determined by the bounds of the graph. Clamping ensures that we do
    // not attempt to graph very large values when a function is asymptotic
    // (Safari can't handle big numbers). Expanding the range beyond the graph
    // bounds ensures that the clamping is invisible to the learner. If we just
    // clamped to the graph bounds, there would be an erroneous line along the
    // edge of the graph where the function is outside the graph bounds.
    const clampedRange =
        directionalAxis === "x"
            ? expand(range[Y], intervalSize(range[Y]))
            : expand(range[X], intervalSize(range[X]));

    return (
        <g
            className="locked-function"
            aria-label={hasAria ? props.ariaLabel : undefined}
            aria-hidden={!hasAria}
            role="img"
            // Weight-scaled dash pattern for dashed figures (see dashedStrokeStyle).
            style={dashedStrokeStyle(strokeStyle === "dashed", weight)}
        >
            {directionalAxis === "x" && (
                <Plot.OfX
                    y={(x) => clamp(equation.eval({x}), ...clampedRange)}
                    domain={clampedDomain}
                    {...plotProps}
                />
            )}
            {directionalAxis === "y" && (
                <Plot.OfY
                    x={(y) => clamp(equation.eval({y}), ...clampedRange)}
                    domain={clampedDomain}
                    {...plotProps}
                />
            )}
        </g>
    );
};

export default LockedFunction;
