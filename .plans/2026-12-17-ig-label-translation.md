# Interactive graph labels: translations in the Exercise Translator preview

Branch: `ig-label-translation` (off `main` at `88315cf367`)

## Problem

In the Exercise Translator preview, interactive graph labels show Crowdin
codes (`crwdns…`) instead of the translation, in every language. Published
pages are fine. Long-standing, not a regression.

- Slack: https://khanacademy.slack.com/archives/C3SLM30AW/p1797333122342319
- CP-11148

## Cause

Labels are drawn by MathJax through the `TeX` dependency
(`locked-label.tsx`, `axis-labels.tsx`). Crowdin's in-context translation
(`jipt.js`) only swaps MathJax's hidden text, so the visible glyphs keep the
code. Other Perseus content uses a translation hook registered in frontend
(`libs/component/perseus/src/webapp-dependencies.ts`) to redraw when the
translation arrives; interactive graph labels have none.

## Approach

A reusable hook in `@khanacademy/perseus` (not in the interactive graph
folder) registers text with the existing `rendererTranslationComponents`
dependency, renamed locally to `jiptTextRegistry` inside the hook. The
interactive graph uses it through a small label component.

No changes to frontend, the dependency contract or the schema.

Options considered: a new dependency with its own frontend handler (adds a
frontend change and cross-repo rollout), rendering labels through a
`Renderer` (Markdown side effects, paragraph wrappers, heavy), and making
frontend's `MathJax` re-render on text swaps (broad blast radius, frontend
team's code).

## Files, in order

1. **`packages/perseus/src/components/use-jipt-text.ts` (new)**
   - `useJiptText(text)` returns `{text, jiptIndex}`.
   - When `JIPT.useJIPT` is on and `text` contains `crwdns` (named
     constant), registers `{replaceJiptContent: setTranslation}` in an
     effect and unregisters on unmount.
   - Returns the translation once it arrives; until then `jiptIndex` marks
     the placeholder.
   - With JIPT off, `text` passes through and nothing is stored.
   - Lives next to its only existing caller's package (`renderer.tsx` is
     the only other user of `rendererTranslationComponents`).

2. **`packages/perseus/src/widgets/interactive-graph/graph-label-text.tsx`
   (new)**
   - `GraphLabelText({text})`: doesn't store the text. Renders the
     placeholder in `<span data-perseus-component-index={jiptIndex}>` while
     waiting, otherwise `<TeX>{replaceOutsideTeX(text)}</TeX>`.

3. **`locked-figures/locked-label.tsx`**: use `<GraphLabelText text={text}
   />`. Covers locked labels and locked-figure labels.

4. **`backgrounds/axis-labels.tsx`**: same for the x and y labels.

5. **Tests**
   - `components/use-jipt-text.test.tsx`: JIPT off passes text through and
     doesn't register; JIPT on with a placeholder registers and returns the
     index; `replaceJiptContent` returns the translation; unmount
     unregisters.
   - `graph-label-text.test.tsx`: placeholder renders as plain text with the
     index attribute; translation renders through `TeX`.

6. **Changeset**: user runs `pnpm changeset` (patch, `@khanacademy/perseus`).

## Behaviour notes

- Once translated, the placeholder span is replaced by `TeX`, matching the
  Renderer. Frontend's `getData` caches the index on the element, so later
  edits still find it.
- `paragraphIndex` is ignored; a label is a single string.

## Out of scope (possible follow-ups)

- Number-line, plotter and grapher labels (`graphie.label` without a hook).
- Sorter legend labels.
- Sharing the `crwdns` check with `renderer.tsx`.
- Exporting the hook from `index.ts`.
- Renaming `rendererTranslationComponents` (needs a frontend change).

## Unchecked

- Not yet confirmed in a browser that the preview updates, or that clicking
  a label opens its string. Needs this Perseus build running in frontend.
- One extra render while `jiptIndex` is set. Relies on `jipt.js`'s
  page-wide MutationObserver (`jipt.js:3033`) to pick up the attribute.
