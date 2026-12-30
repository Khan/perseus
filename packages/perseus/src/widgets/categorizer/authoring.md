# Categorizer (`categorizer`)

A table with one row per item and one column per category. The learner
selects one category for each item.

## When to use

- Sorting several items into the same small set of categories, where each
  item belongs to exactly one category.
- Prefer it over a stack of separate `radio` widgets that all share the same
  choices.

## Writing the options

- `values` must have one entry per entry in `items`, in the same order.
  `values[i]` is the zero-based index into `categories` of the correct
  category for `items[i]`.
- Entries in `items` and `categories` are rendered as Markdown, so TeX and
  images work. Keep category names short: they are column headings.
- An item can have only one category. If an item fits two categories, change
  the categories or the item.
- `randomizeItems: true` shuffles the order of the rows. `values` still
  refers to the authored order of `items`. Categories are never shuffled.
- A category may be left unused by every item, as a distractor.

## Scoring

All or nothing: 1 point when every item is in its correct category, else 0.
The widget counts as not answered until every item has a category selected.

## Avoid

- Don't let `values` be shorter or longer than `items`, or contain an index
  that isn't in `categories`.
- Don't use one-based indexes in `values`: the first category is `0`.
- Don't reorder `items` or `categories` without updating `values` to match.
- Don't use it for free ordering or pairing; use `sorter` or `dropdown`.
- The widget is flagged as not accessible, so an item that uses it is
  reported as not accessible.
