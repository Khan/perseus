# Sorter (`sorter`)

A row or column of empty slots with a bank of cards. The learner places
every card into a slot to put the cards in order.

## When to use

- Ordering a short list where every card is used exactly once: smallest to
  largest, earliest to latest, steps of a process.
- For a bank with distractors or repeated cards, see `orderer`.

## Writing the options

- List the cards in `correct` in the correct order. The learner gets them
  shuffled; the first card never starts first.
- Use 2 to 5 cards. Fewer than 2 is a linter error. More than 5 always
  displays vertically and draws a linter warning. More than 10 does not
  render at all.
- Cards accept Markdown and TeX, e.g. `"$15$ grams"`. A card may not be
  blank, and a card with an image must contain only that image.
- `layout`: `"horizontal"` for short text and small images, `"vertical"` for
  longer text. Horizontal cards switch to vertical in a narrow container.
- Add a `legend` so the learner knows which end is which. Without one the
  linter warns that the exercise is marked inaccessible.
- In `legend`, `startLabel` and `endLabel` take plain text or TeX, not
  Markdown; keep each to 30 characters or fewer and don't leave them blank.
  `ariaLabel` is required: describe the order in words and include the
  wording of both labels, with any math written out.
- `legend.position` only applies when the sorter displays horizontally.
- Leave `variant` at `"scale"`. For a scale, use `"arrow"` for `startCap`
  and `endCap`.

## Scoring

All or nothing: 1 point when the cards are in exactly the order of
`correct`, else 0. The widget counts as not answered until every slot holds
a card. A sorter with more than 10 cards is not shown and awards the point.

## Avoid

- Don't exceed 10 cards: the learner gets credit without answering.
- Don't set `variant` to `"timeline"`: the editor hides that choice and it
  currently looks the same as `"scale"`.
- Don't mix an image with text or math on one card.
- Don't use cards whose order is ambiguous or equal; only one order scores.
