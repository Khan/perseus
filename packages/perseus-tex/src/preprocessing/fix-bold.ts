// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block, color} from "./tex-syntax";

export function fixBold(tex: string): string {
    return tex.replace(
        new RegExp(
            `\\\\bold\\s*(\\\\(${color})(\\s+[a-zA-Z0-9]|${block(2)}))`,
            "g",
        ),
        "\\bold{$1}",
    );
}
