import {angles} from "@khanacademy/kmath";
import {
    vec,
    lerp,
    X,
    Y,
    bound,
    TARGET_SIZE,
} from "@khanacademy/perseus-graph-logic";
import {useDrag} from "@use-gesture/react";
import * as React from "react";
import {useRef, useState} from "react";

import {getDependencies} from "../../dependencies";
import {pathBuilder} from "../../util/svg";

import {useDraggable} from "./graphs/use-draggable";
import {useTransformVectorsToPixels} from "./graphs/use-transform";
import useGraphConfig from "./reducer/use-graph-config";

import type {RefObject} from "react";

import "./protractor.css";

const {calculateAngleInDegrees, convertDegreesToRadians} = angles;

const protractorImage =
    "https://cdn.kastatic.org/images/perseus/protractor.svg";

// The vector from the center of the protractor to the top left corner of the
// protractor image, in pixels. Used for positioning.
const centerToTopLeft: vec.Vector2 = [-195, -190];

// The vector from the center of the protractor to the center of the rotation
// handle.
const centerToRotationHandle: vec.Vector2 = [-201, -15];

export function Protractor() {
    const staticUrl = getDependencies().staticUrl;
    const {range, snapStep} = useGraphConfig();
    const [[xMin, xMax], [yMin, yMax]] = range;
    // Position the protractor in the center of the graph (horizontally), and
    // 95% of the way to the bottom of the graph (vertically).
    const initialCenter: vec.Vector2 = [
        lerp(xMin, xMax, 0.5),
        lerp(yMin, yMax, 0.25),
    ];
    const [center, setCenter] = useState<vec.Vector2>(initialCenter);
    const [rotationHandleOffset, setRotationHandleOffset] =
        useState<vec.Vector2>(centerToRotationHandle);

    const draggableRef = useRef<SVGGElement>(null);
    const {dragging} = useDraggable({
        gestureTarget: draggableRef,
        // Keep the protractor's center inside the graph range on
        // mouse drag too — without this, the protractor can be
        // dragged off-graph and "lost." Matches the keyboard
        // constraint below.
        onMove: (point) => setCenter(bound({snapStep, range, point})),
        point: center,
        constrainKeyboardMovement: (point) => bound({snapStep, range, point}),
    });

    const rotationHandleRef = useRef<SVGGElement>(null);
    useDraggablePx({
        gestureTarget: rotationHandleRef,
        onMove: setRotationHandleOffset,
        point: rotationHandleOffset,
        constrain: constrainToCircle,
    });

    const [centerPx] = useTransformVectorsToPixels(center);
    const topLeftPx = vec.add(centerPx, centerToTopLeft);
    const angle =
        calculateAngleInDegrees(rotationHandleOffset) -
        calculateAngleInDegrees(centerToRotationHandle);

    return (
        <g
            ref={draggableRef}
            transform={`translate(${topLeftPx[X]}, ${topLeftPx[Y]}), rotate(${angle})`}
            style={{
                transformOrigin: `${-centerToTopLeft[X]}px ${-centerToTopLeft[Y]}px`,
                cursor: dragging ? "grabbing" : "grab",
            }}
        >
            <image href={staticUrl(protractorImage)} />
            <g
                transform={`translate(5, ${-centerToTopLeft[1]})`}
                ref={rotationHandleRef}
            >
                <RotationArrow />
            </g>
        </g>
    );
}

function RotationArrow() {
    const radius = 175;
    const angleDeg = 10;
    const angleRad = convertDegreesToRadians(angleDeg);
    const endX = radius * (1 - Math.cos(angleRad));
    const endY = radius * -Math.sin(angleRad);
    const rotationArrow = pathBuilder()
        .move(0, 0)
        .circularArc(radius, endX, endY, {sweep: true})
        .build();

    const arrowhead = pathBuilder().move(-8, 0).line(0, 10).line(8, 0).build();

    const targetRadius = TARGET_SIZE / 2;
    return (
        <g className="protractor-rotation-handle">
            <path
                className="protractor-rotation-handle-arrow-arc"
                d={rotationArrow}
            />
            <path
                className="protractor-rotation-handle-arrowhead"
                d={arrowhead}
            />
            <path
                className="protractor-rotation-handle-arrowhead"
                d={arrowhead}
                transform={`translate(${endX}, ${endY}), rotate(${180 + angleDeg})`}
            />
            {/* this invisible ellipse ensures that the click target for the
             * handle is at least 48x48 pixels */}
            <ellipse
                cx="0px"
                cy="-15px"
                rx={targetRadius}
                ry={targetRadius}
                fill="none"
            />
        </g>
    );
}

const protractorRadius = vec.mag(centerToRotationHandle);
function constrainToCircle(edgePoint: vec.Vector2) {
    return vec.withMag(edgePoint, protractorRadius);
}

/* The implementation of useDraggablePx is derived from
 * https://github.com/stevenpetryk/mafs/blob/4520319379a2cc2df8148d8baaef1f85db117103/src/interaction/useMovable.tsx#L20-L83
 * and copied here under the terms of the MIT license.
 *
 * Copyright 2021 Steven Petryk
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 */
function useDraggablePx(args: {
    gestureTarget: RefObject<Element>;
    onMove?: (point: vec.Vector2) => unknown;
    point: vec.Vector2;
    constrain?: (point: vec.Vector2) => vec.Vector2;
}): void {
    const {gestureTarget: target, onMove, point, constrain = (p) => p} = args;

    const pickupPx = React.useRef<vec.Vector2>([0, 0]);

    useDrag(
        (state) => {
            const {event, first, movement: pixelMovement} = state;
            event?.stopPropagation();

            if (first) {
                pickupPx.current = point;
            }
            if (vec.mag(pixelMovement) === 0) {
                return;
            }

            onMove?.(constrain(vec.add(pickupPx.current, pixelMovement)));
        },
        {target, eventOptions: {passive: false}},
    );
}
