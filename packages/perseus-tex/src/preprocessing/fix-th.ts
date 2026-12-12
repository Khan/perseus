// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixTh(tex: string): string {
    return tex.replace(new RegExp("\\\\th(\\s+|$)", "g"), "\\text{th}$1");
}
