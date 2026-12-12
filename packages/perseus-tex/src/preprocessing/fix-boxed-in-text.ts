// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
export function fixBoxedInText(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\text\\s*{\\s*([^}]*)}`, "g"),
        (token) => {
            return token.replace(
                new RegExp(`[$]?(\\\\boxed{[^}]*})`, "g"),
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
