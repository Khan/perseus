# Definition (`definition`)

The learner sees a word or phrase inline in the text, styled as clickable.
Clicking it opens a small popover with the definition.

## When to use

- A term in a sentence that some learners may not know, where a short
  definition helps and a full explanation would interrupt the text.
- For longer supporting content, or content that needs other widgets, use
  `explanation`.

## Writing the options

- Place the widget reference inside the sentence, where the word would go.
  The widget shows `togglePrompt` in its place, so don't also write the word
  in the surrounding text.
- `togglePrompt` is plain text: Markdown and TeX are not rendered. Write it
  so the sentence reads correctly with it inline (case, plural, tense).
- `definition` is Markdown and can contain TeX. Keep it to a sentence or two;
  it is shown in a small popover.
- `definition` cannot contain widgets.
- Both fields are required in practice: an empty `togglePrompt` leaves
  nothing to click.
- The widget supports only `inline` alignment.

## Scoring

Not scored.

## Avoid

- Putting anything the learner needs to answer the question only in the
  definition: it is hidden until clicked, and only one definition is open at a
  time.
- Markdown or TeX in `togglePrompt`.
- Widget references in `definition`.
