// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

export function fixText(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\text\\s*(\\\\(${color})${arg(2)})`, "g"),
        "\\text{$1}",
    );
}
