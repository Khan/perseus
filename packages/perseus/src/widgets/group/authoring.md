# Group (`group`)

A block of nested Perseus content shown inline. The learner sees and answers
the widgets inside it as part of the surrounding question; the group adds no
button or frame of its own.

## When to use

- Only when editing existing content that already uses it. The widget is
  hidden from the editor (display name "Group (SAT only)") and the code
  states that new content cannot be made with it.
- For new content, put the widgets directly in the outer content. For
  self-checking questions in an article, use `graded-group` or
  `graded-group-set`.

## Writing the options

- The options are a whole renderer block: `content`, `widgets` and `images`.
- `content` is Perseus Markdown (TeX in `$...$`). Every widget ID it
  references, e.g. `[[☃ radio 1]]`, must be a key of the group's own
  `widgets` map, not the outer `widgets` map.
- The nested `widgets` map has its own ID space, so an ID may repeat one
  used outside the group.
- `images` is usually `{}`.

## Scoring

Scored with the surrounding item, unlike `graded-group` and
`graded-group-set`, which have their own "Check" button and are not part of
the outer score. The group's score is the combined points of the nested
widgets referenced in its `content`. If any of them is not answered yet, the
whole group counts as not answered.

## Avoid

- Don't add this widget to new content; it is hidden in the editor.
- Don't reference outer widgets from the nested `content`, or nested widgets
  from the outer content.
- Don't leave widgets in the nested `widgets` map that `content` never
  references; they are not scored.
