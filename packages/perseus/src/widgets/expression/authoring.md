# Expression (`expression`)

The learner types a math expression or equation into a math input field, using
a keyboard or the on-screen keypad.

## When to use

- The answer is an algebraic expression or an equation, e.g. `2x+3` or `y=3x`.
- For a single number, use `numeric-input` instead.

## Writing the options

- `answerForms` needs at least one entry with `considered: "correct"`.
- Each `value` is TeX that the expression parser can read, e.g.
  `"x\\cdot3=y"`. An empty or unparseable `value` is a lint error.
- Order `answerForms` from most specific to most general. The first form the
  learner's input matches decides the result, whatever its `considered` is.
- Use `considered: "wrong"` for a predicted mistake, and `"ungraded"` for an
  input the learner should be allowed to redo without penalty.
- `form: true` requires the same structure as `value` (e.g. factored). Only
  reordering of terms and extra negative signs are ignored.
- `simplify: true` requires a fully expanded and simplified answer. `value`
  itself must then be simplified, or the linter reports an error.
- `buttonSets` must include `"basic"` or `"basic+div"`, plus the set for each
  symbol an answer needs: `"prealgebra"` for `\sqrt` and `^`, `"trig"` for
  `\sin`, `\cos`, `\tan`, and `"logarithms"` for `\log`, `\ln`.
- List in `functions` each letter used as a function name, so that `f(x)` is
  read as "f of x" and not as `f` times `x`.
- Leave `extraKeys` out. It is then derived from the variables and constants
  in `answerForms`.
- Set `ariaLabel`. `times: true` shows multiplication as `×`, not a dot.

## Scoring

All or nothing, 1 point. Input is compared mathematically with each answer
form in order; the first match gives that form's result. No match is wrong.
Empty or unparseable input is "not answered yet". So is input that uses a
variable in the wrong case, or a letter that is in neither the answer nor
`extraKeys`, and a match on an `"ungraded"` form.

## Avoid

- Don't set `buttonsVisible`. It is deprecated and has no effect.
- Don't put a general correct form above a specific `"wrong"` form that it
  also matches; the wrong form would never be reached.
