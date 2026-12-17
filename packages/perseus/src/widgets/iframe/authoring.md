# Iframe (`iframe`)

An embedded web page or program in a frame. The learner interacts with the
embedded page, which can report back whether its task was completed.

## When to use

- Only when editing existing content that already uses it. The widget is
  deprecated and hidden from the editor.
- For new content the editor says to use `video` or `cs-program` instead.

## Writing the options

- `url` is either a full URL starting with `http`, used as the frame source,
  or a program ID. Any value that does not start with `http` is treated as a
  program ID.
- `width` and `height` may be numbers or strings. A bare number means
  pixels; a string may end in `px` or `%`.
- `settings` is a list of name/value pairs passed to the embedded page in a
  `settings` query parameter; a program reads them with
  `Program.settings()`. Pairs with an empty `name` or `value` are dropped.
- `allowFullScreen` lets the embedded page go full screen.
- Leave `allowTopNavigation` out; it is deprecated and unused.

## Scoring

The embedded page decides. It must post a message to the parent window: a
JSON string with a boolean `testsPassed` and an optional `message`. `true`
scores full credit, `false` scores zero, and the `message` is shown to the
learner. There is no partial credit. Until the page posts such a message the
widget counts as not answered.

## Avoid

- Don't use it in new content; it is deprecated.
- Don't embed a page that never posts `testsPassed` and leave the widget
  graded: the item can then never be answered. Mark the widget as not graded
  (the widget-level flag, outside the options).
- Don't set `allowTopNavigation`.
