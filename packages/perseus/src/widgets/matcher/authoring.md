# Matcher (`matcher`)

Two columns of cards. The learner drags cards up and down so that each row
holds a matching pair.

## When to use

- Pairing each entry in one list with exactly one entry in another list.
- Check "Avoid" first: the widget is hidden from the editor's widget list.

## Writing the options

- Write the answer row by row: `left[i]` is the match for `right[i]`.
- `left` and `right` must be the same length; the linter reports an error
  otherwise.
- `labels` holds the two column headings, `[left, right]`. They are
  optional: use `["", ""]` to show no heading row. If only one is filled in,
  the other shows as "...".
- Cards and headings accept Markdown and TeX, e.g. `"$x^2$"`.
- With `orderMatters: false`, the left column stays fixed in the authored
  order and only the right column can be moved. Use this for plain pairing.
- With `orderMatters: true`, both columns are shuffled and movable, and only
  the authored row order is correct. Use it when the sequence of pairs
  matters, as in the steps of a proof.
- Set `padding: true` for text cards and `false` for image cards.
- The learner sees the movable columns shuffled; the first authored card
  never starts in the first row.

## Scoring

All or nothing: 1 point when both columns exactly match `left` and `right`,
else 0. There is no "not answered" check: the starting arrangement can be
submitted and is scored like any other.

## Avoid

- Don't add new matchers where another widget fits: it is hidden from the
  editor's widget list and flagged as not accessible. Consider `dropdown`
  widgets in a table or a `categorizer`.
- Don't give `left` and `right` different lengths to add distractors.
- Don't set `orderMatters: true` for plain pairing; a correct pairing in a
  different row order would be marked wrong.
- Don't put more than two entries in `labels`.
