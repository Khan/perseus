// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixAlignedPhantom(tex: string): string {
    return tex.replace(/&\s*\\phantom\s*(=|\{\s*=\s*})/g, "&\\phantom{{}={}}");
}
