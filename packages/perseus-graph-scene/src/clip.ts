import type {Rect} from "./viewport";
import type {vec} from "@khanacademy/perseus-graph-logic";

/**
 * Clips the line through `a` and `b` to a rectangle (Liang-Barsky).
 * `extend` says which ends go on past their point: neither for a segment,
 * "end" for a ray from `a` through `b`, "both" for a line. Returns null when
 * none of it is inside.
 */
export function clipLine(
    a: vec.Vector2,
    b: vec.Vector2,
    rect: Rect,
    extend: "none" | "end" | "both" = "none",
): [vec.Vector2, vec.Vector2] | null {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    if (dx === 0 && dy === 0) {
        return null;
    }
    let t0 = extend === "both" ? -Infinity : 0;
    let t1 = extend === "none" ? 1 : Infinity;
    const checks: Array<[number, number]> = [
        [-dx, a[0] - rect.x],
        [dx, rect.x + rect.width - a[0]],
        [-dy, a[1] - rect.y],
        [dy, rect.y + rect.height - a[1]],
    ];
    for (const [p, q] of checks) {
        if (p === 0) {
            if (q < 0) {
                return null;
            }
            continue;
        }
        const t = q / p;
        if (p < 0) {
            t0 = Math.max(t0, t);
        } else {
            t1 = Math.min(t1, t);
        }
    }
    if (t0 > t1 || !Number.isFinite(t0) || !Number.isFinite(t1)) {
        return null;
    }
    return [
        [a[0] + t0 * dx, a[1] + t0 * dy],
        [a[0] + t1 * dx, a[1] + t1 * dy],
    ];
}
