# Table (`table`)

The learner sees a table with column headers and an empty text box in every
cell, and types a number into each one.

## When to use

- Rarely. The widget is deprecated and hidden from the editor's widget list.
- Only for a table where every cell is a numeric answer and the order of the
  rows doesn't matter.
- For a table that is partly filled in, write a Markdown table and put a
  `numeric-input` widget in each cell the learner must fill.

## Writing the options

- `rows` and `columns` set the grid the learner sees. Keep them equal to the
  size of `answers`, and give `headers` one entry per column.
- `headers` are Markdown, so TeX works: `"$x$"`.
- Each cell of `answers` is a number written as a string, e.g. `"2.5"`. It is
  read as a decimal number, so write `"0.5"`, not `"1/2"`.
- Fill in every cell of `answers`. A row of only empty strings is ignored when
  scoring.

## Scoring

All or nothing, 1 point. Rows are matched in any order: each row of `answers`
must equal a different row of the learner's table, cell by cell, compared as
numbers. Completely empty rows are dropped on both sides first, and the
number of rows left must be equal. A learner's row with some cells filled and
some empty, or a table with nothing filled in, is "not answered yet".

## Avoid

- Don't use it for new items when a Markdown table with `numeric-input`
  widgets can ask the same question.
- Don't use it when the row order matters; a correct set of rows in any order
  is accepted.
- Don't put text answers in `answers`; cells are compared as numbers.
