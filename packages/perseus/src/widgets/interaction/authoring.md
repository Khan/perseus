# Interaction (`interaction`)

The learner sees a coordinate plane with drawn elements, some of which can be
dragged. Other elements redraw as the movable ones move.

## When to use

- An ungraded exploration: the learner drags a point or line and watches a
  function, line, label or shape that depends on it change.
- For a graded graphing answer, use `interactive-graph`.

## Writing the options

- `elements` are drawn in order. Types: `point`, `line`, `function`,
  `parametric`, `label`, `rectangle`, `movable-point`, `movable-line`.
- Give every element a distinct `key`.
- A `movable-point` with `varSubscript` n defines the variables `x_n` and
  `y_n`. A `movable-line` defines them for its `startSubscript` and
  `endSubscript`. Use a different subscript for each.
- A `function` element's `funcName` names a function that other elements'
  expressions can call. Its `value` is an expression in `x`.
- Position and size fields typed as strings (`coordX`, `startX`, `rangeMin`,
  `width`, a parametric's `x` and `y`, ...) are math expressions, not just
  numbers. They can use those variables and functions, e.g. `"x_1 + 2"`.
  A `parametric` element's `x` and `y` are expressions in `t`.
- `constraint` on a movable element is `"none"`, `"snap"`, `"x"` or `"y"`.
  With `"snap"`, set `snap` to the step. With `"x"` or `"y"`, set
  `constraintFn` to the expression that fixes that coordinate.
- `strokeDasharray` is one of `""`, `"-"`, `"- "`, `"."`, `". "`. A line's
  `arrows` is `""` or `"->"`.
- `graph.box` is the size in pixels. `graph.range`, `graph.tickStep`,
  `graph.gridStep` and `graph.markings` set up the plane.

## Scoring

Not scored.

## Avoid

- New items with this widget where possible: it is hidden from the editor's
  widget list.
- Using it when accessibility matters: it is always reported as not
  accessible.
- Expressions that use a variable or function no element defines.
- `graph.editableSettings`: deprecated and unused.
