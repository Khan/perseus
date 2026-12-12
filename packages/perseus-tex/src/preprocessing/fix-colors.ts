// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

export function fixColors(tex: string): string {
    return (
        tex
            // A color then another color cancels out in KaTeX so we're doing that too
            .replace(new RegExp(`\\\\${color}\\s*\\\\${color}`, "g"), "")
            .replace(
                new RegExp(
                    `\\\\(${color})(\\s*\\\\dfrac${arg(4)}${arg(4)})`,
                    "g",
                ),
                "\\$1{$2}",
            )
            .replace(
                new RegExp(`\\\\(${color})(\\s*\\\\text${arg(4)})`, "g"),
                "\\$1{$2}",
            )
            .replace(
                new RegExp(
                    `\\\\(${color})(\\s*\\\\operatorname${arg(4)})`,
                    "g",
                ),
                "\\$1{$2}",
            )
            .replace(
                new RegExp(`\\\\(${color})(\\s*\\\\mathbin${arg(4)})`, "g"),
                "\\$1{$2}",
            )
            // Fixes up color color color by making it behave like color color
            // when then gets fixed by the next regex
            .replace(
                new RegExp(
                    `\\\\(${color})\\\\${color}(\\s*\\\\${color}${arg(4)})`,
                    "g",
                ),
                "\\$1{$2}",
            )
            .replace(
                new RegExp(`\\\\(${color})(\\s*\\\\${color}${arg(4)})`, "g"),
                "\\$1{$2}",
            )
    );
}
