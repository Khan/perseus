import * as React from "react";

import {getViewBox} from "../viewport";

import type {MathNode, Paint, SceneNode, TextBaseline} from "../scene";
import type {Rect, Viewport} from "../viewport";

export type RenderMath = (node: MathNode) => React.ReactNode;

type NodeProps = {
    readonly node: SceneNode;
    /**
     * More attributes for the node's element, such as a class name, event
     * handlers or ARIA. They win over the node's paint. Not passed to a
     * group's children.
     */
    readonly elementProps?: React.SVGAttributes<SVGElement>;
    /** Draws TeX. Without it, math nodes draw their TeX as text. */
    readonly renderMath?: RenderMath;
};

/**
 * The node's colors, opacities and dashes as inline style, and its stroke's
 * shape as attributes, as mafs drew them. Style, unlike presentation
 * attributes, can use CSS variables, and wins over any attribute an author
 * adds. Unset paint is left off, so the element inherits it from its group,
 * as SVG does.
 */
function leafProps(
    paint: Paint,
    elementProps: React.SVGAttributes<SVGElement> | undefined,
): React.SVGAttributes<SVGElement> {
    const attributes: React.SVGAttributes<SVGElement> = {};
    if (paint.strokeWidth !== undefined) {
        attributes.strokeWidth = paint.strokeWidth;
    }
    if (paint.lineCap !== undefined) {
        attributes.strokeLinecap = paint.lineCap;
    }
    if (paint.lineJoin !== undefined) {
        attributes.strokeLinejoin = paint.lineJoin;
    }
    const style: React.CSSProperties = {};
    if (paint.stroke !== undefined) {
        style.stroke = paint.stroke;
    }
    if (paint.strokeOpacity !== undefined) {
        style.strokeOpacity = paint.strokeOpacity;
    }
    if (paint.dash !== undefined) {
        style.strokeDasharray = paint.dash.join(" ");
    }
    if (paint.fill !== undefined) {
        style.fill = paint.fill;
    }
    if (paint.fillOpacity !== undefined) {
        style.fillOpacity = paint.fillOpacity;
    }
    if (paint.opacity !== undefined) {
        style.opacity = paint.opacity;
    }
    return {
        ...attributes,
        ...elementProps,
        style: {...style, ...elementProps?.style},
    };
}

const BASELINES: Record<TextBaseline, string> = {
    top: "hanging",
    middle: "middle",
    alphabetic: "alphabetic",
    bottom: "text-after-edge",
};

/**
 * Clips its children to a rectangle. Its own component so that only clipped
 * groups take an id from `useId`.
 */
function ClipGroup({
    clip,
    children,
}: {
    readonly clip: Rect;
    readonly children: React.ReactNode;
}) {
    const clipId = React.useId();
    const {x, y, width, height} = clip;
    return (
        <>
            <clipPath id={clipId}>
                <rect x={x} y={y} width={width} height={height} />
            </clipPath>
            <g clipPath={`url(#${clipId})`}>{children}</g>
        </>
    );
}

/**
 * Draws one scene node, and its children, as SVG elements. Use it inside an
 * `<svg>` whose user space is scene pixels, such as `SceneSvg`'s.
 */
export const SvgNode = React.memo(function SvgNode({
    node,
    renderMath,
    elementProps,
}: NodeProps): React.ReactElement | null {
    switch (node.kind) {
        case "group": {
            const children = node.children.map((child) => (
                <SvgNode key={child.id} node={child} renderMath={renderMath} />
            ));
            if (node.clip == null) {
                return (
                    <g
                        data-id={node.id}
                        opacity={node.opacity}
                        {...elementProps}
                    >
                        {children}
                    </g>
                );
            }
            return (
                <g data-id={node.id} opacity={node.opacity}>
                    <ClipGroup clip={node.clip}>{children}</ClipGroup>
                </g>
            );
        }
        case "path":
            return (
                <path
                    data-id={node.id}
                    d={node.d}
                    {...leafProps(node.paint, elementProps)}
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
                    {...leafProps(node.paint, elementProps)}
                />
            );
        case "polygon":
        case "polyline": {
            const Element = node.kind;
            return (
                <Element
                    data-id={node.id}
                    points={node.points.map((p) => p.join(",")).join(" ")}
                    {...leafProps(node.paint, elementProps)}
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
                    {...leafProps(node.paint, elementProps)}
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
                    {...leafProps(node.paint, elementProps)}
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
                    {...leafProps({fill: node.color}, elementProps)}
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
                    style={{fill: node.color}}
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
                    {...elementProps}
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
