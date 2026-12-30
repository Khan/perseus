# Input number (`input-number`)

The learner types one number into a small text box. This is the older name
for the numeric input widget.

## When to use

- Don't use it in new items. The widget is deprecated and hidden from the
  editor's widget list; use `numeric-input` instead.
- Only keep it when editing an existing item that already contains it.

## Writing the options

- The options type is the same as for `numeric-input`, and the widget is
  rendered and scored by the same code. Follow the `numeric-input` guide for
  every field.
- `answers` needs at least one entry with `status: "correct"` and a non-null
  `value`.
- With `strict: true` on an answer, list the accepted forms in `answerForms`.

## Scoring

Scored exactly like `numeric-input`: all or nothing, 1 point. The first entry
in `answers` that the input matches gives the result, and no match is wrong.

## Avoid

- Don't add this widget to new content. It is deprecated; use `numeric-input`.
