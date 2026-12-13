import {
    actions,
    describeCircleGraph,
    getCircleKeyboardConstraint,
    TARGET_SIZE,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    getViewBox,
    group,
    lengthToPixels,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import {
    i18n,
    LINE_WIDTH,
    KNOCKOUT,
    movablePoint,
    pointHandle,
    stadiumPath,
} from "./figure-parts";

import type {Handle, GraphFigures, FigureOptions} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {CircleGraphState} from "@khanacademy/perseus-graph-logic";
import type {SceneNode} from "@khanacademy/perseus-graph-scene";

/** The web's circle drag handle: a pill with six grip dots. */
const CIRCLE_HANDLE_SIZE: vec.Vector2 = [24, 14];
const CIRCLE_HANDLE_DOTS = [-4.4, 0, 4.4].flatMap((x) =>
    [-2.1, 2.1].map((y): vec.Vector2 => [x, y]),
);

export function circleGraph(
    state: CircleGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport, snapStep} = layout;
    const {center, radiusPoint} = state;
    const radius = vec.dist(center, radiusPoint);
    const centerPx = toPixels(viewport, center);
    const [rx, ry] = lengthToPixels(viewport, [radius, radius]);
    const {srCircleShape, srCircleRadiusPoint, srCircleRadius} =
        describeCircleGraph(state, i18n);
    const active = activeHandle === "circle";

    const handles: ReadonlyArray<Handle> = [
        {
            id: "circle",
            kind: "figure",
            label: srCircleShape,
            origin: center,
            center: centerPx,
            distance: (pixel) => {
                // How far out the pixel is, as a fraction of the radius.
                const [dx, dy] = vec.sub(pixel, centerPx);
                const k = Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2);
                if (k <= 1) {
                    return TARGET_SIZE / 2;
                }
                const d = (k - 1) * Math.min(rx, ry);
                return d <= TARGET_SIZE / 2 ? d : null;
            },
            moveTo: (to) => actions.circle.moveCenter(to),
        },
        pointHandle(
            viewport,
            "circle-radius-point",
            radiusPoint,
            `${srCircleRadiusPoint} ${srCircleRadius}`,
            (to) => actions.circle.moveRadiusPoint(to),
            undefined,
            getCircleKeyboardConstraint(center, radiusPoint, snapStep),
        ),
    ];

    const handleTopLeft = vec.sub(centerPx, vec.scale(CIRCLE_HANDLE_SIZE, 0.5));
    return {
        scene: group("figures", [
            group(
                "circle",
                [
                    {
                        kind: "ellipse",
                        id: "circle-outline",
                        center: centerPx,
                        radii: [rx, ry],
                        rotation: 0,
                        paint: {
                            stroke: theme.interactive,
                            strokeWidth: LINE_WIDTH,
                            // The web tints the circle while it's hovered.
                            fill: active ? theme.interactive : "none",
                            fillOpacity: 0.16,
                        },
                    },
                ],
                {clip: getViewBox(viewport)},
            ),
            group("circle-handle", [
                {
                    kind: "path",
                    id: "circle-handle-pill",
                    d: stadiumPath(
                        vec.add(
                            handleTopLeft,
                            vec.scale(CIRCLE_HANDLE_SIZE, 0.5),
                        ),
                        CIRCLE_HANDLE_SIZE,
                    ),
                    paint: {
                        fill: theme.interactive,
                        stroke: KNOCKOUT,
                        strokeWidth: 2,
                    },
                },
                ...CIRCLE_HANDLE_DOTS.map(
                    (offset, i): SceneNode => ({
                        kind: "circle",
                        id: `circle-handle-dot-${i}`,
                        center: vec.add(centerPx, offset),
                        radius: 1.25,
                        paint: {fill: KNOCKOUT},
                    }),
                ),
            ]),
            movablePoint(
                viewport,
                "circle-radius-point",
                radiusPoint,
                theme.interactive,
                activeHandle === "circle-radius-point",
            ),
        ]),
        handles,
    };
}
