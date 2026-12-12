// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

export function fixHatBraces(tex: string): string {
    return tex
        .replace(/\\hat\s*\\bold\s+([a-z])/g, "\\hat{\\bold $1}")
        .replace(new RegExp(`(\\\\hat)(\\\\text${block(0)})`), "$1{$2}");
}
