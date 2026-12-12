// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function escapeSquareBracketAfterBegin(tex: string): string {
    return tex.replace(/(\\begin{[^}]*}\s*)\[/g, "$1{}[");
}
