/**
 * Reading graphies: a `web+graphie://host/HASH` URL stands for an SVG
 * background at `https://host/HASH.svg` and its labels at
 * `https://host/HASH-data.json`, as `@khan/graffiti` and the older
 * graphie-to-png editor write them.
 */

export const GRAPHIE_PREFIX = "web+graphie://";

/** Directions a label sits in from its point, as in web graphie. */
type LabelDirection =
    | "center"
    | "above"
    | "below"
    | "right"
    | "left"
    | "above right"
    | "above left"
    | "below right"
    | "below left";

export type GraphieLabel = {
    readonly content: string;
    /** Where the label is, in graph units. */
    readonly coordinates: readonly [number, number];
    /** A direction, or an angle in radians that the label sits towards. */
    readonly alignment: LabelDirection | number;
    readonly typesetAsMath: boolean;
    /** CSS for the label, of which color, bold and a rotation are used. */
    readonly style?: {
        readonly color?: string;
        readonly "font-weight"?: string;
        readonly transform?: string;
    };
};

export type GraphieData = {
    /** The graph's x and y ranges, which map onto the SVG's width and height. */
    readonly range: readonly [
        readonly [number, number],
        readonly [number, number],
    ];
    readonly labels: ReadonlyArray<GraphieLabel>;
};

export function isGraphieUrl(url: string): boolean {
    return url.startsWith(GRAPHIE_PREFIX);
}

/** The URLs of a graphie's SVG and its label data. */
export function getGraphieUrls(url: string): {svg: string; data: string} {
    const base = "https://" + url.slice(GRAPHIE_PREFIX.length);
    return {svg: `${base}.svg`, data: `${base}-data.json`};
}

/**
 * Parses a graphie's data file. It's JSONP, `svgData<hash>({...});`, so
 * the callback around the JSON is taken off first.
 */
export function parseGraphieData(text: string): GraphieData {
    const start = text.indexOf("(");
    const end = text.lastIndexOf(")");
    const json =
        start >= 0 && end > start && !text.trimStart().startsWith("{")
            ? text.slice(start + 1, end)
            : text;
    const data = JSON.parse(json);
    return {range: data.range, labels: data.labels ?? []};
}

/**
 * Where a point in graph units is on the graphie, in pixels from its top
 * left, when the graphie is drawn `width` by `height`.
 */
export function graphPointToPixels(
    [x, y]: readonly [number, number],
    range: GraphieData["range"],
    width: number,
    height: number,
): [number, number] {
    const [[xMin, xMax], [yMin, yMax]] = range;
    return [
        ((x - xMin) / (xMax - xMin)) * width,
        ((yMax - y) / (yMax - yMin)) * height,
    ];
}

const LABEL_DIRECTIONS: Record<LabelDirection, readonly [number, number]> = {
    center: [-0.5, -0.5],
    above: [-0.5, -1.0],
    "above right": [0.0, -1.0],
    right: [0.0, -0.5],
    "below right": [0.0, 0.0],
    below: [-0.5, 0.0],
    "below left": [-1.0, 0.0],
    left: [-1.0, -0.5],
    "above left": [-1.0, -1.0],
};

/**
 * How far to move a label of the given size (padding included) from its
 * point, so it sits in its direction, as web graphie's label margins do.
 */
export function getLabelOffset(
    alignment: GraphieLabel["alignment"],
    width: number,
    height: number,
): [number, number] {
    if (typeof alignment === "number") {
        // An angle: the label's centre goes out from the point that way,
        // far enough that the label's box clears it. Graphie's y points
        // up, the screen's down.
        const x = Math.cos(alignment);
        const y = Math.sin(alignment);
        const scale = Math.min(
            width / 2 / Math.abs(x),
            height / 2 / Math.abs(y),
        );
        return [-width / 2 + x * scale, -height / 2 - y * scale];
    }
    const [dx, dy] = LABEL_DIRECTIONS[alignment] ?? LABEL_DIRECTIONS.center;
    return [dx * width, dy * height];
}

/**
 * The rotation in a label's CSS `transform`, such as "rotate(-90deg)" on a
 * y-axis title, in degrees, or 0.
 */
export function getLabelRotation(transform: string | undefined): number {
    const match = /rotate\(\s*(-?[\d.]+)\s*(deg|rad)?\s*\)/.exec(
        transform ?? "",
    );
    if (match == null) {
        return 0;
    }
    const value = Number(match[1]);
    return match[2] === "rad" ? (value * 180) / Math.PI : value;
}

/** The size an SVG says it is, from its width and height or viewBox. */
export function getSvgSize(
    svg: string,
): {width: number; height: number} | null {
    const tag = /<svg\b[^>]*>/.exec(svg)?.[0] ?? "";
    const attr = (name: string) =>
        parseFloat(new RegExp(`\\s${name}="([\\d.]+)`).exec(tag)?.[1] ?? "");
    const width = attr("width");
    const height = attr("height");
    if (width > 0 && height > 0) {
        return {width, height};
    }
    const viewBox = /viewBox="([^"]+)"/.exec(tag)?.[1]?.split(/[\s,]+/);
    if (viewBox?.length === 4) {
        return {width: Number(viewBox[2]), height: Number(viewBox[3])};
    }
    return null;
}

type Loaded = {readonly svg: string; readonly data: GraphieData | null};
const cache = new Map<string, Promise<Loaded>>();

/**
 * Loads a graphie's SVG and labels, once per URL. A graphie whose data
 * file is missing still draws, with no labels.
 */
export function loadGraphie(url: string): Promise<Loaded> {
    const cached = cache.get(url);
    if (cached != null) {
        return cached;
    }
    const urls = getGraphieUrls(url);
    const loaded = Promise.all([
        fetch(urls.svg).then((response) => {
            if (!response.ok) {
                throw new Error(`Graphie SVG ${response.status}: ${urls.svg}`);
            }
            return response.text();
        }),
        fetch(urls.data)
            .then((response) => (response.ok ? response.text() : null))
            .then((text) => (text == null ? null : parseGraphieData(text)))
            .catch(() => null),
    ]).then(([svg, data]) => ({svg, data}));
    // A failed load can be tried again.
    loaded.catch(() => cache.delete(url));
    cache.set(url, loaded);
    return loaded;
}
