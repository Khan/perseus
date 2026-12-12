// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixEmptySqrt(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\sqrt\\s*{\\s*}`, "g"),
        "\\sqrt{\\vphantom1}",
    );
}
