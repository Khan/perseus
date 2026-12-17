# Free response (`free-response`)

The learner reads a question and types a free-text answer into a text area. A
character count is shown below it.

## When to use

- Open-ended, short-answer questions where the answer is written text.
- Only where the response will be read or scored outside Perseus. Perseus
  does not check the text. The editor labels the widget "Assessments only".

## Writing the options

- `question` is required in practice; an empty one is a lint error. It is
  Markdown, so TeX works, but it must not contain a widget placeholder.
- `placeholder` is plain text shown in the empty text area. The default is
  `"Please provide response here"`.
- `characterLimit` only applies when `allowUnlimitedCharacters` is false. Use
  a value of 1 or more; the default is 500.
- `scoringCriteria` needs at least one entry. Each `text` describes, in plain
  English, one thing a correct response should contain. Write one criterion
  per entry. The criteria are not shown to the learner.

## Scoring

Perseus awards no points for this widget: it scores 0 out of 0, whatever the
text. An empty response, or one longer than `characterLimit` when a limit
applies, is "not answered yet". `scoringCriteria` is not used by Perseus's
own scoring.

## Avoid

- Don't use it where the item must be auto-graded; use a scored widget such as
  `numeric-input`, `expression` or `radio`.
- Don't put a widget placeholder in `question`.
- Don't set `allowUnlimitedCharacters: true` and expect `characterLimit` to
  have an effect.
