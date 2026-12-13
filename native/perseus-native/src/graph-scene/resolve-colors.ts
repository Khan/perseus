import type {Paint, SceneNode} from "@khanacademy/perseus-graph-scene";

function resolvePaint(
    paint: Paint,
    variables: Readonly<Record<string, string>>,
): Paint {
    const fill = paint.fill == null ? undefined : variables[paint.fill];
    const stroke = paint.stroke == null ? undefined : variables[paint.stroke];
    if (fill == null && stroke == null) {
        return paint;
    }
    return {
        ...paint,
        ...(fill == null ? null : {fill}),
        ...(stroke == null ? null : {stroke}),
    };
}

/**
 * The scene with each colour that's a CSS variable in `variables` replaced
 * by its value, since Skia reads only real colours. Nodes that don't change
 * are kept, so a scene without variables comes back as it is.
 */
export function resolveSceneColors(
    node: SceneNode,
    variables: Readonly<Record<string, string>>,
): SceneNode {
    switch (node.kind) {
        case "group": {
            const children = node.children.map((child) =>
                resolveSceneColors(child, variables),
            );
            return children.every((child, i) => child === node.children[i])
                ? node
                : {...node, children};
        }
        case "text":
        case "math": {
            const color = variables[node.color];
            return color == null ? node : {...node, color};
        }
        case "image":
            return node;
        default: {
            const paint = resolvePaint(node.paint, variables);
            return paint === node.paint ? node : {...node, paint};
        }
    }
}
