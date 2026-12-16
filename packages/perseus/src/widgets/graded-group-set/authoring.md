# Graded group set (`graded-group-set`)

A box in an article that shows one practice question at a time. The learner
checks each answer, then moves on with "Next question" or by picking a dot
in the row of indicators.

## When to use

- A short run of check-your-understanding questions in an article. The
  widget's display name is "Graded group set (articles only)".
- Use `graded-group` for a single question.

## Writing the options

- Each entry of `gradedGroups` has the same shape and rules as the options of
  a `graded-group` widget: a `title`, Markdown `content`, and its own
  `widgets` and `images` maps, plus an optional `hint`.
- Widget IDs referenced in an entry's `content` must be keys of that entry's
  own `widgets` map. Not the outer map, and not another entry's map, so the
  same ID (e.g. `radio 1`) can be reused in every entry.
- Give every entry a distinct, non-empty `title`. It is shown above the
  current question and is the accessible label of that entry's indicator
  dot.
- Order `gradedGroups` in the order learners should work through them. The
  first entry shows first.
- Include at least one entry; an empty list renders a placeholder message.

## Scoring

Each entry is scored on its own when the learner presses its "Check" button,
exactly like a `graded-group`: correct only when every scored widget in that
entry is fully correct, no partial credit. A correct answer reveals "Next
question" on every entry but the last. The set adds nothing to the score of
the content that contains it.

## Avoid

- Don't put `explanation` widgets inside an entry; the linter warns. Use the
  entry's `hint` instead.
- Don't reference widgets across entries or from the outer content.
- Don't assume learners answer in order: the dots let them jump to any
  entry at any time.
