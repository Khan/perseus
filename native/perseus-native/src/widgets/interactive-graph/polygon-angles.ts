import {geometry} from "@khanacademy/kmath";
import {
    calculateScaledRadius,
    isConcavePolygonVertex,
    vec,
} from "@khanacademy/perseus-graph-logic";
import {getScale, text, toPixels} from "@khanacademy/perseus-graph-scene";

import type {PolygonGraphState} from "@khanacademy/perseus-graph-logic";
import type {
    GraphTheme,
    SceneNode,
    Viewport,
} from "@khanacademy/perseus-graph-scene";

/** The web's test for a right angle at a polygon's vertex. */
function isRightAngle(angle: number): boolean {
    return Math.abs(angle - Math.PI / 2) < 0.01;
}

/**
 * The angle's measure as the web writes it: whole degrees when the graph
 * snaps to angles, tenths otherwise, with "≈" before a rounded value.
 */
export function polygonAngleText(
    degrees: number,
    snapTo: PolygonGraphState["snapTo"],
): string {
    const rounded = parseFloat(degrees.toFixed(snapTo === "angles" ? 0 : 1));
    return Number.isInteger(rounded) ? `${rounded}°` : `≈ ${rounded}°`;
}

/**
 * One vertex's indicator, ported from the web's `PolygonAngle`: a square
 * at a right angle and, when the graph shows angles, an arc at any other
 * angle and the angle's measure.
 */
function polygonAngle(
    i: number,
    center: vec.Vector2,
    endPoints: [vec.Vector2, vec.Vector2],
    state: PolygonGraphState,
    viewport: Viewport,
    theme: GraphTheme,
): ReadonlyArray<SceneNode> {
    const showAngles = state.showAngles === true;
    const [start, end] = endPoints;
    const radius = calculateScaledRadius(state.range);
    const a = vec.dist(center, start);
    const b = vec.dist(center, end);
    const c = vec.dist(start, end);
    if (a === 0 || b === 0) {
        return [];
    }
    let cosine = (a ** 2 + b ** 2 - c ** 2) / (2 * a * b);
    if (cosine < -1 || cosine > 1) {
        cosine = Math.round(cosine);
    }
    const angle = Math.acos(cosine);

    const toArc = (p: vec.Vector2, length: number) =>
        vec.add(center, vec.scale(vec.sub(p, center), radius / length));
    const arcStart = toArc(start, a);
    const arcEnd = toArc(end, b);
    const corner = vec.add(
        center,
        vec.add(vec.sub(arcStart, center), vec.sub(arcEnd, center)),
    );
    const [startPx, endPx, cornerPx] = [arcStart, arcEnd, corner].map((p) =>
        toPixels(viewport, p),
    );
    const paint = {stroke: theme.foreground, strokeWidth: 1, fill: "none"};
    const square: SceneNode = {
        kind: "polyline",
        id: `polygon-angle-${i}-right-angle`,
        points: [startPx, cornerPx, endPx],
        paint,
    };
    if (!showAngles) {
        return isRightAngle(angle) ? [square] : [];
    }

    const isConcave = isConcavePolygonVertex(center, endPoints);
    const [sx, sy] = getScale(viewport);
    // The web sweeps the arc in graph units, where y points up; on screen
    // it turns the other way.
    const arc: SceneNode = {
        kind: "path",
        id: `polygon-angle-${i}-arc`,
        d:
            `M${startPx[0]} ${startPx[1]}` +
            `A${radius * sx} ${radius * sy} 0 ${isConcave ? 1 : 0} 0 ` +
            `${endPx[0]} ${endPx[1]}`,
        paint,
    };
    const degrees = (angle * 180) / Math.PI;
    const centerY = center[1];
    const [, cornerY] = corner;
    const distance =
        Math.abs(cornerY - centerY) < 0.2 || vec.dist(corner, center) < 0.3
            ? 20
            : 10;
    // mafs's `attach`, which the web uses: "s" sets the text's top on the
    // point and moves it up, "n" sets its baseline there and moves it down.
    const below = cornerY - centerY > 0;
    const label = text(
        viewport,
        `polygon-angle-${i}-label`,
        corner,
        polygonAngleText(isConcave ? 360 - degrees : degrees, state.snapTo),
        {
            color: theme.foreground,
            fontSize: 16,
            fontWeight: "bold",
            baseline: below ? "top" : "alphabetic",
            offset: [0, below ? -distance : distance],
        },
    );
    return [!isConcave && isRightAngle(angle) ? square : arc, label];
}

/** The angle indicators at a closed polygon's vertices, as on the web. */
export function polygonAngles(
    state: PolygonGraphState,
    viewport: Viewport,
    theme: GraphTheme,
): ReadonlyArray<SceneNode> {
    const {coords} = state;
    if (coords.length < 3) {
        return [];
    }
    const isClockwise = geometry.clockwise(coords.map((p) => [...p]));
    return coords.flatMap((center, i) => {
        const previous = coords[(i - 1 + coords.length) % coords.length];
        const next = coords[(i + 1) % coords.length];
        const endPoints: [vec.Vector2, vec.Vector2] = isClockwise
            ? [previous, next]
            : [next, previous];
        return polygonAngle(i, center, endPoints, state, viewport, theme);
    });
}
