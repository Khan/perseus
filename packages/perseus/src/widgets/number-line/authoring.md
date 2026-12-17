# Number line (`number-line`)

The learner drags a point along a number line with tick marks. For an
inequality they also choose the direction of the ray and whether the point is
open or closed.

## When to use

- Placing a number (integer, fraction or decimal) on a number line.
- Graphing a one-variable inequality such as x ≤ 3.

## Writing the options

- `range[0]` must be less than `range[1]`.
- Set exactly one of `numDivisions` and `tickStep`; set the other to `null`.
- The point snaps to steps of the tick distance divided by `snapDivisions`,
  counted from `range[0]`. `correctX` must land on one of those positions
  inside `range`, or the question can't be answered.
- `initialX` is where the point starts; `null` means `range[0]`. Start the
  point away from `correctX`.
- Keep `isInequality` equal to `correctRel !== "eq"`. The inequality controls
  only show when `isInequality` is true.
- `labelRange` moves the two end labels; `[null, null]` uses `range`. Put
  labels on tick marks. `labelTicks: true` labels every tick.
- `labelStyle` sets how all labels are written: `"decimal"`, `"improper"`,
  `"mixed"` or `"non-reduced"`.
- `isTickCtrl: true` lets the learner pick the number of divisions, limited
  by `divisionRange` (min less than max); `numDivisions` is then the start
  value.

## Scoring

All or nothing, 1 point. Correct when the point is at `correctX` and the
learner's relation equals `correctRel`. A point still at its start position
with the start relation is "not answered yet", unless that is already the
correct answer. With `isTickCtrl`, a division count outside `divisionRange` is
also "not answered yet". The chosen number of divisions is not scored.

## Avoid

- Don't set `correctRel` to an inequality while `isInequality` is false; the
  learner can't change the relation, so no answer is correct.
- Don't let `correctX` equal the start position; the untouched widget would
  score as correct.
- The widget is flagged as not accessible, and the linter warns about that.
