// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

const overlineWithMissingBraces = new RegExp(
    `(\\\\overline)(\\\\(?:text|${color})${arg(1)})`,
    "g",
);
export function fixOverline(tex: string): string {
    return tex.replace(overlineWithMissingBraces, "$1{$2}");
}
