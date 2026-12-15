# Sorter Timeline variant (PER-4792)

Implement the Timeline variant from the
[Sorter spec](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4712005818/Sorter).

## Links

- [PER-4792](https://khanacademy.atlassian.net/browse/PER-4792): Jira ticket
- [Drag-and-drop overview](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4711973105/Overview)
- [Sorter design spec](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4712005818/Sorter)
- [Sorter Figma design](https://www.figma.com/design/kVVUz62ZEMflR7cJVuVBUS/Drag-and-Drop-Widgets?node-id=2036-99)
- [Figma: Timeline Variant section](https://www.figma.com/design/kVVUz62ZEMflR7cJVuVBUS/Drag-and-Drop-Widgets?node-id=2569-6007)
- [Figma Make prototype](https://www.figma.com/make/DPvnAVowuMBONM761EqqU8/Sorter-Widget)
  (linked from the spec; not used for this plan)

## Out of scope

Ignore the Sentence variant entirely. The spec and Figma describe it, but
it isn't part of this work. Don't add it to the schema, the renderer, the
editor or the linter, and don't design the timeline code around it.

Also out of scope: scoring (a timeline scores exactly like a scale), the
choice bank, tiles, the actions menu, and the scale's own layout.

## Starting point

- `variant: "scale" | "timeline"` is in the schema
  (`perseus-core/src/data-schema.ts`) and the parser, which defaults a
  missing variant to `"scale"`.
- `sorter.tsx` never reads `options.variant`, so a timeline renders as a
  scale.
- `SORTER_MAX_HORIZONTAL_CARDS = 5`
  (`perseus-core/src/widgets/sorter/sorter-util.ts`) forces the vertical
  layout above 5 cards. It's used by `sorter.tsx`, `sorter-editor.tsx`
  (`displaysVertically` and the "will display vertically" banner) and
  `legend-editor.tsx` (the Position InfoTip).
- The scale switches to vertical below `NARROW_SORTER_WIDTH = 504` using
  `useIsNarrow(ref, maxWidth)`, which returns `false` when the width is 0
  (jsdom).
- The editor has `variantOptions` and `handleVariantChange` (which swaps
  default caps: arrow for scale, bar for timeline), but the Variant dropdown
  is commented out. Three editor tests are `it.skip` until it ships.
- The linter's `sorter-widget-warning` warns above 5 cards ("discouraged"
  and "in horizontal layout"). Both would fire on valid 6–7 card timelines.
- Authors can't pick Timeline yet, so no content has `variant: "timeline"`.
  The renderer PRs change nothing for learners. The editor PR turns the
  feature on last, so no feature flag is needed.

## Design, measured from Figma

All values come from the Timeline Variant section. Every one maps to an
existing WB token.

| What                                     | Figma          | Token / source                                     |
| ---------------------------------------- | -------------- | -------------------------------------------------- |
| Connector and legend line stroke         | 2px, `#8a8b90` | `--wb-border-width-medium`, `--wb-semanticColor-core-border-neutral-default` (same as `LegendBar`) |
| Connector length (blank edge to line)    | 40px           | `--wb-sizing-size_400`                             |
| Gap between blanks in a row              | 16px           | `--wb-sizing-size_160`                             |
| Line to labels                           | 16px           | `--wb-sizing-size_160`                             |
| Default caps                             | bar / bar      | already `getDefaultLegend("timeline")`             |
| Vertical: connector from line to blank   | ~26px          | the existing 24px (`size_240`) gap between bar and column |

Layouts in Figma:

- **Single row** ("3 items", "4 items", "Sorter Legend End/Start"): blanks
  share the width equally. Legend below: blanks, 40px connectors, line,
  labels. Legend above: labels, line, 40px connectors, blanks.
- **Staggered** ("5/6/7 items"): top row of odd blanks, 40px connectors,
  line, 40px connectors, bottom row of even blanks. The labels sit under the
  line at each end, inside the 40px band above the bottom row. Bottom-row
  blanks are offset by half a blank (`(blank + gap) / 2`).
- **Vertical** ("Sorter Timeline Vertical"): the same as the scale's
  vertical layout (bar at the inline start, start label, blanks, end label
  in one column) plus a horizontal connector from the bar to the vertical
  middle of each blank.

## Decisions

These settle the gaps between the spec, ticket and Figma. Check them while
playtesting and adjust with Design afterwards.

1. **Staggered blanks fill the width.** The 7-blank frame fills the width,
   but the 5- and 6-blank frames keep 7-blank sizes and center them (and the
   6-blank frame overflows the container). The spec says blanks fill the
   available space, so every staggered layout uses `N + 1` equal grid
   tracks with each blank spanning 2. That matches the 7-blank frame
   exactly: 8 tracks of 70px with 16px gaps give 156px blanks at a 172px
   pitch and an 86px offset.
2. **A legend is always present on timelines.** `legend` is optional only
   for legacy content, which is all Scale. The renderer still needs a
   fallback for the type: a timeline with no legend renders the scale
   layout. `sorter-legend-missing` already flags it.
3. **Minimum blank width is 112px**, about what the scale allows today (at
   504px, 4 blanks get 114px). One constant drives every breakpoint, so
   Design feedback means changing one number.

   With `MIN = 112` and `GAP = 16`:

   - Single row needs `N × MIN + (N − 1) × GAP`.
   - Staggered needs `(N + 1) × T + N × GAP`, where the track width is
     `T = (MIN − GAP) / 2 = 48`.

   | Blanks | Single row at or above | Staggered at or above | Vertical below |
   | ------ | ---------------------- | --------------------- | -------------- |
   | 3      | 368px                  | 240px                 | 240px          |
   | 4      | 496px                  | 304px                 | 304px          |
   | 5      | never                  | 368px                 | 368px          |
   | 6      | never                  | 432px                 | 432px          |
   | 7      | never                  | 496px                 | 496px          |

4. **Choosing a layout**, in order:
   1. `layout: "vertical"`, or more than 7 cards: vertical.
   2. Narrower than "staggered at or above": vertical.
   3. 5 or more cards, or narrower than "single row at or above":
      staggered.
   4. Otherwise: single row.

   With fewer than 3 cards (the linter warns), the same rules give a single
   row.
5. **`legend.position` only applies to the single row.** In the staggered
   layout the line is always in the middle, including a 3–4 card timeline
   that staggers because it's narrow. The spec only allows the legend above
   with fewer than 5 blanks.
6. **Card limits.** All variants keep `SORTER_MAX_CARDS` (10) in the editor.
   The linter steers timelines to 3–7 cards. A timeline with 8–10 cards
   renders vertically, like a scale with more than 5, so an author who
   switches legacy content to Timeline loses no cards.
7. **Stagger order.** "Odd blanks above" means 1-based: blanks 1, 3, 5, 7
   are on top. That gives 5 → 3/2, 6 → 3/3, 7 → 4/3, as the spec says.

## Implementation shape

- **Files.**
  - `sorter-layout.ts`: pure functions with no React, shared by both
    variants. `getSorterLayout({variant, layout, count, isNarrow})` returns
    a `SorterLayout`: `"single-row" | "vertical"`, plus `"staggered"` for
    timelines from PR 4. PR 6 adds `TIMELINE_MIN_BLANK_WIDTH`,
    `TIMELINE_GAP` (16, must match `--wb-sizing-size_160`),
    `getSingleRowMinWidth(count)` and `getStaggeredMinWidth(count)`.
  - `scale/scale-answer-zone.tsx` and its CSS module: the scale's legend
    and blank list, moved out of `sorter.tsx` unchanged.
  - `timeline/timeline-answer-zone.tsx` and its CSS module: the legend,
    connectors and blank list for every timeline layout.
  - `SorterLegendPosition` (`"above" | "below"`) in `data-schema.ts` is the
    one type for a legend position and for the side a blank sits on.
- **`sorter.tsx` picks a variant and nothing more.** It builds the blank
  elements (`BlankComponent` with its optional `AnswerTile`) as an array in
  blank order and passes them to `<ScaleAnswerZone legend layout blanks />`
  or `<TimelineAnswerZone legend layout blanks />`. Each wraps every blank
  in its own `<li>`. The scale's markup and CSS don't change.
- **Measuring.** Call `useIsNarrow(sorterRef, …)` twice, unconditionally,
  with `getSingleRowMinWidth(count)` and `getStaggeredMinWidth(count)`. That
  avoids changing the hook. jsdom reports width 0, so Rstest always gets the
  widest layout for the card count.
- **One grid for both horizontal layouts.** The wrapper is
  `display: grid` with `grid-template-columns: repeat(var(--tracks), 1fr)`
  and `column-gap: var(--wb-sizing-size_160)`. The `<ol>` spans the whole
  grid with `grid-template-columns: subgrid; grid-template-rows: subgrid`,
  so its `<li>`s share tracks and rows with the legend line and labels.
  Supported by our `cssTarget` (chrome144, safari16.6).
  - Single row: `--tracks: N`, and each blank spans 1 track.
  - Staggered: `--tracks: N + 1`, and blank `i` (0-based) starts at track
    `i + 1` and spans 2.
  - The rows are: blanks above, line, blanks below. The labels go in the
    row next to the line on the side with no blanks: above it for a single
    row with the legend above, below it otherwise.
  - Set the column start with an inline `style={{gridColumn: …}}`, the only
    per-item computed value. Row placement and the connector side come from
    classes (`above` / `below`).
- **Connectors** are an `::after` on each `<li>`, so they're out of the
  accessibility tree with no extra markup. Draw them with
  `border-inline-start` (a vertical line) or `border-block-start` (vertical
  layout), not a background, so they show in forced-colors mode. Center
  them with `inset-inline-start: 50%` and a negative margin of half the
  border width. Use logical properties only, so RTL needs no special cases.
  An `above` item has `padding-block-end: var(--wb-sizing-size_400)` with
  the connector in that padding. A `below` item has the same at the block
  start.
- **Labels in the staggered layout** overlap the bottom row's padding band
  at each end. Give the labels container `pointer-events: none` so it never
  covers a tile.
- **Accessibility.** In every layout there's one `<ol>` in blank order,
  labeled by `legend.ariaLabel`. Staggering is visual only, so reading
  order and tab order follow blank number.
- **Testing.**
  - Rstest (`sorter.test.tsx`, `sorter-layout.test.ts`) covers layout
    choice, list order, row classes, labels and legend bar orientation.
  - Real geometry (which row is above the line, breakpoints, connectors
    touching the line) needs Playwright (`sorter.spec.ts`). Apply the
    `playwright-component-testing` skill.
- **Stories** go in `sorter-timeline.stories.tsx` (Storybook title
  `Widgets/Sorter/Drag and Drop/Timeline`); scale stories are in
  `sorter-scale.stories.tsx`. Stories are named for what they show
  (`LegendAbove`, `Staggered`), not for a card count.
- **Test data.** Add `generateTimelineQuestion(count, overrides?)` to
  `sorter.testdata.ts`, shared by tests, stories and Playwright. It takes
  the first `count` of these, in order: "Seed is planted", "Roots grow",
  "Shoot sprouts", "Leaves unfold", "Flower blooms", "Fruit forms",
  "Seeds scatter". The legend is `startLabel: "Spring"`,
  `endLabel: "Autumn"`, bar caps,
  `ariaLabel: "Stages, from spring at the start to autumn at the end"`,
  `position: "below"`. A `legend` override is merged into that legend.
  Build it with `generateSorterOptions` and
  `generateSorterLegend`.

## PRs

Each PR is small, reviewable on its own and leaves `main` shippable.
The PRs are stacked, each one based on the branch of the PR before it.
Branches and changesets are created by hand, not by an agent.

### 1. Core: per-variant card limits

- `perseus-core/src/widgets/sorter/sorter-util.ts`:
  - Rename `SORTER_MAX_HORIZONTAL_CARDS` to
    `SORTER_SCALE_MAX_HORIZONTAL_CARDS`.
  - Add `SORTER_TIMELINE_MAX_HORIZONTAL_CARDS = 7`.
  - Add `getSorterMaxHorizontalCards(variant)`, which returns the matching
    constant. Export it from `perseus-core/src/index.ts`.
- Each PR adds and exports only the constants it uses.
- Use the helper in `sorter.tsx` (forced vertical) and `sorter-editor.tsx`
  (`displaysVertically`, the banner condition and its text).
  `legend-editor.tsx`'s InfoTip uses `getSorterMaxHorizontalCards(variant)`.
- Tests: `sorter-util.test.ts` for the helper. In the editor, the banner
  doesn't show for a 6-card timeline and does show for a 6-card scale.
- No visible change: timelines can't be authored yet.

### 2. Linter: timeline card count

- `perseus-core`: add and export `SORTER_TIMELINE_MIN_CARDS = 3` and
  `SORTER_TIMELINE_MAX_CARDS = 7`.
- `perseus-linter/src/rules/sorter-widget-warning.ts`:
  - When `variant === "timeline"`, warn
    `"Timeline Sorter needs at least 3 cards."` below
    `SORTER_TIMELINE_MIN_CARDS` and
    `"Timeline Sorter cannot have more than 7 cards."` above
    `SORTER_TIMELINE_MAX_CARDS`. Build both messages from the constants.
  - Only check the "more than 5 … in horizontal layout" and "more than 5 …
    is discouraged" warnings when `variant === "scale"`. The
    `SORTER_MAX_CARDS` warning still applies to both.
- Tests in `sorter-widget-warning.test.ts`:
  - 2 and 8 timeline cards warn, and 3 and 7 don't.
  - A 6-card horizontal timeline gets neither scale warning.
  - Existing scale tests stay as they are.

### 3. Renderer: single-row timeline with connectors

- Add `sorter-layout.ts` with `getSorterLayout`, which returns
  `"single-row"` or `"vertical"` for both variants (vertical for
  `layout: "vertical"`, more cards than `getSorterMaxHorizontalCards`, or
  narrow), and `timeline/timeline-answer-zone.tsx` with its CSS module.
  Implement only the single row, for both legend positions.
- Move the scale's answer zone to `scale/scale-answer-zone.tsx`.
- Add `SorterLegendPosition` to `data-schema.ts`.
- `sorter.tsx`: refactor the blank elements into an array (scale output
  unchanged). Render `TimelineAnswerZone` when
  `variant === "timeline" && legend != null` and the layout is
  `"single-row"`. A vertical timeline renders the scale layout until PR 5.
- Add `generateTimelineQuestion` to `sorter.testdata.ts`.
- Rstest:
  - One list labeled by the aria label, with items in blank order.
  - Each item is `above` with legend below and `below` with legend above.
  - Labels render.
  - A timeline without a legend renders the scale layout.
- Stories in `sorter-timeline.stories.tsx`: `LegendBelow` and
  `LegendAbove`.

### 4. Renderer: staggered timeline (5–7 blanks)

- `perseus-core`: add and export
  `SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS = 4`.
- `getSorterLayout` returns `"staggered"` for 5–7 timeline cards.
  `TimelineAnswerZone` adds the staggered grid (`N + 1` tracks, span 2,
  alternating rows) with labels below the line, and ignores `position`.
- Rstest:
  - Blanks 1, 3, 5, 7 are `above` and 2, 4, 6 are `below`, for 5, 6 and 7
    cards.
  - List order is unchanged.
  - `position: "above"` doesn't change the placement.
- `sorter-layout.test.ts`: layout choice for counts 2–8.
- Playwright: for 5 cards, each odd blank's box is above the legend bar's
  box and each even blank's is below it.
- Story: `Staggered` (7 cards).

### 5. Renderer: vertical timeline

- `sorter.tsx` renders `TimelineAnswerZone` for a vertical timeline too
  (`getSorterLayout` already returns `"vertical"` for `layout: "vertical"`
  and for more than 7 cards). It renders the vertical layout:
  a vertical `LegendBar` at the inline start, and a column with the start
  label, the list and the end label. That is the scale's structure. Each
  item gets a horizontal connector from the bar to its middle.
- Rstest: the vertical legend bar renders for `layout: "vertical"` and for
  8 cards, and the list order is unchanged.
- Story: `Vertical`.

### 6. Renderer: responsive timeline

- `sorter.tsx`: call `useIsNarrow` twice with the two min widths, and pass
  `fitsSingleRow` and `fitsStaggered` to `getSorterLayout` for timelines in
  place of `isNarrow`. It applies
  the full rule order from Decision 4.
- `sorter-layout.test.ts`: the threshold table, checking each width at
  and 1px below its boundary for 3–7 cards.
- Playwright in `sorter.spec.ts`, sizing the container to each width:
  - A 4-card timeline is one row at 496px, staggered at 495px, and vertical
    at 303px.
  - A 7-card timeline is staggered at 496px and vertical at 495px.
- No new stories. Resize the existing ones in Storybook to check.

### 7. Editor: turn on the Variant dropdown

- `sorter-editor.tsx`:
  - Uncomment the Variant `LabeledField` above Layout.
  - Remove both `eslint-disable` lines and the three TODO comments.
  - Un-skip the three variant tests in `sorter-editor.test.tsx`.
- `perseus-core` already exports
  `SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS = 4` (added in PR 4).
- Position control: rename `LegendEditor`'s `displaysVertically` prop to
  `isPositionFixed`. Set it to `displaysVertically || (variant ===
  "timeline" && correct.length > SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS)`.
  The InfoTip reads "Position only applies to sorters that display in one
  horizontal row: horizontal scales with up to 5 cards and horizontal
  timelines with up to 4 cards." Build the numbers from the constants.
- Tests:
  - Position is disabled for a 5-card timeline and enabled for a 4-card
    one.
  - The banner shows for an 8-card horizontal timeline and not for a
    7-card one.
- Add a `Timeline` story to `sorter-editor.stories.tsx`.
- After this merges, authors can create timelines. Playtest before
  announcing it.

## Playtest checklist

Check these in Storybook after PR 6 and bring the results to Design:

- [ ] Staggered 5- and 6-card timelines that fill the width (Decision 1)
      look right next to Figma's centered version.
- [ ] 112px is wide enough for a typical tile (drag handle, text, actions
      menu) before the layout switches.
- [ ] Connectors meet the legend line cleanly, with no gap and no overlap,
      above and below.
- [ ] Long legend labels (up to the 30-character lint limit) in the
      staggered layout don't run into the bottom row's first and last
      connectors.
- [ ] RTL and forced-colors mode show the connectors on the correct side.
- [ ] Screen reader and keyboard order follow blank number in all three
      layouts.
- [ ] Scale stories are unchanged in Chromatic.

## PR descriptions

### 1. Core: per-variant card limits

A scale switches to the vertical layout above 5 cards, but a timeline can show up to 7 cards horizontally. This PR renames `SORTER_MAX_HORIZONTAL_CARDS` to `SORTER_SCALE_MAX_HORIZONTAL_CARDS` and adds `getSorterMaxHorizontalCards(variant)`, which returns 5 for a scale and 7 for a timeline. The renderer's forced-vertical check, the editor's "will display vertically" banner and the legend editor's Position InfoTip all use it, so a 6-card timeline no longer counts as vertical. Authors can't pick Timeline yet, so nothing changes for learners or authors.

### 2. Linter: timeline card count

The `sorter-widget-warning` rule assumed every sorter is a scale, so it would warn about valid 6–7 card timelines. This PR adds `SORTER_TIMELINE_MIN_CARDS` (3) and `SORTER_TIMELINE_MAX_CARDS` (7) to `perseus-core`, warns when a timeline has fewer or more cards than that, and only checks the scale's "more than 5 cards" warnings on scales. The 10-card limit still applies to both variants, and the scale's warnings are unchanged.

### 3. Renderer: single-row timeline with connectors

This is the first PR that draws a timeline. `sorter.tsx` now only picks a variant: the scale's legend and blanks move unchanged into `ScaleAnswerZone`, and the new `TimelineAnswerZone` renders the blanks in a single row joined to the legend line by connectors, with the legend above or below. `sorter-layout.ts` adds `getSorterLayout`, which chooses between `"single-row"` and `"vertical"`. Vertical timelines and timelines without a legend still render as a scale for now. The PR also adds `SorterLegendPosition` to the schema, `generateTimelineQuestion` test data, tests, and `LegendBelow` and `LegendAbove` stories.

### 4. Renderer: staggered timeline (5–7 blanks)

A timeline with 5 to 7 cards is too wide for one row, so this PR staggers it: blanks 1, 3, 5 and 7 sit above the legend line and the rest sit below, each spanning two of `N + 1` grid tracks so the rows interlock. The labels sit under the line at each end, and `legend.position` is ignored. The staggering is visual only: the list, reading order and tab order still follow blank number. Adds `SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS` (4), `sorter-layout` tests, a Playwright test that checks which side of the line each blank lands on, and a `Staggered` story.

### 5. Renderer: vertical timeline

Vertical timelines (from `layout: "vertical"` or more than 7 cards) now render as a timeline instead of falling back to the scale. The layout matches the scale's vertical one, with the legend bar at the inline start and the labels and blanks in one column, plus a horizontal connector from the bar to the middle of each blank. Timeline stories move to their own `sorter-timeline.stories.tsx`, and the scale stories to `sorter-scale.stories.tsx`. Adds tests and a `Vertical` story.

### 6. Renderer: responsive timeline

Timelines now pick their layout from the space they have. The layout code splits into `getScaleLayout` and `getTimelineLayout`, and `sorter.tsx` measures the container against two widths: the narrowest a single row can be and the narrowest a staggered layout can be, both based on a 112px minimum blank width. A timeline that's too narrow for one row staggers, and one too narrow to stagger goes vertical. The scale's behavior is unchanged. Tests cover each breakpoint for 3–7 cards, and Playwright checks real layouts at those widths.

### 7. Editor: turn on the Variant dropdown

This PR lets authors create timelines by showing the Variant dropdown and re-enabling its skipped tests. The legend's Position control now follows the timeline's layouts: it's disabled whenever the sorter isn't a single horizontal row, which includes timelines with more than 4 cards. The `LegendEditor` prop is renamed from `displaysVertically` to `isPositionFixed` to match, and the InfoTip explains which sorters the Position setting applies to. Adds tests and a `Timeline` editor story. Once this merges, the feature is live for authors, so playtest it before announcing.
