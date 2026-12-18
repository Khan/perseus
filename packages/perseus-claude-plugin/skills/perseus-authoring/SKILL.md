---
name: perseus-authoring
description: Use when writing or editing Perseus items: `.perseus.json` files, widget references like `[[☃ radio 1]]`, or the fields `question`, `hints`, `widgets`, `content`.
---

# Writing Perseus items

One item per `.perseus.json` file. Write and edit items with your Read, Edit
and Write tools.

## Item shape

```json
{
    "question": {"content": "...", "images": {}, "widgets": {}},
    "hints": [{"content": "...", "images": {}, "widgets": {}}],
    "answerArea": {"calculator": false}
}
```

`question` and each hint are renderer blocks: Perseus Markdown in `content`,
plus the `widgets` and `images` it references.

The exact types, from `@khanacademy/perseus-core`, are in `schema/index.ts` in
this skill's folder: `PerseusItem`, `PerseusArticle` and `PerseusRenderer`,
and what they refer to. Read it before writing the structure of an item.

## Content

- Math goes in TeX between `$` signs: `$\frac{1}{2}$`.
- Place a widget with `[[☃ <widget-id>]]` on its own line.

## Widgets

- IDs are `<widget-type> N`, numbered from 1 per type: `radio 1`, `radio 2`.
- Every key in `widgets` has exactly one `[[☃ <id>]]` in `content`, and every
  reference has a key. Each hint checks this on its own.
- Never invent widget fields. The type of a widget's `options` is in
  `schema/<widget-type>/index.ts` in this skill's folder, for example
  `schema/radio/index.ts`. Read it before writing a widget of that type.
- The same file holds the widget's user input type, when it takes input: the
  shape of a learner's answer to that widget. The comment at the top of the
  file names both types.
- Always write a widget's `version`, even when it is
  `{"major": 0, "minor": 0}`. The current one is the `version` const in the
  same file, which also holds the alignments the widget supports and its
  default alignment.
- Beside it, `schema/<widget-type>/authoring.md` says when to use the widget,
  how its answer is scored and which mistakes to avoid. Read it too.
- Every scored widget has a correct answer: no empty `answers`, no radio
  without a `correct: true` choice.

## Hints

- Each hint moves one step toward the answer, in order.
- Only the last hint gives the full answer and worked solution.

## Before finishing

Work out the correct answer yourself, then check that every widget's answer
field in the question and hints matches it.
