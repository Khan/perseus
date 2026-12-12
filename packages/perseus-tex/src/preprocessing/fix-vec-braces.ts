// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixVecBraces(tex: string): string {
    return tex.replace(/\\vec\\textbf{v}/g, "\\vec{\\textbf{v}}");
}
