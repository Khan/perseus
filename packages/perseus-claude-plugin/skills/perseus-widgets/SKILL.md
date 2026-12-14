---
name: perseus-widgets
description: Use when you need the exact TypeScript shape of a Perseus item: `PerseusItem`, `PerseusRenderer`, `Hint`, `PerseusAnswerArea` or the fields shared by every widget. Per-widget options aren't covered yet.
---

# Perseus item types

`index.ts` in this skill's folder holds the core types, copied from
`@khanacademy/perseus-core`: `PerseusItem`, `PerseusArticle`,
`PerseusRenderer`, `Hint`, `PerseusAnswerArea` and `WidgetOptions`. Read it
before writing the structure of an item.

Every widget in `widgets` is a `WidgetOptions`: `type`, `options`, and
optional `static`, `graded`, `alignment`, `key` and `version`. The shape of
`options` depends on `type`. This skill doesn't describe it yet, so copy
`options` from an existing item of the same widget type.
