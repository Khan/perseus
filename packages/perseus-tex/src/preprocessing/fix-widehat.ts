// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg, color} from "./tex-syntax";

export function fixWidehat(tex: string): string {
    return (
        tex
            // NOTE(NW): This is replacing literally one expression that's a
            // little different from the others. Rather than fuss with the regex
            // it seemed pragmatic to just replace it exactly
            .replace(
                "\\widehat\\blueE A =\\widehat\\blueE A%\\cong",
                "\\widehat{\\blueE A} =\\widehat{\\blueE A%\\cong}",
            )
            .replace(
                new RegExp(`\\\\widehat\\s*(\\\\(${color})\\s*${arg(3)})`, "g"),
                "\\widehat{$1}",
            )
    );
}
