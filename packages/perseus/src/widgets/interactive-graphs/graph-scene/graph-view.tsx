import {vec} from "@khanacademy/perseus-graph-logic";
import * as React from "react";
import invariant from "tiny-invariant";

import type {Interval} from "@khanacademy/perseus-graph-logic";
import type {Viewport} from "@khanacademy/perseus-graph-scene";

/** What mafs's `TransformContext` gave: graph units to scene pixels. */
type TransformContextValue = {
    readonly viewTransform: vec.Matrix;
    readonly userTransform: vec.Matrix;
    readonly viewport: Viewport;
};

const TransformContext = React.createContext<TransformContextValue | null>(
    null,
);

/** The graph's transforms, as mafs's `useTransformContext`. */
export function useTransformContext(): TransformContextValue {
    const context = React.useContext(TransformContext);
    invariant(context, "useTransformContext needs a GraphView around it");
    return context;
}

/** The graph's viewport, for scene builders. */
export function useViewport(): Viewport {
    return useTransformContext().viewport;
}

function round(n: number, places: number): number {
    const f = 10 ** places;
    return Math.round(n * f) / f;
}

type Props = {
    /** mafs's default: -3 to 3 on both axes, padded by 0.5. */
    readonly viewBox?: {
        readonly x: Interval;
        readonly y: Interval;
        readonly padding?: number;
    };
    readonly width: number;
    readonly height: number;
    /**
     * false stretches the range to fill the size, as Perseus's graphs do.
     * "contain" (mafs's default) widens one axis so units are square.
     */
    readonly preserveAspectRatio?: false | "contain";
    /** Accepted for mafs's API; panning and zooming aren't supported. */
    readonly pan?: false;
    readonly zoom?: false;
    readonly children?: React.ReactNode;
};

const DEFAULT_VIEW_BOX = {x: [-3, 3], y: [-3, 3]} satisfies {
    x: Interval;
    y: Interval;
};

/**
 * The root of a graph: an `<svg>` showing the view box's range at the given
 * size. It replaces mafs's `<Mafs>` with pan, zoom and aspect ratio
 * preservation off, as Perseus used it, and keeps its markup (the
 * `MafsView` class and the `--mafs-*-transform` variables), so Perseus's
 * styles and SVG still apply.
 */
export function GraphView({
    viewBox = DEFAULT_VIEW_BOX,
    width,
    height,
    preserveAspectRatio = "contain",
    children,
}: Props) {
    const padding = viewBox.padding ?? 0.5;
    let xMin = viewBox.x[0] - padding;
    let xMax = viewBox.x[1] + padding;
    let yMin = viewBox.y[0] - padding;
    let yMax = viewBox.y[1] + padding;
    if (preserveAspectRatio === "contain") {
        // As mafs does: grow whichever span is too short for the size.
        const aspect = width / height;
        if ((xMax - xMin) / (yMax - yMin) > aspect) {
            const yCenter = (yMax + yMin) / 2;
            const half = (xMax - xMin) / aspect / 2;
            [yMin, yMax] = [yCenter - half, yCenter + half];
        } else {
            const xCenter = (xMax + xMin) / 2;
            const half = ((yMax - yMin) * aspect) / 2;
            [xMin, xMax] = [xCenter - half, xCenter + half];
        }
    }
    const xSpan = xMax - xMin;
    const ySpan = yMax - yMin;

    const value = React.useMemo((): TransformContextValue => {
        const viewTransform = vec
            .matrixBuilder()
            .scale(round(width / xSpan, 5), round(-height / ySpan, 5))
            .get();
        return {
            viewTransform,
            userTransform: vec.identity,
            viewport: {
                range: [
                    [xMin, xMax],
                    [yMin, yMax],
                ],
                width,
                height,
            },
        };
    }, [width, height, xMin, xMax, yMin, yMax, xSpan, ySpan]);

    const viewBoxX = round((xMin / xSpan) * width, 10);
    const viewBoxY = round((yMax / -ySpan) * height, 10);
    const style = {
        width: `${width}px`,
        touchAction: "auto",
        "--mafs-view-transform": vec.toCSS(value.viewTransform),
        "--mafs-user-transform": "translate(0, 0)",
    } satisfies React.CSSProperties & Record<`--${string}`, string>;

    return (
        <div className="MafsView" style={{width, height}} tabIndex={-1}>
            <TransformContext.Provider value={value}>
                <svg
                    width={width}
                    height={height}
                    viewBox={`${viewBoxX} ${viewBoxY} ${width} ${height}`}
                    preserveAspectRatio="xMidYMin"
                    style={style}
                >
                    {children}
                </svg>
            </TransformContext.Provider>
        </div>
    );
}

type TransformProps = {
    readonly translate?: vec.Vector2;
    readonly scale?: number | vec.Vector2;
    readonly rotate?: number;
    readonly children?: React.ReactNode;
};

/**
 * mafs's `Transform`, for the drag code's user transform. Perseus's graphs
 * don't use it, and the figures here don't follow it; only the drag code's
 * tests do.
 *
 * @internal
 */
export function Transform({
    translate,
    scale,
    rotate,
    children,
}: TransformProps) {
    const context = useTransformContext();
    let builder = vec.matrixBuilder();
    if (translate) {
        builder = builder.translate(...translate);
    }
    if (scale != null) {
        builder =
            typeof scale === "number"
                ? builder.scale(scale, scale)
                : builder.scale(...scale);
    }
    if (rotate != null) {
        builder = builder.rotate(rotate);
    }
    const userTransform = builder.mult(context.userTransform).get();
    const vars: Record<`--${string}`, string> = {
        "--mafs-user-transform": vec.toCSS(userTransform),
    };
    const style: React.CSSProperties = vars;
    return (
        <TransformContext.Provider value={{...context, userTransform}}>
            <g style={style}>{children}</g>
        </TransformContext.Provider>
    );
}
