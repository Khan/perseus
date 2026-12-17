# Blank (`blank`)

An empty inline slot in a passage. The learner drags an answer tile from the
parent widget's choice bank into it.

## When to use

- Only inside a `fill-in-the-blank` widget: list it in that widget's
  `widgets` map and place its `[[☃ blank n]]` placeholder in that widget's
  `content`. Rendering a blank anywhere else throws an error.
- Use one blank for each gap the learner has to fill.

## Writing the options

- `correctId` must equal the `id` of one tile in the parent
  `fill-in-the-blank` widget's `tiles`. An empty string means no answer is
  set.
- Leave `displayType` at `"normal"` unless the gap sits in an exponent
  (`"superscript"`) or an index (`"subscript"`), as in a formula.
- The blank is an inline widget (`inline-block` alignment): put its
  placeholder inside a sentence or expression, not on a line of its own.
- Several blanks may share the same `correctId` if the tile's `maxUses` in
  the parent allows it to be placed that many times.

## Scoring

Not scored. No scorer is registered for `blank`, so `correctId` is stored but
the learner's placement is not checked.

## Avoid

- Don't put a blank in an item's top-level `question` or in a hint. It is
  hidden from the editor's widget list and can only be inserted from the
  fill-in-the-blank editor.
- Don't point `correctId` at tile text or a tile's `label`. It must be the
  tile's `id`.
- Don't leave `correctId` naming a tile that was removed from the parent's
  `tiles`.
