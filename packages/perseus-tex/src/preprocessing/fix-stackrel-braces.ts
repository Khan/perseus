// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block, color} from "./tex-syntax";

const stackrelWithUnbracedFirstArg = new RegExp(
    `(\\\\stackrel)(\\?|\\s*\\\\${color}${block(1)})`,
    "g",
);
const stackrelWithUnbracedSecondArg = new RegExp(
    `(\\\\stackrel${block(2)})\\s*(\\\\(blueE|purpleD|ce|text)\\s*(${block(1)}| \\w))`,
    "g",
);
const stackrelWithHydrogenAsSecondArg = new RegExp(
    `(\\\\stackrel${block(2)})(H)`,
    "g",
);
export function fixStackrelBraces(tex: string): string {
    return (
        tex
            // First, put braces around the first argument of stackrel if they're
            // missing.
            .replace(stackrelWithUnbracedFirstArg, "$1{$2}")
            // Next, put braces around the second argument if they're missing.
            .replace(stackrelWithUnbracedSecondArg, "$1{$2}")
            // Fix a rare case where stackrel is used in a chemistry expression
            .replace(
                stackrelWithHydrogenAsSecondArg,
                "$1{\\vphantom H}\\!\\!\\!\\!\\!$2",
            )
            // Fix a rare case where stackrel is used to put a checkmark over an
            // equals sign
            .replace(/\\stackrel\\checkmark=/g, "\\stackrel{\\checkmark}{=}")
    );
}
