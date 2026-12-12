// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block, color} from "./tex-syntax";

const oversetWithMissingBraces = new RegExp(
    `(\\\\overset${block(3)})(\\\\${color}(?:\\d|${block(0)}))`,
    "g",
);
export function fixOversetBraces(tex: string): string {
    return tex.replace(oversetWithMissingBraces, "$1{$2}");
}
