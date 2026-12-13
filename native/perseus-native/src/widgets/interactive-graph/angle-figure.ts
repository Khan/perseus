import {angles, geometry} from "@khanacademy/kmath";
import {
    actions,
    describeAngleGraph,
    getAngleSideConstraint,
    getIntersectionOfRayWithBox,
    shouldDrawArcOutside,
    trimRange,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    arrowhead,
    getScale,
    group,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import {i18n, LINE_WIDTH, movablePoint, pointHandle} from "./figure-parts";

import type {GraphFigures, FigureOptions} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {AngleGraphState} from "@khanacademy/perseus-graph-logic";
import type {SceneNode, Viewport} from "@khanacademy/perseus-graph-scene";

const ANGLE_ARC_RADIUS = 2;

/**
 * Where the web puts an angle's measure: along the angle's bisector,
 * outside the arc.
 */
function angleBisectorPoint(
    point1: vec.Vector2,
    point2: vec.Vector2,
    vertex: vec.Vector2,
    isReflex: boolean,
    allowReflex: boolean,
): vec.Vector2 {
    const [ax, ay] = vec.sub(point1, vertex);
    const [bx, by] = vec.sub(point2, vertex);
    const angleA = Math.atan2(ay, ax);
    const angleB = Math.atan2(by, bx);
    let average = (angleA + angleB) / 2;
    const between = Math.abs(angleA - angleB);
    if (allowReflex) {
        if ((between <= Math.PI && isReflex) || angleB > angleA) {
            average += Math.PI;
        }
    } else if (between > Math.PI) {
        average -= Math.PI;
    }
    const distance = ANGLE_ARC_RADIUS * 1.75;
    return vec.add(vertex, [
        Math.cos(average) * distance,
        Math.sin(average) * distance,
    ]);
}

/**
 * The web's angle indicator: an arc, or a square for a right angle, and
 * the angle's measure when the graph shows angles.
 */
function angleIndicator(
    state: AngleGraphState,
    viewport: Viewport,
    color: string,
): ReadonlyArray<SceneNode> {
    const [first, vertex, last] = state.coords;
    const allowReflex = state.allowReflexAngles ?? false;
    const ends: [vec.Vector2, vec.Vector2] = [first, last];
    const areClockwise = geometry.clockwise([...ends, vertex]);
    const [point1, point2] =
        areClockwise && !allowReflex ? ends : [last, first];

    const startAngle = angles.getAngleFromVertex(point1, vertex);
    const endAngle = angles.getAngleFromVertex(point2, vertex);
    const angle = (startAngle + 360 - endAngle) % 360;
    const isReflex = angle > 180;

    const toArc = (p: vec.Vector2) =>
        vec.add(
            vertex,
            vec.scale(
                vec.sub(p, vertex),
                ANGLE_ARC_RADIUS / vec.dist(vertex, p),
            ),
        );
    const start = toArc(point1);
    const end = toArc(point2);
    const corner = vec.add(
        vertex,
        vec.add(vec.sub(start, vertex), vec.sub(end, vertex)),
    );
    const isOutside = shouldDrawArcOutside(corner, vertex, state.range, [
        [vertex, point1],
        [vertex, point2],
    ]);
    const largeArc = isOutside || isReflex;
    // The web draws the arc in graph units, where y points up; on screen
    // the arc turns the other way.
    const sweep = !(isOutside && isReflex);

    const [sx, sy] = getScale(viewport);
    const [startPx, endPx, cornerPx] = [start, end, corner].map((p) =>
        toPixels(viewport, p),
    );
    const paint = {
        stroke: color,
        strokeWidth: 0.1 * Math.min(sx, sy),
        fill: "none",
    };
    const nodes: Array<SceneNode> = [
        Math.round(angle) === 90
            ? {
                  kind: "polyline",
                  id: "angle-right-angle",
                  points: [startPx, cornerPx, endPx],
                  paint,
              }
            : {
                  kind: "path",
                  id: "angle-arc",
                  d:
                      `M${startPx[0]} ${startPx[1]}` +
                      `A${ANGLE_ARC_RADIUS * sx} ${ANGLE_ARC_RADIUS * sy} 0 ` +
                      `${largeArc ? 1 : 0} ${sweep ? 1 : 0} ` +
                      `${endPx[0]} ${endPx[1]}`,
                  paint,
              },
    ];
    if (state.showAngles === true) {
        nodes.push({
            kind: "text",
            id: "angle-measure",
            position: toPixels(
                viewport,
                angleBisectorPoint(
                    point1,
                    point2,
                    vertex,
                    isReflex,
                    allowReflex,
                ),
            ),
            text: `${Math.round(angle)}°`,
            fontSize: 16,
            fontWeight: "bold",
            anchor: "middle",
            baseline: "middle",
            color,
        });
    }
    return nodes;
}

export function angleGraph(
    state: AngleGraphState,
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
): GraphFigures {
    const {viewport} = layout;
    const {coords} = state;
    const vertex = coords[1];
    const snapDegrees = state.snapDegrees ?? 1;
    const {srAngleVertex, srAngleEndingSide, srAngleStartingSide} =
        describeAngleGraph(state, i18n);
    // Each side runs from the vertex through its point, then on to the
    // graph's edge as a vector, as on the web.
    const box = trimRange(state.range, [viewport.width, viewport.height]);
    const sides = [coords[0], coords[2]].flatMap((point, i): SceneNode[] => {
        const edge = getIntersectionOfRayWithBox(vertex, point, box);
        const pointPx = toPixels(viewport, point);
        const edgePx = toPixels(viewport, edge);
        const paint = {stroke: theme.interactive, strokeWidth: LINE_WIDTH};
        const direction = vec.sub(edgePx, pointPx);
        return [
            {
                kind: "line",
                id: `angle-side-${i}`,
                from: toPixels(viewport, vertex),
                to: pointPx,
                paint,
            },
            {
                kind: "line",
                id: `angle-side-${i}-extension`,
                from: pointPx,
                to: edgePx,
                paint,
            },
            arrowhead(
                viewport,
                `angle-side-${i}-arrow`,
                edge,
                (Math.atan2(direction[1], direction[0]) * 180) / Math.PI,
                {color: theme.interactive, strokeWidth: LINE_WIDTH},
            ),
        ];
    });

    // The web's order: the vertex, then the ending side, then the starting
    // side.
    const points = [
        {index: 1, label: srAngleVertex, keyboardMoves: undefined},
        {
            index: 0,
            label: srAngleEndingSide,
            keyboardMoves: getAngleSideConstraint(
                coords[0],
                vertex,
                snapDegrees,
            ),
        },
        {
            index: 2,
            label: srAngleStartingSide,
            keyboardMoves: getAngleSideConstraint(
                coords[2],
                vertex,
                snapDegrees,
            ),
        },
    ];
    return {
        scene: group("figures", [
            ...sides,
            ...angleIndicator(state, viewport, theme.interactive),
            ...points.map(({index}) =>
                movablePoint(
                    viewport,
                    `angle-point-${index}`,
                    coords[index],
                    theme.interactive,
                    activeHandle === `angle-point-${index}`,
                ),
            ),
        ]),
        handles: points.map(({index, label, keyboardMoves}) =>
            pointHandle(
                viewport,
                `angle-point-${index}`,
                coords[index],
                label,
                (to) => actions.angle.movePoint(index, to),
                undefined,
                keyboardMoves,
            ),
        ),
    };
}
