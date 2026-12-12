// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

export function fixUnderset(tex: string): string {
    return tex.replace(
        new RegExp(`(\\\\underset${block(1)})(\\\\redE\\s*${block(2)})`, "g"),
        "$1{$2}",
    );
}
