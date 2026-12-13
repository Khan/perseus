import * as KAS from "@khanacademy/kas";
import {lockedFigureColors} from "@khanacademy/perseus-core";
import {
    clamp,
    clampDomain,
    getIntersectionOfRayWithBox,
    getLockedFigureClipRuns,
    strokeWeights,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    POINT_RADIUS,
    arrowhead,
    ellipse,
    getViewBox,
    group,
    line,
    plotOfX,
    plotOfY,
    polygon,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import {BACKGROUND_COLOR} from "../../ui/theme";

import {axisLabelTex} from "./background";

import type {GraphLayout} from "./graph-layout";
import type {
    LockedEllipseType,
    LockedFigure,
    LockedFigureColor,
    LockedFigureFillType,
    LockedFunctionType,
    LockedLabelType,
    LockedLineType,
    LockedPointType,
    LockedPolygonType,
    StrokeWeight,
} from "@khanacademy/perseus-core";
import type {Interval} from "@khanacademy/perseus-graph-logic";
import type {
    GroupNode,
    Paint,
    SceneNode,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

/**
 * Wonder Blocks' math colors (`semanticColor.learning.math.foreground`), as
 * CSS variables, which the scene's renderer resolves for the theme.
 */
const LOCKED_FIGURE_COLORS: Record<LockedFigureColor, string> =
    lockedFigureColors;

/** How much a fill style fills, as perseus-core's `lockedFigureFillStyles`. */
const FILL_OPACITY: Record<LockedFigureFillType, number> = {
    none: 0,
    white: 1,
    translucent: 0.4,
    solid: 1,
};

/** The web's locked label sizes: Wonder Blocks' body small and medium, and
 * heading medium. */
const LABEL_SIZE: Record<LockedLabelType["size"], number> = {
    small: 14,
    medium: 16,
    large: 20,
};

/** A "white" fill, which is the background colour in dark mode. */
const WHITE = BACKGROUND_COLOR;

/** A dashed figure's dashes, longer for heavier strokes, as on the web. */
function dash(dashed: boolean, weight: StrokeWeight): ReadonlyArray<number> {
    const width = strokeWeights[weight];
    return dashed ? [4 * width, 3 * width] : [];
}

function lockedPoint(
    viewport: Viewport,
    id: string,
    {coord, color, filled}: LockedPointType,
): SceneNode {
    return {
        kind: "circle",
        id,
        center: toPixels(viewport, coord),
        radius: POINT_RADIUS,
        paint: {
            fill: filled ? LOCKED_FIGURE_COLORS[color] : WHITE,
            stroke: LOCKED_FIGURE_COLORS[color],
            strokeWidth: 2,
        },
    };
}

/** An arrow along a line, as the web's `Vector`: a line and an arrowhead. */
function arrow(
    viewport: Viewport,
    id: string,
    tail: vec.Vector2,
    tip: vec.Vector2,
    color: string,
    weight: number,
    lineDash: ReadonlyArray<number>,
): ReadonlyArray<SceneNode | null> {
    const [dx, dy] = vec.sub(toPixels(viewport, tip), toPixels(viewport, tail));
    return [
        line(viewport, `${id}-line`, tail, tip, "segment", {
            stroke: color,
            strokeWidth: weight,
            dash: lineDash,
        }),
        arrowhead(
            viewport,
            `${id}-arrow`,
            tip,
            (Math.atan2(dy, dx) * 180) / Math.PI,
            {color, strokeWidth: weight},
        ),
    ];
}

function lockedLine(
    viewport: Viewport,
    range: [Interval, Interval],
    id: string,
    figure: LockedLineType,
): SceneNode {
    const {kind, points, showPoint1, showPoint2} = figure;
    const [p1, p2] = [points[0].coord, points[1].coord];
    const color = LOCKED_FIGURE_COLORS[figure.color];
    const weight = strokeWeights[figure.weight];
    const lineDash = dash(figure.lineStyle === "dashed", figure.weight);
    const nodes: Array<SceneNode | null> = [];
    // Two points in one place don't make a line.
    if (vec.squareDist(p1, p2) !== 0) {
        if (kind === "ray") {
            nodes.push(
                ...arrow(
                    viewport,
                    id,
                    p1,
                    getIntersectionOfRayWithBox(p1, p2, range),
                    color,
                    weight,
                    lineDash,
                ),
            );
        } else {
            nodes.push(
                line(viewport, `${id}-line`, p1, p2, kind, {
                    stroke: color,
                    strokeWidth: weight,
                    dash: lineDash,
                }),
            );
            if (kind === "line") {
                const [dx, dy] = vec.sub(
                    toPixels(viewport, p2),
                    toPixels(viewport, p1),
                );
                const degrees = (Math.atan2(dy, dx) * 180) / Math.PI;
                nodes.push(
                    arrowhead(
                        viewport,
                        `${id}-arrow-2`,
                        getIntersectionOfRayWithBox(p1, p2, range),
                        degrees,
                        {color, strokeWidth: weight},
                    ),
                    arrowhead(
                        viewport,
                        `${id}-arrow-1`,
                        getIntersectionOfRayWithBox(p2, p1, range),
                        degrees + 180,
                        {color, strokeWidth: weight},
                    ),
                );
            }
        }
    }
    if (showPoint1) {
        nodes.push(lockedPoint(viewport, `${id}-point-1`, points[0]));
    }
    if (showPoint2) {
        nodes.push(lockedPoint(viewport, `${id}-point-2`, points[1]));
    }
    return group(id, nodes);
}

/** The paint for a filled locked shape: an ellipse or a polygon. */
function shapePaint(figure: LockedEllipseType | LockedPolygonType): Paint {
    const color = LOCKED_FIGURE_COLORS[figure.color];
    return {
        stroke: figure.strokeStyle === "none" ? undefined : color,
        strokeWidth: strokeWeights[figure.weight],
        dash: dash(figure.strokeStyle === "dashed", figure.weight),
        lineJoin: "round",
        fill: figure.fillStyle === "white" ? WHITE : color,
        fillOpacity: FILL_OPACITY[figure.fillStyle],
    };
}

function lockedPolygon(
    viewport: Viewport,
    id: string,
    figure: LockedPolygonType,
): SceneNode {
    const color = LOCKED_FIGURE_COLORS[figure.color];
    return group(id, [
        polygon(viewport, `${id}-shape`, figure.points, shapePaint(figure)),
        ...(figure.showVertices
            ? figure.points.map(
                  (at, i): SceneNode => ({
                      kind: "circle",
                      id: `${id}-vertex-${i}`,
                      center: toPixels(viewport, at),
                      radius: POINT_RADIUS,
                      paint: {fill: color},
                  }),
              )
            : []),
    ]);
}

/** KAS expressions, parsed once each, since functions redraw on drags. */
const parsedEquations = new Map<
    string,
    {eval: (vars: Record<string, number>) => number} | null
>();

function parseEquation(equation: string) {
    if (!parsedEquations.has(equation)) {
        const parsed = KAS.parse(equation);
        parsedEquations.set(equation, parsed.parsed ? parsed.expr : null);
    }
    return parsedEquations.get(equation) ?? null;
}

function lockedFunction(
    viewport: Viewport,
    range: [Interval, Interval],
    id: string,
    figure: LockedFunctionType,
): SceneNode | null {
    const expression = parseEquation(figure.equation);
    const byX = figure.directionalAxis === "x";
    const domain = clampDomain(figure.domain, byX ? range[0] : range[1]);
    if (expression == null || domain == null) {
        return null;
    }
    // Values well past the graph are clamped, as on the web, so asymptotes
    // don't make huge numbers; clamping to twice the range keeps the clamp
    // off the graph.
    const [min, max] = byX ? range[1] : range[0];
    const size = max - min;
    const limit = (n: number) => clamp(n, min - size, max + size);
    const paint: Paint = {
        stroke: LOCKED_FIGURE_COLORS[figure.color],
        strokeWidth: strokeWeights[figure.weight],
        dash: dash(figure.strokeStyle === "dashed", figure.weight),
    };
    return byX
        ? plotOfX(viewport, id, (x) => limit(expression.eval({x})), {
              paint,
              domain,
          })
        : plotOfY(viewport, id, (y) => limit(expression.eval({y})), {
              paint,
              domain,
          });
}

function lockedFigure(
    viewport: Viewport,
    range: [Interval, Interval],
    id: string,
    figure: Exclude<LockedFigure, LockedLabelType>,
): SceneNode | null {
    switch (figure.type) {
        case "point":
            return lockedPoint(viewport, id, figure);
        case "line":
            return lockedLine(viewport, range, id, figure);
        case "vector":
            return group(
                id,
                arrow(
                    viewport,
                    id,
                    figure.points[0],
                    figure.points[1],
                    LOCKED_FIGURE_COLORS[figure.color],
                    strokeWeights[figure.weight],
                    [],
                ),
            );
        case "ellipse":
            return ellipse(
                viewport,
                id,
                figure.center,
                figure.radius,
                shapePaint(figure),
                figure.angle,
            );
        case "polygon":
            return lockedPolygon(viewport, id, figure);
        case "function":
            return lockedFunction(viewport, range, id, figure);
    }
}

/** Every label a locked figure has, its own and its line's points'. */
function labelsOf(figure: LockedFigure): ReadonlyArray<LockedLabelType> {
    if (figure.type === "label") {
        return [figure];
    }
    if (figure.type === "line") {
        return [
            ...figure.labels,
            ...figure.points[0].labels,
            ...figure.points[1].labels,
        ];
    }
    return figure.labels;
}

/**
 * The graph's locked figures, as the web draws them: in the author's
 * order, clipped to the graph except for points, which would be cut in
 * half at its edge. Their labels go on top, with their top left corner at
 * their point.
 */
export function buildLockedFigures(
    lockedFigures: ReadonlyArray<LockedFigure>,
    layout: GraphLayout,
): GroupNode {
    const {viewport} = layout;
    const range: [Interval, Interval] = [layout.range[0], layout.range[1]];
    const index = new Map(lockedFigures.map((figure, i) => [figure, i]));
    const runs = getLockedFigureClipRuns(lockedFigures).map((run, r) =>
        group(
            `locked-run-${r}`,
            run.figures.map((figure) =>
                figure.type === "label"
                    ? null
                    : lockedFigure(
                          viewport,
                          range,
                          `locked-${index.get(figure)}`,
                          figure,
                      ),
            ),
            run.clipped ? {clip: getViewBox(viewport)} : {},
        ),
    );
    const labels = lockedFigures.flatMap((figure, i) =>
        labelsOf(figure).map(
            (label, j): SceneNode => ({
                kind: "math",
                id: `locked-${i}-label-${j}`,
                position: toPixels(viewport, label.coord),
                tex: axisLabelTex(label.text),
                fontSize: LABEL_SIZE[label.size],
                anchor: "start",
                baseline: "top",
                color: LOCKED_FIGURE_COLORS[label.color],
            }),
        ),
    );
    return group("locked-figures", [...runs, group("locked-labels", labels)]);
}
