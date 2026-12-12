// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, block, color} from "./tex-syntax";

const dfracFirstArgWithMissingBraces = new RegExp(
    `(\\\\dfrac)(\\\\${color}${arg(1)}|\\d)`,
    "g",
);
const dfracSecondArgWithMissingBraces = new RegExp(
    `(\\\\dfrac${block(2)})(\\s*\\\\${color}${arg(1)})`,
    "g",
);
export function fixDfracBraces(tex: string): string {
    return tex
        .replace(dfracFirstArgWithMissingBraces, "$1{$2}")
        .replace(dfracSecondArgWithMissingBraces, "$1{$2}");
}
