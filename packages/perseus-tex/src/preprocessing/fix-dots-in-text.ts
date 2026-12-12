// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixDotsInText(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\text\\s*{\\s*([^}]*)}`, "g"),
        (textNode) => {
            return textNode.replace(
                new RegExp(`[$]?\\\\dots`, "g"),
                (token) => {
                    if (token.startsWith("$")) {
                        return token;
                    }
                    return `$${token}$`;
                },
            );
        },
    );
}
