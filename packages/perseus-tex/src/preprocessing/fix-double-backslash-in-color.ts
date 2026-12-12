// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {color} from "./tex-syntax";

const colorWithDoubleBackslashAtStart = new RegExp(
    `(\\\\${color}\\{)\\\\\\\\`,
    "g",
);
export function fixDoubleBackslashInColor(tex: string): string {
    return tex.replace(colorWithDoubleBackslashAtStart, "$1");
}
