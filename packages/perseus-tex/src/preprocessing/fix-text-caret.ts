// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

const textWithBlockArg = new RegExp(`\\\\text(${block(3)})`, "g");
function fixCaretsInsideInnerBlock(tex) {
    return tex.replace(/(\$[^$]*\$)|(\\\^[a-z])|([\\^])/g, (token) => {
        if (token === "^") {
            return "\\unicode{0x005e}";
        }
        return token;
    });
}
export function fixTextCaret(tex: string): string {
    return tex
        .replace("\\dfrac{27}{25} \\text^2", "\\dfrac{27}{25} \\text{^}2")
        .replace("\\text ^+(aq)", "\\text{^}+(aq)")
        .replace(
            // Find all occurrences of \text followed by a block...
            textWithBlockArg,
            // ...and fix up the contents of the block...
            (_, innerBlock) => {
                return `\\text${fixCaretsInsideInnerBlock(innerBlock)}`;
            },
        );
}
