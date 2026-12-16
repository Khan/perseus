# Grapher (`grapher`)

The learner sees a coordinate plane, picks a function type when more than one
is offered, and drags two points (plus an asymptote for some types) to plot
the function.

## When to use

- The learner must choose which kind of function fits and then plot it: list
  several entries in `availableTypes`.
- For a single known function type, prefer `interactive-graph`, which has a
  graph type for each of these functions.

## Writing the options

- `correct.type` must be one of `availableTypes`. `availableTypes` needs at
  least one entry.
- Set `correct.coords` to two points on the correct curve. For `quadratic` and
  `absolute_value` the first point is the vertex. For `sinusoid` and `tangent`
  the two points lie on the same slope of the curve.
- `exponential` and `logarithm` also need `correct.asymptote`: two points on
  the asymptote line (horizontal for `exponential`, vertical for `logarithm`).
- The type name is `absolute_value` here, with an underscore.
- `graph.labels` are TeX without dollar signs, e.g. `["x", "y"]`.
- Keep `graph.rulerLabel` as `""` and `graph.valid` as `true`. Choose
  `graph.range`, `graph.step`, `graph.gridStep` and `graph.snapStep` so the
  answer points fall on snap positions inside the range.
- `correct` is removed before the item reaches the learner.

## Scoring

All or nothing. The plotted function must be the same type as `correct` and
describe the same curve (equal coefficients); the learner's points need not be
the ones in `correct.coords`. A different type is wrong. Not answered until
the learner moves a point.

## Avoid

- New items with this widget when `interactive-graph` can do the job: `grapher`
  is hidden from the editor's widget list.
- `correct.coords: null`: the widget can never be graded.
- More than one entry in `availableTypes`, a `quadratic` type, or a
  `graph.backgroundImage.url`, when accessibility matters: each makes the
  widget report as not accessible.
- `graph.editableSettings`: deprecated and unused.
