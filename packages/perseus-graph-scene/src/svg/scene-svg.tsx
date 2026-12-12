import * as React from "react";

import {getViewBox} from "../viewport";

import type {MathNode, Paint, SceneNode, TextBaseline} from "../scene";
import type {Viewport} from "../viewport";

export type RenderMath = (node: MathNode) => React.ReactNode;

type NodeProps = {
    readonly node: SceneNode;
    /** Draws TeX. Without it, math nodes draw their TeX as text. */
    readonly renderMath?: RenderMath;
};

function paintProps(paint: Paint): React.SVGAttributes<SVGElement> {
    return {
        stroke: paint.stroke ?? "none",
        strokeWidth: paint.strokeWidth,
        strokeOpacity: paint.strokeOpacity,
        strokeDasharray: paint.dash?.join(" "),
        strokeLinecap: paint.lineCap,
        strokeLinejoin: paint.lineJoin,
        fill: paint.fill ?? "none",
        fillOpacity: paint.fillOpacity,
        opacity: paint.opacity,
    };
}

const BASELINES: Record<TextBaseline, string> = {
    top: "hanging",
    middle: "middle",
    alphabetic: "alphabetic",
    bottom: "text-after-edge",
};

/**
 * Draws one scene node, and its children, as SVG elements. Use it inside an
 * `<svg>` whose user space is scene pixels, such as `SceneSvg`'s.
 */
export const SvgNode = React.memo(function SvgNode({
    node,
    renderMath,
}: NodeProps): React.ReactElement | null {
    const clipId = React.useId();
    switch (node.kind) {
        case "group": {
            const children = node.children.map((child) => (
                <SvgNode key={child.id} node={child} renderMath={renderMath} />
            ));
            if (node.clip == null) {
                return (
                    <g data-id={node.id} opacity={node.opacity}>
                        {children}
                    </g>
                );
            }
            const {x, y, width, height} = node.clip;
            return (
                <g data-id={node.id} opacity={node.opacity}>
                    <clipPath id={clipId}>
                        <rect x={x} y={y} width={width} height={height} />
                    </clipPath>
                    <g clipPath={`url(#${clipId})`}>{children}</g>
                </g>
            );
        }
        case "path":
            return (
                <path
                    data-id={node.id}
                    d={node.d}
                    {...paintProps(node.paint)}
                />
            );
        case "line":
            return (
                <line
                    data-id={node.id}
                    x1={node.from[0]}
                    y1={node.from[1]}
                    x2={node.to[0]}
                    y2={node.to[1]}
                    {...paintProps(node.paint)}
                />
            );
        case "polygon":
        case "polyline": {
            const Element = node.kind;
            return (
                <Element
                    data-id={node.id}
                    points={node.points.map((p) => p.join(",")).join(" ")}
                    {...paintProps(node.paint)}
                />
            );
        }
        case "circle":
            return (
                <circle
                    data-id={node.id}
                    cx={node.center[0]}
                    cy={node.center[1]}
                    r={node.radius}
                    {...paintProps(node.paint)}
                />
            );
        case "ellipse":
            return (
                <ellipse
                    data-id={node.id}
                    cx={node.center[0]}
                    cy={node.center[1]}
                    rx={node.radii[0]}
                    ry={node.radii[1]}
                    transform={
                        node.rotation === 0
                            ? undefined
                            : `rotate(${node.rotation} ${node.center[0]} ${node.center[1]})`
                    }
                    {...paintProps(node.paint)}
                />
            );
        case "text":
            return (
                <text
                    data-id={node.id}
                    x={node.position[0]}
                    y={node.position[1]}
                    fontSize={node.fontSize}
                    fontWeight={node.fontWeight}
                    textAnchor={node.anchor}
                    dominantBaseline={BASELINES[node.baseline]}
                    fill={node.color}
                >
                    {node.text}
                </text>
            );
        case "math":
            if (renderMath) {
                return <>{renderMath(node)}</>;
            }
            return (
                <text
                    data-id={node.id}
                    x={node.position[0]}
                    y={node.position[1]}
                    fontSize={node.fontSize}
                    textAnchor={node.anchor}
                    dominantBaseline={BASELINES[node.baseline]}
                    fill={node.color}
                >
                    {node.tex}
                </text>
            );
        case "image":
            return (
                <image
                    data-id={node.id}
                    href={node.url}
                    x={node.rect.x}
                    y={node.rect.y}
                    width={node.rect.width}
                    height={node.rect.height}
                    preserveAspectRatio="none"
                />
            );
    }
});

type SceneSvgProps = {
    readonly scene: SceneNode;
    readonly viewport: Viewport;
    readonly renderMath?: RenderMath;
    /** More SVG, drawn over the scene in the same user space. */
    readonly children?: React.ReactNode;
    readonly style?: React.CSSProperties;
};

/**
 * Draws a scene as an `<svg>` the viewport's size, with the graph's range
 * filling it. Like mafs's root, the user space is scene pixels with the
 * graph's origin at (0, 0), so SVG written for mafs can go in `children`.
 * Content may overflow the range, as labels past the axes do.
 */
export function SceneSvg({
    scene,
    viewport,
    renderMath,
    children,
    style,
}: SceneSvgProps): React.ReactElement {
    const box = getViewBox(viewport);
    return (
        <svg
            width={viewport.width}
            height={viewport.height}
            viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
            preserveAspectRatio="none"
            style={{overflow: "visible", ...style}}
            aria-hidden
        >
            <SvgNode node={scene} renderMath={renderMath} />
            {children}
        </svg>
    );
}
