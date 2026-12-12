// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

export function fixTextIt(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\textit\\s*(${block(4)})`, "g"),
        "\\text{\\it$1}",
    );
}
