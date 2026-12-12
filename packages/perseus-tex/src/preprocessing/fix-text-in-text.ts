// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

const textWithBlockArg = new RegExp(`\\\\\\\\|\\\\text(${block(3)})`, "g");
export function fixTextInText(tex: string): string {
    return tex.replace(
        // Find all occurrences of \text followed by a block...
        textWithBlockArg,
        (match, _block) => {
            // ignore linebreaks (\\) followed by the word "text". Only process
            // actual text commands.
            if (!match.startsWith("\\text")) {
                return match;
            }
            // Fix up the contents of the block by removing occurrences of
            // \text. Ignore any that are inside $...$ (which goes back into
            // math mode, so \text is allowed).
            return `\\text${_block.replace(/\\\\|\\\$|\$(\\\$|[^$])*\$|(\\text\s*)/g, (match) => (match.startsWith("\\text") ? "" : match))}`;
        },
    );
}
