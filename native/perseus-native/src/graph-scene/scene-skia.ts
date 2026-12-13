import {drawSceneOnCanvas} from "@math-blocks/react-native";
import {
    BlendMode,
    ClipOp,
    FontWeight,
    PaintStyle,
    Skia,
    StrokeCap,
    StrokeJoin,
} from "@shopify/react-native-skia";

import {parseContentTex, typesetMath} from "../math/typeset";
import {TEXT_FONT_FAMILY} from "../ui/text-fonts";

import type {TypesetMath} from "../math/typeset";
import type {
    MathNode,
    Paint,
    Rect,
    SceneNode,
    TextAnchor,
    TextBaseline,
    TextNode,
} from "@khanacademy/perseus-graph-scene";
import type {MathColors} from "@khanacademy/perseus-tex";
import type {FontData} from "@math-blocks/opentype";
import type {
    SkCanvas,
    SkColor,
    SkPaint,
    SkPath,
    SkParagraph,
    SkPicture,
    SkTypefaceFontProvider,
} from "@shopify/react-native-skia";

/** What text and math in a scene are drawn with. */
export type SceneFonts = {
    /** The math font, for math nodes, and text when there's no text font. */
    readonly fontData: FontData | null;
    /** Lato, from `TextFontsProvider`, for text nodes. */
    readonly textFonts: SkTypefaceFontProvider | null;
    /** The theme's colours for KA's colour macros in math nodes. */
    readonly mathColors?: MathColors;
};

/**
 * A color for Skia. Scene colors are CSS colors; Skia reads the same names
 * and hex forms. CSS variables mean nothing here: build native scenes with
 * a theme of real colors (see `lightTheme`).
 */
function color(css: string, alpha: number): SkColor {
    const parsed = Skia.Color(css);
    parsed[3] *= alpha;
    return parsed;
}

const CAPS = {
    butt: StrokeCap.Butt,
    round: StrokeCap.Round,
    square: StrokeCap.Square,
} as const;

const JOINS = {
    miter: StrokeJoin.Miter,
    round: StrokeJoin.Round,
    bevel: StrokeJoin.Bevel,
} as const;

/**
 * The fill and stroke paints for a node, following SVG's defaults: filled
 * black unless `fill` is "none", stroked only when `stroke` is set, 1px
 * wide, with butt caps and miter joins.
 */
function makePaints(
    paint: Paint,
    opacity: number,
): {fill: SkPaint | null; stroke: SkPaint | null} {
    const alpha = opacity * (paint.opacity ?? 1);
    let fill: SkPaint | null = null;
    if (paint.fill !== "none" && paint.fill !== "transparent") {
        fill = Skia.Paint();
        fill.setAntiAlias(true);
        fill.setStyle(PaintStyle.Fill);
        fill.setColor(
            color(paint.fill ?? "black", alpha * (paint.fillOpacity ?? 1)),
        );
    }
    let stroke: SkPaint | null = null;
    if (
        paint.stroke != null &&
        paint.stroke !== "none" &&
        paint.stroke !== "transparent" &&
        (paint.strokeWidth ?? 1) > 0
    ) {
        stroke = Skia.Paint();
        stroke.setAntiAlias(true);
        stroke.setStyle(PaintStyle.Stroke);
        stroke.setColor(
            color(paint.stroke, alpha * (paint.strokeOpacity ?? 1)),
        );
        stroke.setStrokeWidth(paint.strokeWidth ?? 1);
        stroke.setStrokeCap(CAPS[paint.lineCap ?? "butt"]);
        stroke.setStrokeJoin(JOINS[paint.lineJoin ?? "miter"]);
        stroke.setStrokeMiter(4);
        if (paint.dash != null && paint.dash.length > 0) {
            stroke.setPathEffect(Skia.PathEffect.MakeDash([...paint.dash], 0));
        }
    }
    return {fill, stroke};
}

function drawShape(
    canvas: SkCanvas,
    path: SkPath,
    paint: Paint,
    opacity: number,
) {
    const {fill, stroke} = makePaints(paint, opacity);
    // Skia fills an open path as if closed, as SVG fills a polyline.
    if (fill != null) {
        canvas.drawPath(path, fill);
    }
    if (stroke != null) {
        canvas.drawPath(path, stroke);
    }
}

function polyPath(
    points: ReadonlyArray<readonly [number, number]>,
    close: boolean,
): SkPath {
    const builder = Skia.PathBuilder.Make();
    points.forEach(([x, y], i) => {
        if (i === 0) {
            builder.moveTo(x, y);
        } else {
            builder.lineTo(x, y);
        }
    });
    if (close) {
        builder.close();
    }
    return builder.build();
}

/**
 * Where to put the top left of a box `width` by `height` whose text
 * baseline is `ascent` from its top, so it sits at `position` the way SVG's
 * `text-anchor` and `dominant-baseline` place text.
 */
function placeBox(
    [x, y]: readonly [number, number],
    anchor: TextAnchor,
    baseline: TextBaseline,
    width: number,
    height: number,
    ascent: number,
): [number, number] {
    const left =
        anchor === "start"
            ? x
            : anchor === "middle"
              ? x - width / 2
              : x - width;
    let top: number;
    switch (baseline) {
        case "top":
            top = y;
            break;
        case "middle":
            top = y - height / 2;
            break;
        case "alphabetic":
            top = y - ascent;
            break;
        case "bottom":
            top = y - height;
            break;
    }
    return [left, top];
}

/** Lato's x-height, as a fraction of its size, from its OS/2 table. */
const LATO_X_HEIGHT = 1013 / 2000;

/**
 * How far below a text node's position its alphabetic baseline goes, to
 * match where browsers put SVG text for each `dominant-baseline`: the
 * hanging baseline at 80% of the ascent, the middle at half the x-height
 * above the baseline, and the bottom at the descent.
 */
function svgBaselineOffset(
    baseline: TextBaseline,
    ascent: number,
    descent: number,
    fontSize: number,
): number {
    switch (baseline) {
        case "top":
            return 0.8 * ascent;
        case "middle":
            return (LATO_X_HEIGHT * fontSize) / 2;
        case "alphabetic":
            return 0;
        case "bottom":
            return -descent;
    }
}

/** TeX for plain text, for typesetting it when there's no text font. */
function textAsTex(text: string): string {
    return `\\text{${text.replace(/\\/g, "").replace(/([{}])/g, "\\$1")}}`;
}

function drawText(
    canvas: SkCanvas,
    node: TextNode,
    fonts: SceneFonts,
    opacity: number,
) {
    if (fonts.textFonts == null) {
        // Without Lato, text is typeset in the math font, as graphie labels
        // are.
        drawMath(
            canvas,
            {
                ...node,
                kind: "math",
                tex: textAsTex(node.text),
            },
            fonts,
            opacity,
        );
        return;
    }
    const paragraph = Skia.ParagraphBuilder.Make({}, fonts.textFonts)
        .pushStyle({
            fontFamilies: [TEXT_FONT_FAMILY],
            fontSize: node.fontSize,
            color: color(node.color, opacity),
            fontStyle: {
                weight:
                    node.fontWeight === "bold"
                        ? FontWeight.Bold
                        : FontWeight.Normal,
            },
        })
        .addText(node.text)
        .build();
    paragraph.layout(Number.MAX_SAFE_INTEGER);
    const metrics = paragraph.getLineMetrics()[0];
    const width = paragraph.getMaxIntrinsicWidth();
    const [x, y] = node.position;
    const left =
        node.anchor === "start"
            ? x
            : node.anchor === "middle"
              ? x - width / 2
              : x - width;
    const baselineY =
        y +
        svgBaselineOffset(
            node.baseline,
            metrics?.ascent ?? node.fontSize,
            metrics?.descent ?? 0,
            node.fontSize,
        );
    const top = baselineY - (metrics?.baseline ?? node.fontSize);
    paragraph.paint(canvas, left, top);
    paragraph.dispose();
}

/** `\text{…}` in TeX, with its braces escaped inside. */
const TEXT_RUN = /\\text\{((?:\\.|[^{}\\])*)\}/g;

type Run =
    | {readonly kind: "text"; readonly paragraph: SkParagraph}
    | {readonly kind: "math"; readonly math: TypesetMath};

/**
 * TeX that's text with math in it, such as a label's `\text{area }A`, as
 * runs of text in the text font and math in the math font. math-blocks
 * reads `\text{}` as math letters, without its spaces. Null when there's
 * no text in it, or no text font to draw it with.
 */
function textAndMathRuns(
    node: MathNode,
    fonts: SceneFonts,
    fontData: FontData,
    opacity: number,
): Array<Run> | null {
    const textFonts = fonts.textFonts;
    if (textFonts == null || !node.tex.includes("\\text{")) {
        return null;
    }
    const runs: Array<Run> = [];
    const addMath = (tex: string) => {
        if (tex.trim() === "") {
            return;
        }
        const parsed = parseContentTex(tex, fonts.mathColors);
        if (parsed.row != null) {
            runs.push({
                kind: "math",
                math: typesetMath(parsed.row, fontData, {
                    fontSize: node.fontSize,
                    display: false,
                }),
            });
        }
    };
    let last = 0;
    for (const match of node.tex.matchAll(TEXT_RUN)) {
        addMath(node.tex.slice(last, match.index));
        last = match.index + match[0].length;
        const text = match[1].replace(/\\(.)/g, "$1");
        const paragraph = Skia.ParagraphBuilder.Make({}, textFonts)
            .pushStyle({
                fontFamilies: [TEXT_FONT_FAMILY],
                fontSize: node.fontSize,
                color: color(node.color, opacity),
            })
            .addText(text)
            .build();
        paragraph.layout(Number.MAX_SAFE_INTEGER);
        runs.push({kind: "text", paragraph});
    }
    addMath(node.tex.slice(last));
    return runs;
}

/** How far a run reaches above and below its baseline, and its width. */
function runMetrics(run: Run): {
    width: number;
    ascent: number;
    descent: number;
} {
    if (run.kind === "math") {
        return {
            width: run.math.width,
            ascent: run.math.ascent,
            descent: run.math.height - run.math.ascent,
        };
    }
    const baseline = run.paragraph.getLineMetrics()[0]?.baseline ?? 0;
    return {
        width: run.paragraph.getMaxIntrinsicWidth(),
        ascent: baseline,
        descent: run.paragraph.getHeight() - baseline,
    };
}

/** Text and math runs side by side, on one baseline. */
function drawRuns(
    canvas: SkCanvas,
    node: MathNode,
    runs: ReadonlyArray<Run>,
    opacity: number,
) {
    const metrics = runs.map(runMetrics);
    const width = metrics.reduce((sum, m) => sum + m.width, 0);
    const ascent = Math.max(0, ...metrics.map((m) => m.ascent));
    const descent = Math.max(0, ...metrics.map((m) => m.descent));
    const [left, top] = placeBox(
        node.position,
        node.anchor,
        node.baseline,
        width,
        ascent + descent,
        ascent,
    );
    const baselineY = top + ascent;
    let x = left;
    runs.forEach((run, i) => {
        const m = metrics[i];
        if (run.kind === "text") {
            run.paragraph.paint(canvas, x, baselineY - m.ascent);
            run.paragraph.dispose();
        } else {
            canvas.save();
            canvas.translate(x, baselineY - m.ascent);
            if (opacity < 1) {
                const layer = Skia.Paint();
                layer.setAlphaf(opacity);
                canvas.saveLayer(layer);
            }
            drawSceneOnCanvas(canvas, run.math.scene, {color: node.color});
            if (opacity < 1) {
                canvas.restore();
            }
            canvas.restore();
        }
        x += m.width;
    });
}

function drawMath(
    canvas: SkCanvas,
    node: MathNode,
    fonts: SceneFonts,
    opacity: number,
) {
    if (fonts.fontData == null) {
        return;
    }
    const runs = textAndMathRuns(node, fonts, fonts.fontData, opacity);
    if (runs != null) {
        drawRuns(canvas, node, runs, opacity);
        return;
    }
    const parsed = parseContentTex(node.tex, fonts.mathColors);
    if (parsed.row == null) {
        return;
    }
    const math = typesetMath(parsed.row, fonts.fontData, {
        fontSize: node.fontSize,
        display: false,
    });
    const [left, top] = placeBox(
        node.position,
        node.anchor,
        node.baseline,
        math.width,
        math.height,
        math.ascent,
    );
    canvas.save();
    canvas.translate(left, top);
    if (opacity < 1) {
        const layer = Skia.Paint();
        layer.setAlphaf(opacity);
        canvas.saveLayer(layer);
    }
    drawSceneOnCanvas(canvas, math.scene, {color: node.color});
    if (opacity < 1) {
        canvas.restore();
    }
    canvas.restore();
}

function drawGroup(
    canvas: SkCanvas,
    children: ReadonlyArray<SceneNode>,
    clip: Rect | undefined,
    groupOpacity: number | undefined,
    fonts: SceneFonts,
    opacity: number,
) {
    canvas.save();
    if (clip != null) {
        canvas.clipRect(
            Skia.XYWHRect(clip.x, clip.y, clip.width, clip.height),
            ClipOp.Intersect,
            true,
        );
    }
    // A group's opacity applies to its children together, as SVG's does,
    // so overlapping children don't show through each other.
    const layered = groupOpacity != null && groupOpacity < 1;
    if (layered) {
        const layer = Skia.Paint();
        layer.setAlphaf(groupOpacity);
        layer.setBlendMode(BlendMode.SrcOver);
        canvas.saveLayer(layer);
    }
    for (const child of children) {
        drawNode(canvas, child, fonts, opacity);
    }
    if (layered) {
        canvas.restore();
    }
    canvas.restore();
}

/**
 * Draws one scene node, and its children, on a Skia canvas whose
 * coordinates are scene pixels. `opacity` multiplies the node's own.
 *
 * Images aren't drawn: Skia needs them loaded first, and no graph scene
 * has one yet.
 */
export function drawNode(
    canvas: SkCanvas,
    node: SceneNode,
    fonts: SceneFonts,
    opacity = 1,
): void {
    switch (node.kind) {
        case "group":
            drawGroup(
                canvas,
                node.children,
                node.clip,
                node.opacity,
                fonts,
                opacity,
            );
            return;
        case "path": {
            const path = Skia.Path.MakeFromSVGString(node.d);
            if (path != null) {
                drawShape(canvas, path, node.paint, opacity);
            }
            return;
        }
        case "line": {
            // A line has no inside, so SVG never fills it.
            const path = polyPath([node.from, node.to], false);
            drawShape(canvas, path, {...node.paint, fill: "none"}, opacity);
            return;
        }
        case "polygon":
        case "polyline": {
            const closed = node.kind === "polygon";
            drawShape(
                canvas,
                polyPath(node.points, closed),
                node.paint,
                opacity,
            );
            return;
        }
        case "circle": {
            const path = Skia.PathBuilder.Make()
                .addCircle(node.center[0], node.center[1], node.radius)
                .build();
            drawShape(canvas, path, node.paint, opacity);
            return;
        }
        case "ellipse": {
            const [cx, cy] = node.center;
            const [rx, ry] = node.radii;
            const path = Skia.PathBuilder.Make()
                .addOval(Skia.XYWHRect(cx - rx, cy - ry, rx * 2, ry * 2))
                .build();
            canvas.save();
            canvas.rotate(node.rotation, cx, cy);
            drawShape(canvas, path, node.paint, opacity);
            canvas.restore();
            return;
        }
        case "text":
            drawText(canvas, node, fonts, opacity);
            return;
        case "math":
            drawMath(canvas, node, fonts, opacity);
            return;
        case "image":
            return;
    }
}

/**
 * Records a scene as one picture, for a `Picture` in a Skia canvas or a
 * raster surface. `bounds` is the area to record, in scene pixels; the
 * picture keeps the scene's coordinates.
 *
 * The caller owns the picture and disposes of it.
 */
export function recordScene(
    scene: SceneNode,
    bounds: Rect,
    fonts: SceneFonts,
): SkPicture {
    const recorder = Skia.PictureRecorder();
    const canvas = recorder.beginRecording(
        Skia.XYWHRect(bounds.x, bounds.y, bounds.width, bounds.height),
    );
    drawNode(canvas, scene, fonts);
    return recorder.finishRecordingAsPicture();
}
