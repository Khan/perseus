# Measurer (`measurer`)

The learner sees an image with a draggable ruler, protractor, or both on top
of it, and uses them to measure lengths or angles in the image.

## When to use

- The learner must measure something in a picture and then give the result in
  another widget, such as a `numeric-input`. This widget only supplies the
  tools.

## Writing the options

- `box` is the `[width, height]` of the widget in pixels. Make it large enough
  for the image and for moving the tools around it.
- `image.url` is the picture to measure. `image.top` and `image.left` shift it
  in pixels from the top-left corner of `box`; both default to 0.
- Turn on at least one of `showRuler` and `showProtractor`.
- The ruler fields apply only when `showRuler` is true:
  - `rulerLabel` is the unit printed on the ruler: `""`, `"mm"`, `"cm"`,
    `"m"`, `"km"`, `"in"`, `"ft"`, `"yd"` or `"mi"`.
  - `rulerPixels` is how many pixels one unit spans. It must agree with the
    image's scale, or the learner's measurement will be wrong.
  - `rulerLength` is how many units long the ruler is. Make it at least as
    long as the longest thing to measure.
  - `rulerTicks` is the number of tick marks per unit: 1, 2, 4, 8, 10 or 16.

## Scoring

Not scored.

## Avoid

- New items with this widget where possible: it is hidden from the editor's
  widget list.
- Using it when accessibility matters: it is always reported as not
  accessible, and its image has no alt text field.
- Relying on it to check an answer. Pair it with a scored widget.
