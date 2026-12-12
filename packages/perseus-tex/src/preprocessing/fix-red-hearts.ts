// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixRedHearts(tex: string): string {
    return tex.replace(new RegExp(`\\\\red\\s*♥`, "g"), "\\red{♥}");
}
