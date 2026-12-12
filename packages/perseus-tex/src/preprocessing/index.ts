// Ported from @khanacademy/mathjax-renderer 3.2.0 (MIT): the
// `fixNonstandardSyntax` stage of its `MathJaxPreprocessor`, which turns the
// nonstandard TeX found in KA content into TeX that other parsers accept.
// Its second stage, `workAroundMathJaxDeficiencies`, is MathJax-specific and
// isn't ported.
import {escapeSquareBracketAfterBegin} from "./escape-square-bracket-after-begin";
import {escapeTextSymbols} from "./escape-text-symbols";
import {fixAlignedPhantom} from "./fix-aligned-phantom";
import {fixBigBrackets} from "./fix-big-brackets";
import {fixBold} from "./fix-bold";
import {fixBoxedInText} from "./fix-boxed-in-text";
import {fixColors} from "./fix-colors";
import {fixCommaInDimension} from "./fix-comma-in-dimension";
import {fixCommandsWithMissingArg} from "./fix-commands-with-missing-arg";
import {fixDfracBraces} from "./fix-dfrac-braces";
import {fixDotsInText} from "./fix-dots-in-text";
import {fixDoubleBackslashInColor} from "./fix-double-backslash-in-color";
import {fixEllipsis} from "./fix-ellipsis";
import {fixEmptySqrt} from "./fix-empty-sqrt";
import {fixFbox} from "./fix-fbox";
import {fixHatBraces} from "./fix-hat-braces";
import {fixHPhantomEllipsis} from "./fix-hphantom-ellipsis";
import {fixNestedCancelCommands} from "./fix-nested-cancel-commands";
import {fixOneoffs} from "./fix-oneoffs";
import {fixOverbraces} from "./fix-overbrace";
import {fixOverline} from "./fix-overline";
import {fixOversetBraces} from "./fix-overset-braces";
import {fixRedHearts} from "./fix-red-hearts";
import {fixSpaceBlocks} from "./fix-space-blocks";
import {fixSqrtBraces} from "./fix-sqrt-braces";
import {fixStackrelBraces} from "./fix-stackrel-braces";
import {fixSubstackColors} from "./fix-substack-colors";
import {fixText} from "./fix-text";
import {fixTextCaret} from "./fix-text-caret";
import {fixTextInColorbox} from "./fix-text-in-colorbox";
import {fixTextInText} from "./fix-text-in-text";
import {fixTextIt} from "./fix-text-it";
import {fixTextUnderscores} from "./fix-text-underscores";
import {fixTh} from "./fix-th";
import {fixUnderline} from "./fix-underline";
import {fixUnderset} from "./fix-underset";
import {fixUnicodeOutsideText} from "./fix-unicode-outside-text";
import {fixVecBraces} from "./fix-vec-braces";
import {fixWidehat} from "./fix-widehat";
import {fixXrightarrow} from "./fix-xrightarrow";

/**
 * The fixes, in the order mathjax-renderer runs them. Order matters: some
 * fixes rely on the braces that earlier ones add.
 */
const fixes: ReadonlyArray<(tex: string) => string> = [
    escapeTextSymbols,
    fixNestedCancelCommands,
    fixStackrelBraces,
    fixOversetBraces,
    fixOverbraces,
    fixDfracBraces,
    fixHatBraces,
    fixSqrtBraces,
    fixBold,
    fixTextInText,
    fixFbox,
    fixText,
    fixUnicodeOutsideText,
    fixColors,
    fixCommandsWithMissingArg,
    fixWidehat,
    fixVecBraces,
    fixOverline,
    fixUnderline,
    fixTextUnderscores,
    fixSpaceBlocks,
    fixXrightarrow,
    fixEllipsis,
    fixHPhantomEllipsis,
    fixTextCaret,
    fixCommaInDimension,
    fixUnderset,
    fixEmptySqrt,
    escapeSquareBracketAfterBegin,
    fixRedHearts,
    fixOneoffs,
    fixTextIt,
    fixBigBrackets,
    fixTh,
    fixBoxedInText,
    fixDotsInText,
    fixDoubleBackslashInColor,
    fixTextInColorbox,
    fixSubstackColors,
    fixAlignedPhantom,
];

/**
 * Fixes nonstandard syntax in KA's TeX, such as missing braces
 * (`\\dfrac12`), colors and bold, and one-off typos from translations.
 */
export function fixNonstandardSyntax(tex: string): string {
    return fixes.reduce((result, fix) => fix(result), tex);
}
