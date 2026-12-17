# PhET simulation (`phet-simulation`)

An interactive PhET simulation in a 16:9 frame, with a button to open it
full screen. The learner explores the simulation freely.

## When to use

- To let the learner experiment with a simulation hosted on
  `https://phet.colorado.edu` before or while answering a question.
- Not for checking an answer: the widget reports nothing back.

## Writing the options

- `url` must be a full URL whose origin is exactly
  `https://phet.colorado.edu`. Anything else is a linter error, and the
  learner sees a "failed to load" banner instead of the simulation.
- Point `url` at the simulation's own HTML page, e.g.
  `https://phet.colorado.edu/sims/html/<sim-name>/latest/<sim-name>_all.html`.
- Don't add a `locale` query parameter. The learner's locale is set on the
  URL automatically and replaces any value you give. A warning banner shows
  when the simulation has no translation for that locale.
- `description` is plain text. It is the frame's accessible name, so write a
  short description of the simulation, not `""`.
- Size is not an option: the frame fills the width at a 16:9 ratio.

## Scoring

Not scored.

## Avoid

- Don't use `http://`, another PhET subdomain or any other host in `url`.
- Don't leave `description` empty or put Markdown or TeX in it.
- Don't ask a question that depends on this widget grading the learner's
  work. Pair it with a scored widget if the item needs an answer.
