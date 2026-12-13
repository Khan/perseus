import {drawSceneOnCanvas} from "@math-blocks/react-native";
import {FontWeight, Skia} from "@shopify/react-native-skia";

import {parseContentTex, typesetMath} from "../math/typeset";
import {TEXT_FONT_FAMILY} from "../ui/text-fonts";
import {typography} from "../ui/theme";

import {
    getLabelOffset,
    getLabelRotation,
    graphPointToPixels,
} from "./graphie-data";
import {labelColor} from "./label-colors";

import type {GraphieData, GraphieLabel} from "./graphie-data";
import type {TypesetMath} from "../math/typeset";
import type {PerseusTheme} from "../ui/theme";
import type {MathColors} from "@khanacademy/perseus-tex";
import type {FontData} from "@math-blocks/opentype";
import type {
    SkCanvas,
    SkParagraph,
    SkPicture,
    SkTypefaceFontProvider,
} from "@shopify/react-native-skia";

/** Graphie labels' padding, in pixels at full size, as on the web. */
const LABEL_PADDING = 7;

/** Where a label's box goes on the drawing, padding included. */
export type LabelBox = {
    readonly left: number;
    readonly top: number;
    readonly width: number;
    readonly height: number;
    readonly padding: number;
    /** Degrees clockwise, about the box's centre, as CSS turns it. */
    readonly rotation: number;
};

/**
 * Places a label whose content is `contentWidth` by `contentHeight` on a
 * graphie drawn `width` by `height`, `scale` times its full size.
 */
export function placeLabel(
    label: GraphieLabel,
    range: GraphieData["range"],
    {width, height, scale}: {width: number; height: number; scale: number},
    contentWidth: number,
    contentHeight: number,
): LabelBox {
    const padding = LABEL_PADDING * scale;
    const boxWidth = contentWidth + 2 * padding;
    const boxHeight = contentHeight + 2 * padding;
    const [x, y] = graphPointToPixels(label.coordinates, range, width, height);
    const [dx, dy] = getLabelOffset(label.alignment, boxWidth, boxHeight);
    return {
        left: x + dx,
        top: y + dy,
        width: boxWidth,
        height: boxHeight,
        padding,
        rotation: getLabelRotation(label.style?.transform),
    };
}

type LabelContent =
    | {readonly kind: "math"; readonly math: TypesetMath}
    | {readonly kind: "text"; readonly paragraph: SkParagraph};

type PreparedLabel = {
    readonly content: LabelContent;
    readonly color: string;
    readonly box: LabelBox;
};

/** TeX for plain text, for typesetting it when there's no text font. */
function textAsTex(text: string): string {
    return `\\text{${text.replace(/\\/g, "").replace(/([{}])/g, "\\$1")}}`;
}

function typesetLabelMath(
    tex: string,
    fontData: FontData,
    fontSize: number,
    mathColors: MathColors,
): LabelContent | null {
    const parsed = parseContentTex(tex, mathColors);
    if (parsed.row == null) {
        return null;
    }
    return {
        kind: "math",
        math: typesetMath(parsed.row, fontData, {fontSize, display: false}),
    };
}

function layOutLabel(
    label: GraphieLabel,
    fontData: FontData,
    textFonts: SkTypefaceFontProvider | null,
    fontSize: number,
    color: string,
    mathColors: MathColors,
): LabelContent | null {
    if (label.typesetAsMath) {
        return typesetLabelMath(
            label.content,
            fontData,
            fontSize * typography.mathScale,
            mathColors,
        );
    }
    if (textFonts == null) {
        return typesetLabelMath(
            textAsTex(label.content),
            fontData,
            fontSize,
            mathColors,
        );
    }
    const bold = label.style?.["font-weight"] === "bold";
    const paragraph = Skia.ParagraphBuilder.Make({}, textFonts)
        .pushStyle({
            fontFamilies: [TEXT_FONT_FAMILY],
            fontSize,
            color: Skia.Color(color),
            fontStyle: {weight: bold ? FontWeight.Bold : FontWeight.Normal},
        })
        .addText(label.content)
        .build();
    // Labels don't wrap, as on the web.
    paragraph.layout(Number.MAX_SAFE_INTEGER);
    return {kind: "text", paragraph};
}

function contentSize(content: LabelContent): [number, number] {
    if (content.kind === "math") {
        return [content.math.width, content.math.height];
    }
    return [
        Math.ceil(content.paragraph.getMaxIntrinsicWidth()),
        content.paragraph.getHeight(),
    ];
}

function drawLabel(canvas: SkCanvas, {content, color, box}: PreparedLabel) {
    canvas.save();
    if (box.rotation !== 0) {
        canvas.rotate(
            box.rotation,
            box.left + box.width / 2,
            box.top + box.height / 2,
        );
    }
    const x = box.left + box.padding;
    const y = box.top + box.padding;
    if (content.kind === "math") {
        canvas.translate(x, y);
        drawSceneOnCanvas(canvas, content.math.scene, {color});
    } else {
        content.paragraph.paint(canvas, x, y);
    }
    canvas.restore();
}

const EPSILON = 1e-6;

/** A rectangle, in the drawing's pixels. */
export type Bounds = {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
};

/**
 * The smallest rectangle that holds the drawing and every label box, turned
 * as it's drawn. Labels can stick out past the SVG, such as an axis title
 * under the graph, as they do on the web.
 */
export function getLabelsBounds(
    width: number,
    height: number,
    boxes: ReadonlyArray<LabelBox>,
): Bounds {
    let [x0, y0, x1, y1] = [0, 0, width, height];
    for (const box of boxes) {
        const radians = (box.rotation * Math.PI) / 180;
        const cos = Math.abs(Math.cos(radians));
        const sin = Math.abs(Math.sin(radians));
        const w = box.width * cos + box.height * sin;
        const h = box.width * sin + box.height * cos;
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        x0 = Math.min(x0, cx - w / 2);
        y0 = Math.min(y0, cy - h / 2);
        x1 = Math.max(x1, cx + w / 2);
        y1 = Math.max(y1, cy + h / 2);
    }
    // Whole pixels, out from the edges. The nudge keeps rounding error in
    // the trigonometry, such as cos(90°) not being quite 0, from adding a
    // pixel.
    const left = Math.floor(x0 + EPSILON);
    const top = Math.floor(y0 + EPSILON);
    return {
        x: left,
        y: top,
        width: Math.ceil(x1 - EPSILON) - left,
        height: Math.ceil(y1 - EPSILON) - top,
    };
}

/** A graphie's labels, recorded, and the area they and the SVG cover. */
export type GraphieLabels = {
    /** Drawn in the drawing's coordinates, so it may reach past (0, 0). */
    readonly picture: SkPicture;
    readonly bounds: Bounds;
};

/**
 * Typesets a graphie's labels and records them, placed and turned, as one
 * picture, to go over its SVG in the same canvas.
 * Labels whose math can't be parsed are left out.
 *
 * Text labels are in Lato when the host gives Skia its fonts (see
 * `TextFontsProvider`), and in the math font otherwise.
 *
 * The caller owns the picture and disposes of it.
 */
export function recordGraphieLabels(
    data: GraphieData,
    size: {width: number; height: number; scale: number},
    fontData: FontData,
    textFonts: SkTypefaceFontProvider | null,
    theme: PerseusTheme,
): GraphieLabels {
    const fontSize = typography.fontSize * size.scale;
    const prepared: Array<PreparedLabel> = [];
    for (const label of data.labels) {
        const color = labelColor(label.style?.color, theme);
        const content = layOutLabel(
            label,
            fontData,
            textFonts,
            fontSize,
            color,
            theme.mathColors,
        );
        if (content != null) {
            const [w, h] = contentSize(content);
            prepared.push({
                content,
                color,
                box: placeLabel(label, data.range, size, w, h),
            });
        }
    }

    const bounds = getLabelsBounds(
        size.width,
        size.height,
        prepared.map((label) => label.box),
    );
    const recorder = Skia.PictureRecorder();
    const canvas = recorder.beginRecording(
        Skia.XYWHRect(bounds.x, bounds.y, bounds.width, bounds.height),
    );
    for (const label of prepared) {
        drawLabel(canvas, label);
    }
    for (const {content} of prepared) {
        if (content.kind === "text") {
            content.paragraph.dispose();
        }
    }
    return {picture: recorder.finishRecordingAsPicture(), bounds};
}
