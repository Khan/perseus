// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

const unaryCommand = `\\\\(?:blueD|ce)`;
const arg = `(?:\\s+[^{]|${block(2)})`;
const sqrtWithUnaryCommandArg = new RegExp(
    `(\\\\sqrt)(\\s*${unaryCommand}${arg})`,
    "g",
);
const sqrtWithDfracArg = new RegExp(
    `(\\\\sqrt)(\\s*\\\\dfrac${block(2)}${block(1)})`,
    "g",
);
export function fixSqrtBraces(tex: string): string {
    return tex
        .replace(sqrtWithUnaryCommandArg, "$1{$2}")
        .replace(sqrtWithDfracArg, "$1{$2}");
}
