// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block} from "./tex-syntax";

export function fixXrightarrow(tex: string): string {
    const xrightarrowWithUnbracedTextArg = new RegExp(
        `(\\\\xrightarrow\\s*(?:\\[[^\\]]*]\\s*)?)(\\\\text${block(0)})`,
        "g",
    );
    return tex.replace(xrightarrowWithUnbracedTextArg, "$1{$2}");
}
