# Fill in the Blank (`fill-in-the-blank`)

A passage with inline blanks above a choice bank of answer tiles. The learner
drags tiles (or moves them with each tile's menu) into the blanks.

## When to use

- Completing a sentence, equation or pattern from a fixed set of choices.
- When several gaps draw from one shared bank. For a single gap with its own
  choices, a `dropdown` is simpler and is scored.

## Writing the options

- `content` is Markdown holding the passage and one `[[☃ blank n]]`
  placeholder per gap. Every placeholder needs a matching `blank` entry in
  `widgets`; only blanks whose placeholder is in `content` are shown.
- Blanks are announced as "Blank 1", "Blank 2", ... in the order they appear
  in `content`.
- Each tile in `tiles` needs an `id` that is unique within this widget. A
  blank's `correctId` refers to a tile by that `id`.
- Tile `content` is Markdown/TeX. Tile `label` is the plain-text version read
  by screen readers; always fill it in, and write math in words. A tile with
  empty `content` renders as an empty tile announced by its `label`.
- `maxUses` is a whole number of at least 1, or `"unlimited"`. With `1` the
  tile leaves the bank once placed. If one tile is the answer to several
  blanks, set `maxUses` to at least that many.
- Add distractor tiles that no blank's `correctId` names.
- Tiles are shown in the order of `tiles`. `randomize` is not read by the
  renderer, so order the tiles so they don't give the answer away.
- The widget is block-level: put its placeholder on its own line.

## Scoring

Not scored. No scorer is registered for `fill-in-the-blank` or `blank`, so
the item must not rely on this widget for its score.

## Avoid

- Don't use it in an item that needs a score from it. The widget is still in
  development: it is not scored and is hidden from the editor's widget list
  by default. Prefer `dropdown` or `radio` where they fit.
- Don't leave a blank without a `correctId`, or with one naming no tile.
- Don't reuse a tile `id`, and don't use `0` or a fraction for `maxUses`.
- Don't nest widgets other than `blank` to make gaps.
