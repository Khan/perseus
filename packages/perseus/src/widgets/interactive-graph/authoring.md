# Interactive graph (`interactive-graph`)

The learner sees a coordinate plane with a movable figure (points, a line, a
polygon, a curve, ...) and moves its points to build the answer.

## When to use

- The answer is a figure drawn on a coordinate plane.
- Graph types (`graph.type`): `point`, `segment`, `ray`, `linear`,
  `linear-system`, `vector`, `angle`, `circle`, `polygon`, `quadratic`,
  `absolute-value`, `sinusoid`, `tangent`, `exponential`, `logarithm`, `none`.
- Use type `none` to show a plane with only `lockedFigures` and nothing to
  move. It awards no points.

## Writing the options

- `graph` is what the learner starts with; `correct` is the answer (never sent
  to the learner). They must have the same `type`.
- Put the answer in `correct.coords` (for `circle`: `correct.center` and
  `correct.radius`; for `exponential` and `logarithm`: `coords` plus
  `asymptote`).
- Leave `coords` (and a circle's `center` and `radius`) out of `graph`. To
  choose where the figure starts, set `graph.startCoords`; without it the
  figure starts at a default position. `coords` in `graph` overrides
  `startCoords` and makes an untouched graph gradable.
- Settings that shape the figure must match in `graph` and `correct`:
  `numPoints`, `numSegments`, `numSides`, `snapTo`, `showAngles`, `showSides`,
  `allowReflexAngles`.
- `match` is read from `correct`. Polygon: `"similar"`, `"congruent"`,
  `"approx"`, or leave out for exact. Angle and vector: `"congruent"`, or leave
  out for exact.
- `numPoints: "unlimited"` and `numSides: "unlimited"` start with no points; the
  learner adds them. An unlimited polygon supports only `snapTo: "grid"`, and
  its `correct.coords` must be set.
- Answer coordinates must be reachable: inside `range` and on a multiple of
  `snapStep` (default: half of `gridStep`).
- `labels` holds two axis labels; math is TeX in dollar signs: `["$x$", "$y$"]`.
- `lockedFigures` are decoration the learner cannot move: `point`, `line`
  (`kind` line, ray or segment), `vector`, `ellipse`, `polygon`, `function`,
  `label`. Keep them inside `range`. A label's `text` takes TeX in dollar
  signs.
- There is no `segment`, `ray`, `circle` or `angle` locked figure. Draw a
  segment or ray as a `line` with that `kind`, a circle as an `ellipse` with
  two equal radii, and an angle as two `line` figures that share a point.
- Text that names or measures one locked figure goes in that figure's own
  `labels` array. Use a separate `label` figure only for other text.
- Accessibility: set `fullGraphAriaLabel` to name the graph. Whenever
  `lockedFigures` is not empty, set `fullGraphAriaDescription` to describe what
  they show, and set `ariaLabel` on the figures that have that field.
- `pointLabels` (in `graph`) names each movable point for screen readers. With
  `showPointLabels: true` the names are also drawn; give one entry per point,
  using `""` to skip one.

## Scoring

All or nothing; no partial credit. A graph the learner has not touched counts
as not answered. Each type compares what the figure means, not the exact
points dragged:

- `linear`, `linear-system`: both points lie on the correct line(s); a
  system's two lines can be in either order. `ray`: same endpoint as well.
- `point`, `segment`, exact `polygon`: the same set of coordinates, any order.
- Function types: the same curve, whichever points define it.
- `circle`: same center and radius. Exact `vector`: same tail and tip. Exact
  `angle`: same vertex, with each side along the correct side.

## Avoid

- Different `type` values in `graph` and `correct`: every answer is wrong.
- `showProtractor: true`, or `lockedFigures` without
  `fullGraphAriaDescription`: the widget is reported as not accessible.
- A locked line with two identical points, a locked polygon whose points are
  all the same, or a locked ellipse with a radius of 0 or less.
- An `exponential` start asymptote between or on the two start points.
- `showRuler`, `rulerLabel`, `rulerTicks`: deprecated and ignored.
