# Image (`image`)

The learner sees an image, optionally with a title above it and a caption
below. If there is a long description, a button under the image opens it.

## When to use

- Any image in the content. Prefer this widget to a Markdown image
  (`![alt](url)`) in top-level content, which the linter warns about.
- The image is only shown. For an image the learner answers on, use
  `label-image`.

## Writing the options

- `backgroundImage.url` is required; without it nothing is rendered.
- Set `backgroundImage.width` and `backgroundImage.height` to the image's real
  pixel size. Both must be non-zero.
- `scale` multiplies the displayed size; use `1` unless the image must be
  resized. A value of 0 or less is treated as 1.
- `alt` is plain text. The linter expects 8 to 125 characters. When more is
  needed, keep `alt` short and put the detail in `longDescription`.
- `title`, `caption` and `longDescription` take Markdown and TeX. Use `""` for
  the ones you don't need.
- Set `decorative: true` only for an image that adds no information. It is
  then rendered with empty alt text and no title, caption or long description,
  so set those four fields to `""`.
- Don't make `caption` identical to `alt`: the alt text is then dropped.
- Keep `labels` as `[]` and `range` and `box` at their defaults
  (`[[0, 10], [0, 10]]` and `[400, 400]`).
- The widget's `alignment` (set beside `options`, not in it) can be `block`,
  `wrap-left`, `wrap-right` or `full-width`.

## Scoring

Not scored.

## Avoid

- An image with empty `alt` that is not marked `decorative`: the widget is
  reported as not accessible.
- `labels`, `range` and `box`: deprecated. Don't add labels on top of the
  image through `labels`.
- Zero or missing `backgroundImage.width` or `backgroundImage.height`.
