// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

const textWithBlockArg = new RegExp(`\\\\(text|textbf)(${block(3)})`, "g");
function fixUnderscoresInsideInnerBlock(tex) {
    return (
        tex
            // Fix specific cases
            .replace(new RegExp("_Multipliziere "), "Multipliziere ")
            // words with _'s, eg: tiger_friend
            .replace(/\$[^$]*\$|\\_|_/g, (token) => {
                if (token === "_") {
                    return "\\_";
                }
                return token;
            })
    );
}
export function fixTextUnderscores(tex: string): string {
    return tex.replace(/^\s*(_+)\s*$/, "\\text{$1}").replace(
        // Find all occurrences of \text or \textbf followed by a block...
        textWithBlockArg,
        // ...and fix up the contents of the block...
        (wholeString, command, innerBlock) => {
            return `\\${command}${fixUnderscoresInsideInnerBlock(innerBlock)}`;
        },
    );
}
