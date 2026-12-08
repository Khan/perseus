---
"@khanacademy/perseus": major
---

Convert `ServerItemRenderer` to a function component. Its ref is now a
`ServerItemRendererHandle`, which replaces the `ServerItemRendererComponent`
type export, and offers only `focus`, `blur`, `getPromptJSON`, `getUserInput`,
`getWidgetIds`, and `getSerializedState`: `questionRenderer`, `focusPath`,
`blurPath`, `getDOMNodeForPath`, `getInputPaths` and `getNumHints` are gone
(use the item's `hints.length` instead). The ref is `null` once
`ServerItemRenderer` unmounts; don't call a copy of the handle after that.

`ServerItemRenderer` also takes an `onRendered` prop, called once the item
and its assets have rendered; a `LoadingContext` provider's `onRendered` is
still called as well.
