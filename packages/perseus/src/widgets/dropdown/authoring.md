# Dropdown (`dropdown`)

A select menu placed inline in the text. The learner opens it and picks one
choice.

## When to use

- A short choice that belongs inside a sentence or expression, such as
  picking `<`, `>`, `≤` or `≥` between two values.
- Several small choices in one paragraph, each with its own dropdown.
- For a standalone question with longer choices, use `radio` instead.

## Writing the options

- Mark exactly one entry in `choices` with `correct: true`; the editor only
  lets one be selected.
- Each choice's `content` and the `placeholder` are rendered as Markdown, so
  TeX such as `$x^2$` works.
- `placeholder` is the disabled first row of the menu, shown until the
  learner picks. Use it to hint at the kind of value, not to give
  instructions that belong in the question.
- Set `ariaLabel` to say what is being chosen. Screen readers use
  `ariaLabel`, then `visibleLabel`, then a generic "Select an answer".
- `visibleLabel` adds a bold visible label for the menu. Leave it out when
  the surrounding sentence already makes the choice clear.
- The widget is inline (`inline-block` alignment): put its placeholder
  inside the sentence.

## Scoring

All or nothing: 1 point if the selected choice has `correct: true`, else 0.
The widget counts as not answered until the learner picks a choice. Choices
are shown in the order given and are not shuffled.

## Avoid

- Don't leave every choice `correct: false`; the question can't be answered.
- Don't mark several choices correct to accept alternatives unless you mean
  it: any choice marked correct earns the point.
- Don't put the correct answer in `placeholder`.
