# Numeric input (`numeric-input`)

The learner types one number into a small inline text box.

## When to use

- The answer is one number: integer, decimal, fraction or multiple of pi.
- For an expression with variables, or an equation, use `expression`.

## Writing the options

- `answers` needs at least one entry with `status: "correct"`. Every entry
  needs a non-null `value`; an empty one is a lint error.
- Order matters: the first entry the input matches decides the result. Put
  specific `"wrong"` and `"ungraded"` entries before a correct entry with a
  wide `maxError`.
- `value` is a number, so write a fraction or a multiple of pi as its decimal
  value. Use `answerForms` to say how the learner must write it.
- `answerForms` on correct answers also drives the format examples shown to
  the learner. Leave it empty to accept any form and show no examples.
- With `strict: false` the listed forms are added to the default forms
  (integer, decimal, proper, improper, mixed). With `strict: true` only the
  listed forms are accepted, so `answerForms` must not be empty.
- An answer in terms of pi is accepted only if `answerForms` includes `"pi"`.
- `simplify` applies to correct answers only: `"required"` asks the learner to
  simplify and try again, `"enforced"` marks an unsimplified answer wrong, and
  `"optional"` accepts it.
- `maxError` is the allowed distance from `value`; `null` means exact.
- `message` is Markdown shown when that entry matches.
- Set `labelText` to describe the input for screen readers; the linter warns
  when it is empty.
- Keep `size` at `"normal"` unless several boxes must fit on one line.
- `coefficient: true` reads an empty box as 1 and `-` as -1.

## Scoring

All or nothing, 1 point. The first matching entry in `answers` gives the
result; no match is wrong. Input matching an `"ungraded"` entry, or needing
simplification under `"required"`, is "not answered yet". If every correct
`value` is between -1 and 1, input ending in `%` is divided by 100 first.

## Avoid

- Don't set `strict: true` with empty `answerForms`; it is a lint error.
- Don't use `input-number` for new items; it is deprecated in favour of this.
