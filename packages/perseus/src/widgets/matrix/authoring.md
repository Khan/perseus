# Matrix (`matrix`)

The learner sees a grid of empty cells inside matrix brackets and types a
number into each cell of the matrix they want to enter. The brackets grow to
fit the cells in use.

## When to use

- The answer is a whole matrix of numbers, possibly smaller than the grid
  shown, so the learner also has to decide its size.
- For a single number, use `numeric-input`.

## Writing the options

- `matrixBoardSize` is `[rows, columns]` of the grid offered to the learner.
  The editor limits each to between 1 and 6.
- `answers` is the correct matrix, row by row. It may be smaller than
  `matrixBoardSize`, but must not be larger.
- Make `answers` rectangular: every row the same length, no gaps.
- `prefix` and `suffix` are Markdown (TeX allowed) shown before and after the
  matrix, e.g. `"$A=$"`. Leave them as `""` when not needed.

## Scoring

All or nothing, 1 point. The size of the learner's matrix is taken from the
last row and column that contain a value. It must equal the size of `answers`,
and every cell must equal the matching answer numerically. A wrong size is
marked wrong. An empty cell inside the learner's matrix is "not answered yet",
with a message to fill in all cells.

## Avoid

- The widget is hidden from the editor's widget list, and it is flagged as not
  accessible; the linter warns about that. Prefer another widget when the
  question allows it.
- Don't make `answers` larger than `matrixBoardSize`; the learner could not
  enter it.
