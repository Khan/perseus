// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixCommaInDimension(tex: string): string {
    return tex.replace(/(\\\\\[[^\]{]*){,}/g, "$1,");
}
