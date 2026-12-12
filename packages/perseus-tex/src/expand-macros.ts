import type {MacroDefinition} from "./macros";

// Expanding a macro can produce another macro (for example, a color macro
// around a `\blue`). This stops a macro that expands to itself from looping
// forever.
const MAX_EXPANSIONS = 1000;

type Token = {text: string; end: number};

function isLetter(char: string): boolean {
    return /[a-zA-Z]/.test(char);
}

/**
 * Reads the control sequence at `start`, which is a backslash: either a
 * backslash and letters (`\frac`), or a backslash and one other character
 * (`\^`, `\{`).
 */
function readControlSequence(tex: string, start: number): Token {
    let end = start + 1;
    if (end < tex.length && isLetter(tex[end])) {
        while (end < tex.length && isLetter(tex[end])) {
            end++;
        }
    } else {
        end = Math.min(end + 1, tex.length);
    }
    return {text: tex.slice(start, end), end};
}

/**
 * Reads one macro argument starting at `start`, after any spaces: a braced
 * group (returned without its braces), a control sequence, or a character.
 * Returns null when the input ends first or a group isn't closed.
 */
function readArgument(tex: string, start: number): Token | null {
    let i = start;
    while (i < tex.length && /\s/.test(tex[i])) {
        i++;
    }
    if (i >= tex.length) {
        return null;
    }
    if (tex[i] === "{") {
        let depth = 0;
        for (let j = i; j < tex.length; j++) {
            if (tex[j] === "\\") {
                j++;
            } else if (tex[j] === "{") {
                depth++;
            } else if (tex[j] === "}") {
                depth--;
                if (depth === 0) {
                    return {text: tex.slice(i + 1, j), end: j + 1};
                }
            }
        }
        return null;
    }
    if (tex[i] === "\\") {
        return readControlSequence(tex, i);
    }
    return {text: tex[i], end: i + 1};
}

/**
 * Expands the given macros in TeX, as TeX would: each macro and its
 * arguments are replaced by its template, with #1, #2… replaced by the
 * arguments. The result is scanned again, so macros can use other macros.
 *
 * A macro whose arguments are missing is left as it is.
 */
export function expandMacros(
    tex: string,
    macros: Record<string, MacroDefinition>,
): string {
    let result = tex;
    let expansions = 0;
    let i = 0;
    while (i < result.length) {
        if (result[i] !== "\\") {
            i++;
            continue;
        }
        const command = readControlSequence(result, i);
        const name = command.text.slice(1);
        const macro = Object.prototype.hasOwnProperty.call(macros, name)
            ? macros[name]
            : undefined;
        if (!macro || expansions >= MAX_EXPANSIONS) {
            i = command.end;
            continue;
        }

        const args: string[] = [];
        let end = command.end;
        for (let n = 0; n < macro.args; n++) {
            const arg = readArgument(result, end);
            if (!arg) {
                break;
            }
            args.push(arg.text);
            end = arg.end;
        }
        if (args.length < macro.args) {
            i = command.end;
            continue;
        }

        let replacement = macro.template.replace(
            /#(\d)/g,
            (match, digit) => args[Number(digit) - 1] ?? match,
        );
        // A macro without arguments that ends in letters, followed by a
        // letter, would run into it (`\R x` becoming `\mathbb{R}x` is fine,
        // but `\bm x` becoming `\boldsymbolx` isn't), so keep a space.
        if (
            macro.args === 0 &&
            /\\[a-zA-Z]+$/.test(replacement) &&
            end < result.length &&
            isLetter(result[end])
        ) {
            replacement += " ";
        }
        result = result.slice(0, i) + replacement + result.slice(end);
        expansions++;
        // Scan the replacement again, for macros inside it.
    }
    return result;
}
