// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

export function fixSpaceBlocks(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\space(${block(0)})`, "g"),
        (wholeString, innerBlock) => {
            return " " + innerBlock.replace(new RegExp(`[{}]`, "g"), "");
        },
    );
}
