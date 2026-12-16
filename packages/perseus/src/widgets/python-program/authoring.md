# Python program (`python-program`)

An embedded Khan Academy Python program, shown in a full-width frame. The
learner reads, runs and interacts with the program inside the frame.

## When to use

- To show an existing Python program by its ID alongside the text that
  discusses it.
- Not for checking an answer: the widget reports nothing back.

## Writing the options

- `programID` is the program's ID only, not a URL. It is required; the
  linter reports an error when it is empty.
- `height` is the frame's height in pixels and must be a positive integer;
  the linter reports an error otherwise. The default is `400`.
- Width is not an option: the frame always fills the available width.
  Choose a `height` tall enough for the program's code and output.

## Scoring

Not scored.

## Avoid

- Don't put a URL in `programID`.
- Don't use `0`, a negative number or a fraction for `height`.
- Don't ask the learner a question that depends on this widget grading
  their work. Pair it with a scored widget if the item needs an answer.
