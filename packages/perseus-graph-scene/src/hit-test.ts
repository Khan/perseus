import {vec} from "@khanacademy/perseus-graph-logic";

import type {SceneNode} from "./scene";

/** Something a touch can land on: a node's id and where it is. */
export type HitTarget = {
    readonly id: string;
    readonly center: vec.Vector2;
    /** How far from the center, in pixels, still counts. */
    readonly radius: number;
};

/**
 * The target nearest `pixel` within its radius, or null. Later targets win
 * ties, since they're drawn on top.
 */
export function hitTest(
    targets: ReadonlyArray<HitTarget>,
    pixel: vec.Vector2,
): HitTarget | null {
    let best: HitTarget | null = null;
    let bestDist = Infinity;
    for (const target of targets) {
        const d = vec.dist(target.center, pixel);
        if (d <= target.radius && d <= bestDist) {
            best = target;
            bestDist = d;
        }
    }
    return best;
}

/** Hit targets for each circle node in a scene, padded to `minRadius`. */
export function circleTargets(
    root: SceneNode,
    minRadius: number,
): Array<HitTarget> {
    const out: Array<HitTarget> = [];
    function visit(node: SceneNode) {
        if (node.kind === "group") {
            node.children.forEach(visit);
        } else if (node.kind === "circle") {
            out.push({
                id: node.id,
                center: node.center,
                radius: Math.max(node.radius, minRadius),
            });
        }
    }
    visit(root);
    return out;
}
