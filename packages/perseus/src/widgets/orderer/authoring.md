# Orderer (`orderer`)

A bank of cards and an empty answer area. The learner drags cards from the
bank into the answer area to build a sequence.

## When to use

- Building an ordered sequence from a bank that may include cards that don't
  belong, or where a card is used more than once.
- When every card is used exactly once, use `sorter` instead.
- Check "Avoid" first: the widget is hidden from the editor's widget list.

## Writing the options

- `correctOptions` is the answer: the cards in the correct order. The same
  card may appear more than once; it shows once in the bank and can be
  dragged out repeatedly.
- `otherOptions` holds distractor cards that are not part of the answer.
- `options` is the bank the learner sees. It must hold every distinct card
  from `correctOptions` and `otherOptions` exactly once, with empty cards
  left out. Sort it (the editor sorts by `content`) so its order doesn't
  reveal the answer.
- Each card is an object with a Markdown `content` string plus empty
  `widgets` and `images` maps, e.g. `{"content": "$x$", "widgets": {},
  "images": {}}`.
- Cards are compared by `content`, so two cards with the same `content` are
  the same card.
- `layout`: `"horizontal"` for short text and small images, `"vertical"` for
  longer text such as proof steps.
- `height`: `"normal"` for text cards, `"auto"` for image cards.

## Scoring

All or nothing: 1 point when the `content` of the learner's cards, in order,
exactly equals the `content` of `correctOptions`. The widget counts as not
answered while the answer area is empty.

## Avoid

- Don't add new orderers where `sorter` fits: this widget is hidden from the
  editor's widget list and flagged as not accessible.
- Don't leave `options` in the same order as `correctOptions`.
- Don't put a card in `correctOptions` that is missing from `options`; the
  learner could never build the answer.
- Don't put widgets inside cards; only `content` is compared.
