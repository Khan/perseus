# Graded group (`graded-group`)

A boxed practice question inside an article. The learner answers the widgets
in it and presses its own "Check" button for immediate feedback.

## When to use

- A single check-your-understanding question in an article. The widget's
  display name is "Graded group (articles only)".
- Use `graded-group-set` instead for several such questions in one box.

## Writing the options

- `content` is Perseus Markdown (TeX in `$...$`). Every widget ID it
  references, e.g. `[[☃ radio 1]]`, must be a key of this group's own
  `widgets` map, not the outer `widgets` map.
- Give `content` a prompt and at least one answerable widget; the editor
  warns when either is missing.
- `title` is plain text, shown above the content. `""` hides it.
- `hint` is optional nested content with its own `content`, `widgets` and
  `images`. It shows behind an "Explain" toggle, and only when its `content`
  is not empty. Use `null` for no hint.
- `images` is usually `{}`.
- Leave out `answerArea` unless the question needs an extra such as a
  calculator.

## Scoring

Scored on the spot when the learner presses "Check", using the nested
widgets referenced in `content`. Correct only when every scored widget is
fully correct; there is no partial credit. If a widget is unanswered the
learner gets a message instead of a result. After a correct answer the
widgets lock and their solutions and rationales show. The group adds nothing
to the score of the content that contains it.

## Avoid

- Don't put an `explanation` widget inside the group; the linter warns. Use
  `hint` instead.
- Don't reference outer widgets from the nested `content`, or nested widgets
  from the outer content.
- Don't rely on it to grade an exercise item: the outer score ignores it.
