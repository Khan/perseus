# Label image (`label-image`)

The learner sees an image with markers on it, opens each marker, and picks the
label (or labels) for that spot from a shared list of choices.

## When to use

- The learner identifies parts of a diagram, map, graph or photo.
- Every marker draws from the same list of `choices`. If each spot needs its
  own list, use separate widgets.

## Writing the options

- Give at least two `choices` and at least one marker.
- Each string in a marker's `answers` must be copied exactly from `choices`;
  answers are compared as strings.
- Every marker needs at least one entry in `answers`.
- `choices` are Markdown: write math as TeX in dollar signs.
- A marker's `x` and `y` are percentages (0 to 100) of the image's width and
  height, measured from the top-left corner. They are not pixels.
- Set `imageWidth` and `imageHeight` to the image's real pixel size.
- `imageAlt` is required. Describe the image without giving the answers.
- A marker's `label` is its name for screen readers and is not shown on
  screen. Give every marker one, and don't put the answer in it.
- Set `multipleAnswers: true` when any marker has more than one entry in
  `answers`; otherwise the learner can pick only one choice per marker.
- By default the instructions above the image list all the choices. Set
  `hideChoicesFromInstructions: true` to leave them out.
- `preferredPopoverDirection` is optional; leave it out or use `"NONE"` unless
  the choice list would cover something the learner needs to see.
- `answers` are removed from each marker before the item reaches the learner.

## Scoring

All or nothing: every marker must have exactly its `answers` selected, no
more and no fewer. No partial credit. Not answered until every marker has at
least one choice selected.

## Avoid

- A marker with empty `answers`: the learner must select something for every
  marker, so that marker is always wrong.
- An empty `imageAlt` or an empty marker `label`: the widget is reported as not
  accessible.
- Two choices with the same text.
