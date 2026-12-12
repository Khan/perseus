# @khanacademy/perseus-native

A React Native renderer for Perseus items, for iOS, Android and the web
(through react-native-web). It's a prototype; see the Perseus Native plan.

- `createItemStore(item, {problemNum})` makes a Zustand store for one item:
  its user input (in web Perseus's shape), hints shown, review mode and
  solutions. Read and score it without rendering: `scoreItem(store)`,
  `getEmptyWidgets(store)`, `store.getState().userInput`, `restore()`.
- `<ItemStoreProvider store={store}><ItemRenderer /></ItemStoreProvider>`
  renders the question and the hints shown so far. `<Renderer content
  widgets images />` renders any Perseus content, and nests.
- Widgets register with `registerWidget({type, component, inline})` and read
  their input with `useWidgetInput(widgetId)`, so a change re-renders only
  that widget. Types that aren't ported show as placeholders.
- Math goes through perseus-tex's preprocessing and `@math-blocks/tex`, and
  sits on the text's baseline. On the web it's drawn on the CPU into images,
  since browsers allow only about 16 WebGL canvases (math-blocks #1510).

It needs a `FontDataContext` from `@math-blocks/react-common` around it, as
the demo app's `MathFontProvider` gives.

## Checks

```sh
pnpm --filter @khanacademy/perseus-native typecheck
pnpm --filter @khanacademy/perseus-native test
```

The store tests check that every sample item starts from the same input as
web Perseus, against `native/samples/fixtures/web-start-user-input.json`.
That fixture is written by web Perseus's own test
(`packages/perseus/src/__tests__/native-start-input-fixture.test.ts`; run it
with `UPDATE_NATIVE_FIXTURES=1` after changing the samples).

## 50-input benchmark

`src/__benchmarks__/fifty-inputs.test.tsx` types 20 keystrokes into one of
50 numeric inputs. Results in Jest:

| | Widget renders | Commits | Commit time (ms) |
| --- | --- | --- | --- |
| Props down (as web Perseus) | 1000 | 20 | 179 |
| Item store | 20 | 20 | under 0.1 |

Jest's timings aren't a phone's, but the render counts carry over: with the
store, a keystroke re-renders only the widget typed in.
