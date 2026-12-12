# @khanacademy/perseus-tex

Turns the TeX in Khan Academy content into TeX that parsers other than
MathJax accept, such as `@math-blocks/tex`, for the React Native renderer
(see `native/`).

- `fixNonstandardSyntax` is the first stage of `@khanacademy/mathjax-renderer`'s
  preprocessing, copied from its 3.2.0 release: about 40 fixes for missing
  braces (`\dfrac12`), colors, bold, `\text` problems and translation
  one-offs. The second stage, which works around MathJax's own gaps, is left
  out.
- `getMacros` and `expandMacros` expand KA's macros (`\blue`, `\sen`, `\R`,
  `\1`…), which mathjax-renderer defines in MathJax's configuration. Color
  macros expand to `\textcolor` with a hex color, which a renderer can
  replace, e.g. for dark mode.
- `preprocessTex` runs both, and caches the result.

The code is copied rather than imported because mathjax-renderer's entry
point loads MathJax.
