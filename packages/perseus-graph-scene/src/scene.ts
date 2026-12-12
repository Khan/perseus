import type {Rect} from "./viewport";
import type {vec} from "@khanacademy/perseus-graph-logic";

/**
 * How a node is painted. Strokes are in pixels, so they don't scale with the
 * graph. Colors are CSS color strings; a renderer that can't read CSS
 * variables, such as Skia, needs them resolved first (see `theme.ts`).
 */
export type Paint = {
    readonly stroke?: string;
    readonly strokeWidth?: number;
    readonly strokeOpacity?: number;
    /** Dash and gap lengths, in pixels. */
    readonly dash?: ReadonlyArray<number>;
    readonly lineCap?: "butt" | "round" | "square";
    readonly lineJoin?: "miter" | "round" | "bevel";
    readonly fill?: string;
    readonly fillOpacity?: number;
    readonly opacity?: number;
};

type Base = {
    /**
     * Stable within a scene, so a renderer can tell which nodes changed and
     * tests can find them.
     */
    readonly id: string;
};

export type GroupNode = Base & {
    readonly kind: "group";
    readonly children: ReadonlyArray<SceneNode>;
    /** Nothing outside this rectangle is drawn. */
    readonly clip?: Rect;
    readonly opacity?: number;
};

/** An SVG path's `d`, in scene pixels. Skia reads the same string. */
export type PathNode = Base & {
    readonly kind: "path";
    readonly d: string;
    readonly paint: Paint;
};

export type LineNode = Base & {
    readonly kind: "line";
    readonly from: vec.Vector2;
    readonly to: vec.Vector2;
    readonly paint: Paint;
};

export type PolyNode = Base & {
    readonly kind: "polygon" | "polyline";
    readonly points: ReadonlyArray<vec.Vector2>;
    readonly paint: Paint;
};

export type CircleNode = Base & {
    readonly kind: "circle";
    readonly center: vec.Vector2;
    readonly radius: number;
    readonly paint: Paint;
};

export type EllipseNode = Base & {
    readonly kind: "ellipse";
    readonly center: vec.Vector2;
    readonly radii: vec.Vector2;
    /** Degrees, clockwise on screen. */
    readonly rotation: number;
    readonly paint: Paint;
};

export type TextAnchor = "start" | "middle" | "end";
export type TextBaseline = "top" | "middle" | "alphabetic" | "bottom";

export type TextNode = Base & {
    readonly kind: "text";
    readonly position: vec.Vector2;
    readonly text: string;
    readonly fontSize: number;
    readonly fontWeight?: "normal" | "bold";
    readonly anchor: TextAnchor;
    readonly baseline: TextBaseline;
    readonly color: string;
};

/**
 * TeX, drawn by the host's math renderer (math-blocks), since neither
 * renderer typesets math itself.
 */
export type MathNode = Base & {
    readonly kind: "math";
    readonly position: vec.Vector2;
    readonly tex: string;
    readonly fontSize: number;
    readonly anchor: TextAnchor;
    readonly baseline: TextBaseline;
    readonly color: string;
};

export type ImageNode = Base & {
    readonly kind: "image";
    readonly url: string;
    readonly rect: Rect;
};

export type SceneNode =
    | GroupNode
    | PathNode
    | LineNode
    | PolyNode
    | CircleNode
    | EllipseNode
    | TextNode
    | MathNode
    | ImageNode;

/** Makes a group. */
export function group(
    id: string,
    children: ReadonlyArray<SceneNode | null | false | undefined>,
    options: {clip?: Rect; opacity?: number} = {},
): GroupNode {
    return {
        kind: "group",
        id,
        children: children.filter((c): c is SceneNode => Boolean(c)),
        ...options,
    };
}

/** Every node in a scene, parents before their children. */
export function* walk(node: SceneNode): Generator<SceneNode> {
    yield node;
    if (node.kind === "group") {
        for (const child of node.children) {
            yield* walk(child);
        }
    }
}

/** The node with this id, or null. */
export function findNode(root: SceneNode, id: string): SceneNode | null {
    for (const node of walk(root)) {
        if (node.id === id) {
            return node;
        }
    }
    return null;
}
