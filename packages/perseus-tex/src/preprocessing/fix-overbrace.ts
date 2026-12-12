// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

export function fixOverbraces(tex: string): string {
    return tex.replace(
        new RegExp(`(\\\\overbrace)(\\\\${color}${arg(1)})`, "g"),
        "$1{$2}",
    );
}
