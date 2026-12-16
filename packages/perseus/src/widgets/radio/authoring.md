# Multiple choice (`radio`)

A lettered list of choices. The learner picks one, or several when
`multipleSelect` is on.

## When to use

- Any question answered by choosing from a fixed list, single- or
  multi-select.
- When wrong answers deserve their own feedback (`rationale`).

## Writing the options

- Give every choice an `id` that is unique within the widget. Answers are
  recorded and scored by `id`.
- `content` and `rationale` are Markdown and may contain TeX.
- Single select: mark exactly one choice `correct: true` and leave
  `multipleSelect` false.
- Multi select: set `multipleSelect: true` and mark every correct choice.
  The learner is told to choose all answers that apply.
- To tell the learner how many to pick, also set `countChoices: true` and
  set `numCorrect` to the number of choices marked correct. `numCorrect` is
  only used when `multipleSelect` and `countChoices` are both true.
- "None of the above": add one choice with `isNoneOfTheAbove: true` and set
  `hasNoneOfTheAbove: true`. It always shows last with the built-in "None of
  the above" text, whatever its `content`.
- `randomize: true` shuffles the choices. A two-choice list whose contents
  are exactly False/True or No/Yes is always shown as True, False or Yes, No.

## Scoring

All or nothing: 1 point when the selected choices are exactly the ones
marked `correct`. Not answered until at least one choice is selected. With
`countChoices` on and more than one correct choice, picking a different
number of choices counts as not answered. Selecting "None of the above"
together with another choice also counts as not answered.

## Avoid

- Don't leave every choice incorrect; the linter reports it as an error.
- Don't mark two choices correct without `multipleSelect`: the learner can
  only pick one, so the answer can never be right.
- Don't mark "None of the above" correct along with another choice.
- Don't set `deselectEnabled`. It is deprecated and has no effect.
