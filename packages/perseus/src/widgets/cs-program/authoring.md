# CS program (`cs-program`)

An embedded Khan Academy computer-programming program, shown in a frame. The
learner runs or plays with the program and, if the editor is shown, changes
its code.

## When to use

- To show an existing program by its ID, as a demo or as a task the program
  itself checks.
- The widget is marked hidden in the editor's widget list, so check that the
  place the content is published supports it.

## Writing the options

- `programID` is the program's ID only, not a URL. If it is empty the widget
  renders nothing.
- `height` is the program's height in pixels. The frame is always full
  width. With `showButtons` on, the frame is 67 pixels taller to fit the
  toolbar.
- `showEditor` shows the code editor beside the output. When it is on, give
  the widget the `full-width` alignment (the widget supports `block` and
  `full-width`).
- `showButtons` shows the program's execute buttons.
- `settings` is a list of name/value pairs the program reads with
  `Program.settings()`. Pairs with an empty `name` or `value` are dropped;
  use `[]` when there are none.
- Leave `programType` out or `null`; it is deprecated.

## Scoring

The embedded program decides. It posts a message to the parent window: a
JSON string with a boolean `testsPassed` and an optional `message`. `true`
scores full credit, `false` scores zero, and the `message` is shown to the
learner. There is no partial credit. Until the program posts such a message
the widget counts as not answered.

## Avoid

- Don't embed a program that never reports `testsPassed` and leave the
  widget graded: the item can then never be answered. Mark the widget as not
  graded (the widget-level flag, outside the options).
- Don't put a URL in `programID`.
- Don't set `programType`.
