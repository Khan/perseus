// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block, color} from "./tex-syntax";

/*
Replaces substacks that start with a color and then contain text
separated by a linebreak

e.g.
\substack{
    \red {
        \text{Hellllllo} \\
        \text{fancy world}
    }
}

and works by distributing the color into the text
e.g.
\substack{
        \text{\red{Hellllllo}} \\
        \text{\red{fancy world}}
}

If we don't do this then the line break is completely ignored
and the color doens't show up properly

*/
export function fixSubstackColors(tex: string): string {
    // Pre-flight to make sure there's work to do in this expression
    if (!tex.match(new RegExp(`\\\\substack{\\s*\\\\${color}{\\s*\\\\text`))) {
        return tex;
    }
    return tex.replace(
        new RegExp(`\\\\substack(${block(3)})`, "g"),
        (wholeString, innerBlock) => {
            const factoredColor = innerBlock
                .slice(1, -1)
                .replace(
                    new RegExp(`\\\\(${color})(${block(3)})`, "g"),
                    (whole, matchedColor, inner) => {
                        if (!inner.slice(1, -1).trim().startsWith("\\text")) {
                            return whole;
                        }
                        return inner
                            .slice(1, -1)
                            .replace(
                                new RegExp(`\\\\text(${block(3)})`, "g"),
                                `\\text{\\${matchedColor}$1}`,
                            );
                    },
                );
            return `\\substack{${factoredColor}}`;
        },
    );
}
