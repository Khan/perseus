// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {color} from "./tex-syntax";

const unaryCommand = `(?:${color}|rlap)`;
export function fixCommandsWithMissingArg(tex: string): string {
    return (
        tex
            // Color commands that are all by themselves in braces: {\pink}
            .replace(new RegExp(`{\\s*(\\\\${unaryCommand}\\s*)+}`, "g"), "{}")
            // Color commands that are at the end of a string: funky \orange
            .replace(new RegExp(`\\s*(\\\\${unaryCommand}\\s*)+$`, "g"), "")
            // Color commands that at the end of a block: \text{electric \purple}
            .replace(new RegExp(`\\s*\\\\${unaryCommand}\\s*}`, "g"), "}")
    );
}
