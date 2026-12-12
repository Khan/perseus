// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixTextInColorbox(tex: string): string {
    return tex.replace(/(\\colorbox\{[^}]*}\{)\\text /g, "$1");
}
