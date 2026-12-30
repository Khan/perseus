# Plotter (`plotter`)

The learner builds a chart by dragging bars or points up and down, or by
choosing how many pictures or dots are stacked above each category.

## When to use

- The learner has to draw a bar graph, line graph, histogram, picture graph
  (`"pic"`) or dot plot from data given in the question.
- To show a chart the learner only reads, use an image instead.

## Writing the options

- `starting` and `correct` hold one value per category, in the order of
  `categories`. For `"histogram"` the categories label the bar edges, so use
  one value fewer than `categories` has entries.
- `starting` must differ from `correct`.
- `labels` is `[x-axis label, y-axis label]`, plain text.
- A category is plain text, or TeX when the whole string is wrapped in
  dollar signs: `"$\\frac{1}{2}$"`.
- `scaleY` is the distance between horizontal lines; `maxY` is the top of the
  y-axis. Make `maxY` at least the largest value in `correct`.
- Bars and points snap to steps of `scaleY / snapsPerLine`. Every value in
  `correct` must be on such a step. Keep `snapsPerLine` small.
- For `"pic"` and `"dotplot"` each picture or dot is worth `scaleY`, so values
  must be multiples of `scaleY`.
- For `"pic"`, set `picUrl` to a square image.
- `labelInterval` thins the category labels of a `"dotplot"`: 4 labels every
  fourth tick, plus the last. Leave it at 1 otherwise.
- Leave `picSize`, `picBoxHeight` and `plotDimensions` at their defaults
  (30, 36 and `[275, 200]`).

## Scoring

All or nothing, 1 point. The learner's values must equal `correct`, value by
value. While the chart still equals `starting` it is "not answered yet".

## Avoid

- Don't make `starting` equal to `correct`; the correct chart could never be
  submitted.
- The widget is hidden from the editor's widget list, and it is flagged as not
  accessible; the linter warns about that.
