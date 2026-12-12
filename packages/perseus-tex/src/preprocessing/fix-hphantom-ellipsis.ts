// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {arg} from "./tex-syntax";

export function fixHPhantomEllipsis(tex: string): string {
    return tex.replace(new RegExp(`\\\\hphantom${arg(4)}`, "g"), (token) => {
        return token.replace(/{\.}|\./g, (token) => {
            if (token === ".") {
                return "{.}";
            }
            return token;
        });
    });
}
