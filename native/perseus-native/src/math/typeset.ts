import {KA_MATH_COLORS, preprocessTex} from "@khanacademy/perseus-tex";
import {parse, operators} from "@math-blocks/tex";
import * as Typesetter from "@math-blocks/typesetter";

import type {MathColors} from "@khanacademy/perseus-tex";
import type * as Editor from "@math-blocks/editor";
import type {FontData} from "@math-blocks/opentype";

/** TeX that's been parsed, or the reason it couldn't be. */
export type ParsedTex =
    | {readonly row: Editor.types.CharRow; readonly error: null}
    | {readonly row: null; readonly error: string};

/**
 * Parsed TeX for each set of math colours, since the colour macros are
 * expanded into colours as it's parsed.
 */
const parsedByColors = new Map<MathColors, Map<string, ParsedTex>>();
const MAX_PARSED = 2000;

/**
 * TeX's font size switches (`\small`) and zero-width boxes
 * (`\mathllap`), which only change how math sits, not what it says.
 */
const LAYOUT_COMMANDS =
    /\\(?:tiny|scriptsize|footnotesize|small|normalsize|large|Large|LARGE|huge|Huge|mathllap|mathrlap|mathclap|llap|rlap|clap)(?![a-zA-Z])\s*/g;

function withoutLayoutCommands(tex: string): string {
    return tex.replace(LAYOUT_COMMANDS, "");
}

function tryParse(tex: string, colors: MathColors): ParsedTex {
    try {
        // preprocessTex caches only its default colours' results.
        const standard =
            colors === KA_MATH_COLORS
                ? preprocessTex(tex)
                : preprocessTex(tex, {colors});
        return {row: parse(standard), error: null};
    } catch (e) {
        return {row: null, error: e instanceof Error ? e.message : String(e)};
    }
}

/**
 * Parses KA content TeX into math-blocks' tree, after perseus-tex's
 * preprocessing (KA's nonstandard syntax and macros). Results are cached,
 * since the same TeX repeats across a question, its hints and its choices.
 * KA's colour macros (`\\blue` and the rest) draw in `colors`, the theme's
 * math colours.
 */
export function parseContentTex(
    tex: string,
    colors: MathColors = KA_MATH_COLORS,
): ParsedTex {
    let parsed = parsedByColors.get(colors);
    if (parsed == null) {
        parsed = new Map();
        parsedByColors.set(colors, parsed);
    }
    const cached = parsed.get(tex);
    if (cached) {
        return cached;
    }
    // Graphie labels size and overlap their TeX with commands math-blocks
    // doesn't know, and would read as letters; the math reads the same
    // without them.
    const result = tryParse(withoutLayoutCommands(tex), colors);
    if (parsed.size >= MAX_PARSED) {
        parsed.clear();
    }
    parsed.set(tex, result);
    return result;
}

/** Typeset math, with what's needed to line it up with text. */
export type TypesetMath = {
    readonly scene: Typesetter.SceneGraph.Scene;
    readonly width: number;
    readonly height: number;
    /** The distance from the top of the drawing to the math's baseline. */
    readonly ascent: number;
    /** The distance from the baseline to the bottom of the drawing. */
    readonly descent: number;
};

export type TypesetOptions = {
    readonly fontSize: number;
    readonly display: boolean;
};

/**
 * Typesets `row` with the same context math-blocks' MathView builds, and
 * works out where its baseline is, so inline math can sit on the baseline
 * of the text around it.
 *
 * MathView doesn't report its baseline yet (math-blocks #1520), so this
 * typesets the math itself. The drawing is the size `getSceneSize` gives,
 * the same size MathView's canvas is.
 */
export function typesetMath(
    row: Editor.types.CharRow,
    fontData: FontData,
    {fontSize, display}: TypesetOptions,
): TypesetMath {
    const scene = Typesetter.typeset(
        row,
        {
            fontData,
            baseFontSize: fontSize,
            mathStyle: display
                ? Typesetter.MathStyle.Display
                : Typesetter.MathStyle.Text,
            cramped: false,
            renderMode: Typesetter.RenderMode.Static,
            emptyRowPlaceholders: false,
            operators,
        },
        {showActivePlaceholder: false},
    );
    const {width, height} = Typesetter.SceneGraph.getSceneSize(scene);
    const descent = scene.content.bounds.depth;
    return {scene, width, height, ascent: height - descent, descent};
}
