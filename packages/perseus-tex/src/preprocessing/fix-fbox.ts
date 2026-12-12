// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT).
import {block, color} from "./tex-syntax";

const fboxCommands = RegExp(`(\\\\fbox\\s*)(${block(3)})`, "g");
export function fixFbox(tex: string): string {
    return tex.replace(fboxCommands, (_, command, arg) => {
        if (usesMathModeSyntax(arg) && !wrapsArgumentInDollarSigns(arg)) {
            return `${command.replace("fbox", "boxed")}${arg}`;
        }
        return `${command}${arg}`;
    });
}
function usesMathModeSyntax(tex) {
    return (
        /[_^]|\\dfrac|\\text/.test(tex) || new RegExp("\\\\" + color).test(tex)
    );
}
function wrapsArgumentInDollarSigns(block) {
    return block.startsWith("{$") && block.endsWith("$}");
}
