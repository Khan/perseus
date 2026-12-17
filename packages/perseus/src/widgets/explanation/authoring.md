# Explanation (`explanation`)

The learner sees a small text button. Clicking it expands extra content below
the button; clicking again collapses it.

## When to use

- Optional supporting content that most learners can skip: background, a
  reminder of a method, a worked detail.
- For a one-line meaning of a single term, use `definition`.

## Writing the options

- `showPrompt` is the button text while collapsed and `hidePrompt` is the
  text while expanded. Both are plain text. Keep them short and make
  `showPrompt` say what the learner will get, e.g. "What is a factor?".
- `explanation` is Markdown and can contain TeX, images and widgets.
- The explanation has its own `widgets` map. A widget reference in
  `explanation`, such as `[[☃ image 1]]`, must have its entry in this
  widget's `widgets`, not in the item's top-level `widgets`. Widget ids here
  are separate from the ids in the rest of the item.
- Set `widgets` to `{}` when `explanation` has no widget references.
- Replace all three text fields: the defaults are placeholder text.
- The widget supports only `inline` alignment.

## Scoring

Not scored. Widgets inside the explanation are not scored either.

## Avoid

- Putting anything the learner needs to answer the question only in the
  explanation: it is collapsed until clicked.
- Answer widgets inside `explanation`: their input does not count toward the
  item's score.
- An explanation widget inside a `graded-group` or `graded-group-set`: the
  linter warns about it. Use the graded group's hint instead.
- A widget reference in `explanation` with no matching entry in `widgets`.
