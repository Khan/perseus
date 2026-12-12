// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

const underlineWithMissingBraces = new RegExp(
    `(\\\\underline)(\\\\(?:${color}|text)${arg(2)})`,
    "g",
);
export function fixUnderline(tex: string): string {
    return tex.replace(underlineWithMissingBraces, "$1{$2}");
}
