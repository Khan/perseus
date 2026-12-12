// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg} from "./tex-syntax";

export function fixEllipsis(tex: string): string {
    return tex.replace(
        new RegExp(`\\\\hphantom${arg(4)}|\\\\bond${arg(0)}|\\.\\.\\.`, "g"),
        (token) => {
            if (token === "...") {
                return "\\unicode{0x2026}";
            }
            return token;
        },
    );
}
