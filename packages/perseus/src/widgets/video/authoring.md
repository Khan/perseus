# Video (`video`)

An embedded video player in a responsive 16:9 frame, with the video's title
and a transcript link below it. The learner watches the video.

## When to use

- To embed a video in an article next to the text that discusses it.
- Not for checking an answer: the widget reports nothing back.

## Writing the options

- `location` is one of two things:
  - a Khan Academy video slug (the video's readable ID), with no host or
    path; or
  - a full URL starting with `http://` or `https://`.
- A URL is used directly as the frame's source, so it must be the address of
  an embeddable player, not of a page that contains a video.
- For a Khan Academy video, store the slug, not the video page's URL. The
  editor converts such URLs to the slug.
- For Vimeo URLs the do-not-track parameter `dnt=1` is added automatically;
  don't add it yourself.
- An empty `location` renders nothing.
- Size is not an option. The widget supports the `block` and `full-width`
  alignments.

## Scoring

Not scored.

## Avoid

- Don't leave `location` empty.
- Don't put a Khan Academy video page URL in `location`; use the slug.
- Don't ask a question that depends on this widget grading the learner's
  work. Pair it with a scored widget if the item needs an answer.
