import {coefficients} from "@khanacademy/kmath";
import {
    actions,
    computeSine,
    computeTangent,
    describeAbsoluteValueGraph,
    describeExponentialGraph,
    describeLogarithmGraph,
    describeQuadraticGraph,
    describeSinusoidGraph,
    describeTangentGraph,
    getAbsoluteValueCoefficients,
    getAbsoluteValueKeyboardConstraint,
    getAsymptoteHandleCoord,
    getExponentialKeyboardConstraint,
    getLogarithmKeyboardConstraint,
    getQuadraticCoefficients,
    getQuadraticKeyboardConstraint,
    getQuadraticPointString,
    getSinusoidCoefficients,
    getSinusoidKeyboardConstraint,
    getTangentCoefficients,
    getTangentKeyboardConstraint,
    resolvePointLabel,
    skipAsymptoteKeyboardOverPoint,
    TARGET_SIZE,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {
    getViewBox,
    group,
    plotOfX,
    toPixels,
} from "@khanacademy/perseus-graph-scene";

import {
    ACTIVE_LINE_WIDTH,
    distanceToSegment,
    i18n,
    KNOCKOUT,
    LINE_WIDTH,
    movablePoint,
    pillHandle,
    pointHandle,
} from "./figure-parts";

import type {
    FigureOptions,
    GraphFigures,
    Handle,
    KeyboardMoves,
} from "./figure-parts";
import type {GraphLayout} from "./graph-layout";
import type {
    AbsoluteValueGraphState,
    ExponentialGraphState,
    InteractiveGraphAction,
    LogarithmGraphState,
    QuadraticGraphState,
    SinusoidGraphState,
    TangentGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {SceneNode} from "@khanacademy/perseus-graph-scene";

const {getExponentialCoefficients, getLogarithmCoefficients} = coefficients;

/** What a function graph's control point says and does. */
type ControlPoint = {
    readonly label: string;
    readonly keyboardMoves: KeyboardMoves;
};

/**
 * A function graph's curves and control points: `curves` drawn clipped to
 * the graph, then `extras` (such as an asymptote's handle), then the
 * points, which move with `movePoint`.
 */
function functionGraph(
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
    {
        coords,
        points,
        curves,
        below = [],
        above = [],
        handles = [],
        movePoint,
    }: {
        coords: ReadonlyArray<vec.Vector2>;
        points: ReadonlyArray<ControlPoint>;
        curves: ReadonlyArray<SceneNode>;
        below?: ReadonlyArray<SceneNode>;
        above?: ReadonlyArray<SceneNode>;
        handles?: ReadonlyArray<Handle>;
        movePoint: (
            index: number,
            destination: vec.Vector2,
        ) => InteractiveGraphAction;
    },
): GraphFigures {
    const {viewport} = layout;
    const id = (i: number) => `control-point-${i}`;
    return {
        scene: group("figures", [
            ...below,
            group("curve", curves, {clip: getViewBox(viewport)}),
            ...above,
            ...coords.map((at, i) =>
                movablePoint(
                    viewport,
                    id(i),
                    at,
                    theme.interactive,
                    activeHandle === id(i),
                ),
            ),
        ]),
        handles: [
            ...handles,
            ...coords.map((at, i) =>
                pointHandle(
                    viewport,
                    id(i),
                    at,
                    points[i]?.label ?? "",
                    (to) => movePoint(i, to),
                    undefined,
                    points[i]?.keyboardMoves,
                ),
            ),
        ],
    };
}

/** y = f(x) in the graph's interactive color, as the web plots it. */
function curve(
    layout: GraphLayout,
    id: string,
    theme: FigureOptions["theme"],
    y: (x: number) => number,
    domain?: [number, number],
): SceneNode {
    return plotOfX(layout.viewport, id, y, {
        paint: {stroke: theme.interactive, strokeWidth: LINE_WIDTH},
        domain,
    });
}

export function quadraticGraph(
    state: QuadraticGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, snapStep} = state;
    const coeffs = getQuadraticCoefficients(coords);
    const {srQuadraticVertex} = describeQuadraticGraph(state, i18n);
    return functionGraph(layout, options, {
        coords,
        points: coords.map((at, i) => ({
            label:
                getQuadraticPointString(
                    resolvePointLabel(state.pointLabels, i),
                    at,
                    i18n.strings,
                    i18n.locale,
                ) + (srQuadraticVertex ? ` ${srQuadraticVertex}` : ""),
            keyboardMoves: getQuadraticKeyboardConstraint(coords, snapStep, i),
        })),
        // Points that make no parabola aren't drawn through.
        curves:
            coeffs == null
                ? []
                : [
                      curve(layout, "quadratic", options.theme, (x) => {
                          const [a, b, c] = coeffs;
                          return (a * x + b) * x + c;
                      }),
                  ],
        movePoint: actions.quadratic.movePoint,
    });
}

export function sinusoidGraph(
    state: SinusoidGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, snapStep} = state;
    const coeffs = getSinusoidCoefficients(coords);
    const {srSinusoidRootPoint, srSinusoidPeakPoint} = describeSinusoidGraph(
        state,
        i18n,
    );
    return functionGraph(layout, options, {
        coords,
        points: [srSinusoidRootPoint, srSinusoidPeakPoint].map((label, i) => ({
            label,
            keyboardMoves: getSinusoidKeyboardConstraint(coords, snapStep, i),
        })),
        curves:
            coeffs == null
                ? []
                : [
                      curve(layout, "sinusoid", options.theme, (x) =>
                          computeSine(x, coeffs),
                      ),
                  ],
        movePoint: actions.sinusoid.movePoint,
    });
}

export function absoluteValueGraph(
    state: AbsoluteValueGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, snapStep} = state;
    const {m, h, v} = getAbsoluteValueCoefficients(coords);
    const {srAbsoluteValueVertexPoint, srAbsoluteValueArmPoint} =
        describeAbsoluteValueGraph(state, i18n);
    return functionGraph(layout, options, {
        coords,
        points: [srAbsoluteValueVertexPoint, srAbsoluteValueArmPoint].map(
            (label, i) => ({
                label,
                keyboardMoves: getAbsoluteValueKeyboardConstraint(
                    coords,
                    snapStep,
                    i,
                ),
            }),
        ),
        curves: Number.isFinite(m)
            ? [
                  curve(
                      layout,
                      "absolute-value",
                      options.theme,
                      (x) => m * Math.abs(x - h) + v,
                  ),
              ]
            : [],
        movePoint: actions.absoluteValue.movePoint,
    });
}

/** The web's dashed asymptote: dashes over a white line, under the grid's
 * figures, wider while it's held. */
function asymptoteLine(
    id: string,
    from: vec.Vector2,
    to: vec.Vector2,
    color: string,
    active: boolean,
): SceneNode {
    const strokeWidth = active ? ACTIVE_LINE_WIDTH : LINE_WIDTH;
    return group(id, [
        {
            kind: "line",
            id: `${id}-backing`,
            from,
            to,
            paint: {stroke: KNOCKOUT, strokeWidth, lineCap: "round"},
        },
        {
            kind: "line",
            id: `${id}-dashes`,
            from,
            to,
            paint: {
                stroke: color,
                strokeWidth,
                lineCap: "round",
                dash: active ? [8, 12] : [6, 8],
            },
        },
    ]);
}

/** Where tangent's asymptotes cross the graph, as the web finds them. */
function tangentAsymptotes(
    {angularFrequency: b, phase: c}: {angularFrequency: number; phase: number},
    [xMin, xMax]: [number, number],
): Array<number> {
    if (b === 0) {
        return [];
    }
    const period = Math.PI / Math.abs(b);
    const reference = (c + Math.PI / 2) / b;
    const first = reference - Math.ceil((reference - xMin) / period) * period;
    const asymptotes: Array<number> = [];
    for (let x = first; x < xMax; x += period) {
        if (x > xMin) {
            asymptotes.push(x);
        }
    }
    return asymptotes;
}

export function tangentGraph(
    state: TangentGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, snapStep} = state;
    const {viewport, range} = layout;
    const coeffs = getTangentCoefficients(coords);
    const {srTangentInflectionPoint, srTangentControlPoint} =
        describeTangentGraph(state, i18n);
    const xRange: [number, number] = [range[0][0], range[0][1]];
    const asymptotes =
        coeffs == null || coeffs.amplitude === 0
            ? []
            : tangentAsymptotes(coeffs, xRange);
    // The curve between each pair of asymptotes, kept just off them.
    const edges = [xRange[0], ...asymptotes, xRange[1]];
    const eps = 0.01;
    const segments = edges
        .slice(1)
        .map((end, i): [number, number] => [
            i === 0 ? edges[0] : edges[i] + eps,
            i === edges.length - 2 ? end : end - eps,
        ]);
    return functionGraph(layout, options, {
        coords,
        points: [srTangentInflectionPoint, srTangentControlPoint].map(
            (label, i) => ({
                label,
                keyboardMoves: getTangentKeyboardConstraint(
                    coords,
                    snapStep,
                    i,
                ),
            }),
        ),
        below: asymptotes.map((x, i) =>
            asymptoteLine(
                `tangent-asymptote-${i}`,
                toPixels(viewport, [x, range[1][0]]),
                toPixels(viewport, [x, range[1][1]]),
                options.theme.interactive,
                false,
            ),
        ),
        curves:
            coeffs == null
                ? []
                : segments.map((domain, i) =>
                      curve(
                          layout,
                          `tangent-${i}`,
                          options.theme,
                          (x) => computeTangent(x, coeffs),
                          domain,
                      ),
                  ),
        movePoint: actions.tangent.movePoint,
    });
}

/**
 * An exponential's or logarithm's asymptote: the dashed line, its pill
 * handle, and the handle that moves it.
 */
function movableAsymptote(
    layout: GraphLayout,
    {theme, activeHandle}: FigureOptions,
    {
        orientation,
        asymptote,
        coords,
        label,
        moveTo,
    }: {
        orientation: "horizontal" | "vertical";
        asymptote: number;
        coords: ReadonlyArray<vec.Vector2>;
        label: string;
        moveTo: (destination: vec.Vector2) => InteractiveGraphAction;
    },
): {line: SceneNode; pill: SceneNode; handle: Handle} {
    const {viewport, range, snapStep} = layout;
    const graphRange: [[number, number], [number, number]] = [
        range[0],
        range[1],
    ];
    const handleCoord = getAsymptoteHandleCoord(
        orientation,
        graphRange,
        asymptote,
    );
    const [from, to] =
        orientation === "horizontal"
            ? [
                  toPixels(viewport, [range[0][0], asymptote]),
                  toPixels(viewport, [range[0][1], asymptote]),
              ]
            : [
                  toPixels(viewport, [asymptote, range[1][0]]),
                  toPixels(viewport, [asymptote, range[1][1]]),
              ];
    const active = activeHandle === "asymptote";
    const keyboardMove = (step: vec.Vector2) =>
        skipAsymptoteKeyboardOverPoint(
            vec.add(handleCoord, step),
            asymptote,
            coords,
            handleCoord,
            snapStep,
            orientation,
        );
    const [sx, sy] = snapStep;
    return {
        line: asymptoteLine("asymptote", from, to, theme.interactive, active),
        pill: pillHandle(
            "asymptote-handle",
            active,
            toPixels(viewport, handleCoord),
            orientation === "vertical" ? 90 : 0,
            theme.interactive,
        ),
        handle: {
            id: "asymptote",
            kind: "figure",
            label,
            origin: handleCoord,
            center: toPixels(viewport, handleCoord),
            distance: (pixel) => {
                const d = distanceToSegment(pixel, from, to);
                return d <= TARGET_SIZE / 2 ? d : null;
            },
            moveTo,
            keyboardMoves: {
                up: keyboardMove([0, sy]),
                down: keyboardMove([0, -sy]),
                left: keyboardMove([-sx, 0]),
                right: keyboardMove([sx, 0]),
            },
        },
    };
}

export function exponentialGraph(
    state: ExponentialGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, asymptote, snapStep} = state;
    const graphRange: [[number, number], [number, number]] = [
        layout.range[0],
        layout.range[1],
    ];
    const coeffs = getExponentialCoefficients(coords, asymptote);
    const {srExponentialPoint1, srExponentialPoint2, srExponentialAsymptote} =
        describeExponentialGraph(state, i18n);
    const [yMin, yMax] = layout.range[1];
    const yPadding = (yMax - yMin) * 4;
    const {line, pill, handle} = movableAsymptote(layout, options, {
        orientation: "horizontal",
        asymptote,
        coords,
        label: srExponentialAsymptote,
        moveTo: actions.exponential.moveCenter,
    });
    return functionGraph(layout, options, {
        coords,
        points: [srExponentialPoint1, srExponentialPoint2].map((label, i) => ({
            label,
            keyboardMoves: getExponentialKeyboardConstraint(
                coords,
                asymptote,
                snapStep,
                i,
                graphRange,
            ),
        })),
        below: [line],
        curves:
            coeffs == null
                ? []
                : [
                      curve(layout, "exponential", options.theme, (x) => {
                          const y =
                              coeffs.a * Math.exp(coeffs.b * x) + coeffs.c;
                          // Far off the graph, the curve stops, as on the
                          // web, rather than run to huge numbers.
                          return y < yMin - yPadding || y > yMax + yPadding
                              ? NaN
                              : y;
                      }),
                  ],
        above: [pill],
        handles: [handle],
        movePoint: actions.exponential.movePoint,
    });
}

export function logarithmGraph(
    state: LogarithmGraphState,
    layout: GraphLayout,
    options: FigureOptions,
): GraphFigures {
    const {coords, asymptote, snapStep} = state;
    const graphRange: [[number, number], [number, number]] = [
        layout.range[0],
        layout.range[1],
    ];
    const coeffs = getLogarithmCoefficients(coords, asymptote);
    const {srLogarithmPoint1, srLogarithmPoint2, srLogarithmAsymptote} =
        describeLogarithmGraph(state, i18n);
    const [[xMin, xMax], [yMin, yMax]] = graphRange;
    const {line, pill, handle} = movableAsymptote(layout, options, {
        orientation: "vertical",
        asymptote,
        coords,
        label: srLogarithmAsymptote,
        moveTo: actions.logarithm.moveCenter,
    });

    let curves: Array<SceneNode> = [];
    if (coeffs != null) {
        const {a, b, c} = coeffs;
        // The curve starts where it's already off the graph, beside the
        // asymptote, as on the web, so it doesn't stop short of the edge.
        const targetY = a > 0 ? yMin - 2 : yMax + 2;
        const offset = Math.abs((Math.exp(targetY / a) - c) / b - asymptote);
        const gap = Number.isFinite(offset) && offset > 0 ? offset : 1e-8;
        const domain: [number, number] =
            coords[0][0] > asymptote
                ? [asymptote + gap, xMax]
                : [xMin, asymptote - gap];
        curves = [
            curve(
                layout,
                "logarithm",
                options.theme,
                (x) => {
                    const arg = b * x + c;
                    return arg <= 0 ? NaN : a * Math.log(arg);
                },
                domain,
            ),
        ];
    }
    return functionGraph(layout, options, {
        coords,
        points: [srLogarithmPoint1, srLogarithmPoint2].map((label, i) => ({
            label,
            keyboardMoves: getLogarithmKeyboardConstraint(
                coords,
                asymptote,
                snapStep,
                i,
                graphRange,
            ),
        })),
        below: [line],
        curves,
        above: [pill],
        handles: [handle],
        movePoint: actions.logarithm.movePoint,
    });
}
