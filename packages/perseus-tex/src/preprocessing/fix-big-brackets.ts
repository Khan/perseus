// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixBigBrackets(tex: string): string {
    return tex
        .replace(new RegExp(`\\\\Big\\s*⟨`, "g"), "\\Big<")
        .replace(new RegExp(`\\\\Big\\s*⟩`, "g"), "\\Big>");
}
