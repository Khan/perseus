# Sorter Timeline variant (PER-4792)

Implement the Timeline variant from the
[Sorter spec](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4712005818/Sorter).

## Links

- [PER-4792](https://khanacademy.atlassian.net/browse/PER-4792): Jira ticket
- [Drag-and-drop overview](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4711973105/Overview)
- [Sorter design spec](https://khanacademy.atlassian.net/wiki/spaces/LC/pages/4712005818/Sorter)
- [Sorter Figma design](https://www.figma.com/design/kVVUz62ZEMflR7cJVuVBUS/Drag-and-Drop-Widgets?node-id=2036-99)

## Out of scope

Ignore the Sentence variant entirely. The spec and Figma describe it, but
it isn't part of this work. Don't add it to the schema, the renderer, the
editor or the linter, and don't design the timeline code around it.

## Where things stand

- `variant: "scale" | "timeline"` is in the schema
  (`perseus-core/src/data-schema.ts`) and the parser, which defaults missing
  values to `"scale"`.
- `sorter.tsx` never reads `options.variant`, so a timeline renders as a scale.
- Layout rules are scale-only today:
  - `SORTER_MAX_HORIZONTAL_CARDS = 5` (`perseus-core/src/widgets/sorter/sorter-util.ts`)
    forces the vertical layout above 5 cards.
  - `NARROW_SORTER_WIDTH = 504` plus `useIsNarrow` switches to vertical on
    narrow containers.
- The editor has `variantOptions` and `handleVariantChange` (which swaps the
  default caps), but the Variant dropdown is commented out. Two editor tests
  are `it.skip` until it ships.
- The linter's `sorter-widget-warning` warns above 5 cards ("discouraged" and
  "horizontal"). Both would fire on valid 6–7 card timelines.
- The editor hides the variant, so no content should have
  `variant: "timeline"` yet. We can build the renderer in steps without a
  feature flag, and turn on the editor dropdown last.

## Requirements

### Renderer: horizontal timeline

- R1. A timeline draws a connector line from each blank to the legend bar,
  centered on the blank's width.
- R2. With 4 or fewer blanks and room for them, the blanks sit in one row on
  the side away from the legend: legend `"below"` puts the blanks above it,
  legend `"above"` puts them below it.
- R3. With 5–7 blanks, the blanks are staggered around the legend in a
  centered, alternating arrangement. Odd blanks (1st, 3rd, ...) go above and
  even blanks go below:
  - 5 blanks: 3 above, 2 below
  - 6 blanks: 3 above, 3 below
  - 7 blanks: 4 above, 3 below
- R4. With 5–7 blanks the legend is always in the middle. Its `position`
  setting is ignored, because the legend can only be above the blanks when
  there are fewer than 5.
- R5. With 4 or fewer blanks, when the container is too narrow for one row,
  the blanks stagger the same way as R3.
- R6. 5–7 timeline blanks don't trigger the scale's forced-vertical rule
  (`SORTER_MAX_HORIZONTAL_CARDS`). That rule stays scale-only. Timelines
  with more than 7 cards always render vertically.

### Renderer: vertical timeline

- R7. When staggered blanks can't fit a tile, or the author picks
  `layout: "vertical"`, the timeline goes vertical:
  - The legend is at the inline start: left in LTR, right in RTL.
  - The blanks fill the rest of the width.
  - Each connector is on the start side of its blank and joins the legend in
    linear order, not staggered.

### Renderer: accessibility

- R8. The blanks stay in one `<ol>` in numeric (DOM) order, labeled by
  `legend.ariaLabel`, in every layout. Staggering only changes the visual
  layout, so screen reader order and tab order match timeline order.
- R9. Connectors are decorative (`aria-hidden`). They use WB border tokens
  and logical properties, so they work in RTL and in forced-colors mode.

### Editor

- R10. Authors can choose Scale or Timeline from the Variant dropdown.
  Switching variants still swaps caps that were left at their defaults.
- R11. The editor's "displays vertically" banner and the legend editor's
  disabled position control use the per-variant horizontal limit. A 6-card
  timeline shouldn't say it will display vertically.
- R12. For timelines with 5 or more cards, the legend position control is
  disabled and explains why, the same way it is for vertical layouts.

### Linter

- R13. `sorter-widget-warning` warns on timeline Sorters with fewer than 3 or
  more than 7 cards.
- R14. The "more than 5 cards is discouraged" and "more than 5 cards in
  horizontal layout" warnings apply only to scales.

## Acceptance criteria

- [ ] Authors can choose Timeline in the Sorter editor, and the re-enabled
      variant tests pass.
- [ ] A timeline with 3–7 cards draws connectors and staggers as described in
      R1–R5, in both the horizontal and the narrow (vertical) layouts.
- [ ] A 3- or 4-card timeline goes from one row, to staggered, to vertical as
      the container narrows. A 5–7 card timeline goes from staggered to
      vertical.
- [ ] Storybook stories cover timelines with 3, 4, 5, 6 and 7 blanks, plus a
      vertical timeline and an RTL timeline.
- [ ] The linter warns on timelines with fewer than 3 or more than 7 cards,
      and doesn't give scale-only warnings on 6–7 card timelines.
- [ ] Scale rendering is unchanged. Existing sorter tests and stories still
      pass.
- [ ] Screen reader and keyboard order follow blank number in every layout.

## Open questions

1. **Timeline without a legend.** A connector needs a legend bar to connect
   to. Recommendation: draw connectors and stagger only when `legend` is
   set. Without one, fall back to the scale layout. The
   `sorter-legend-missing` linter rule already flags this case.

   **Answer:** Every timeline has a legend. `legend` is optional only to
   support legacy content, and all legacy content uses the Scale variant.
   The timeline renderer can assume a legend is present and needs no
   fallback for a missing one.
2. **When the layout switches.** The spec says the layout changes "when
   blanks can no longer fit a tile," but tiles have no minimum width today.
   Recommendation: set a minimum blank width with Design, and work out the
   stagger and vertical thresholds from that width and the blank count. To
   do this, generalize `useIsNarrow` into a hook that returns the container
   width.

   **Answer:** Start with a reasonable minimum width and refine it with
   Design once there's a working prototype. The starting minimum blank width
   is **112px**. That's about what the scale already allows: at
   `NARROW_SORTER_WIDTH` (504px), 4 blanks with 16px gaps get
   `(504 - 3 × 16) / 4 = 114px` each. Using the same value means a 4-blank
   timeline and a 4-blank scale leave the single row at the same width.

   With a 16px gap (`--wb-sizing-size_160`), the narrowest container that fits
   each layout is:

   - Single row: `N × 112 + (N - 1) × 16`
   - Staggered: `N + 1` grid tracks, each blank spanning 2 tracks, so each
     track needs `(112 - 16) / 2 = 48px`. That gives
     `(N + 1) × 48 + N × 16`.

   | Blanks | Single row at or above | Staggered at or above | Vertical below |
   | ------ | ---------------------- | --------------------- | -------------- |
   | 3      | 368px                  | 240px                 | 240px          |
   | 4      | 496px                  | 304px                 | 304px          |
   | 5      | never                  | 368px                 | 368px          |
   | 6      | never                  | 432px                 | 432px          |
   | 7      | never                  | 496px                 | 496px          |

   Compute these thresholds from one minimum-width constant rather than
   hard-coding the table, so that one number is all we change when Design
   gives feedback.
3. **Card limits in the editor.** The ticket covers this in the linter only,
   so "Add a card" stays capped at `SORTER_MAX_CARDS` (10) for timelines.
   Confirm that's what we want.

   **Answer:** All variants share `SORTER_MAX_CARDS` (10). Lint rules (R13)
   encourage authors to stay within the timeline's 3–7 cards, but the editor
   doesn't enforce that range. That way, an author who switches legacy
   content with many cards to Timeline doesn't lose any cards.

   This means a timeline can have 8–10 cards. That's more than the stagger
   supports, so it gets the same treatment as a scale with more than 5
   cards: the per-variant horizontal limit from the "Core: per-variant card
   limits" PR (7 for timelines) forces it into the vertical layout, where any
   number of cards fits.

## Implementation notes

- Build the timeline answer zone as its own component (e.g.
  `timeline/timeline-answer-zone.tsx`) so `sorter.tsx` only picks a variant
  and the scale code path is untouched.
- A CSS grid can do the stagger without reordering the DOM. Use `N + 1` equal
  column tracks, and have each blank span 2 tracks starting at its index.
  Odd blanks go in the top row, even blanks in the bottom row, and the
  legend spans the middle row. That puts each row's blanks next to each
  other, with the two rows offset by half a blank. Connectors are
  pseudo-elements on the blank items.
- jsdom can't measure layout. Rstest tests can cover structure (list order,
  which row each blank is in, connector count), but breakpoint behavior
  needs Playwright (`sorter.spec.ts`).

## PRs

Each PR is small enough to review on its own and leaves `main` shippable.
Timelines can't be authored until the last PR turns on the editor dropdown,
so the renderer PRs before it change nothing for learners.

- [x] **Plan** (this PR). Adds `PLAN.md`.
- [ ] **Core: per-variant card limits.** Add timeline min/max constants (3/7)
  and a helper for the horizontal card limit of a variant (scale 5,
  timeline 7). Switch `sorter.tsx` and the editor to the helper. Includes
  unit tests. No visible change for scales. (R6)
- [ ] **Linter: timeline card count.** Warn below 3 or above 7 cards for
  timelines, and limit the two above-5 warnings to scales. Includes tests.
  (R13, R14)
- [ ] **Renderer: single-row timeline with connectors.** A new timeline answer
  zone for 3–4 blanks that respects `legend.position` and draws the
  connectors. Includes testdata, Rstest coverage, and stories for 3 and 4
  blanks. (R1, R2, R8, R9)
- [ ] **Renderer: staggered timeline for 5–7 blanks.** Grid stagger with the
  legend in the middle, ignoring `position`. Includes stories for 5, 6 and
  7 blanks, and tests for which row each blank is in and for list order.
  (R3, R4)
- [ ] **Renderer: responsive stagger for 3–4 blanks.** Generalize `useIsNarrow`
  to report width, and stagger a single row when it no longer fits.
  Includes Playwright coverage at several widths. (R5)
- [ ] **Renderer: vertical timeline.** Legend at the start, connectors on the
  start side of the blanks, used for `layout: "vertical"` and when
  staggered blanks don't fit. Includes vertical and RTL stories and
  Playwright coverage of the switch. (R7)
- [ ] **Editor: turn on the Variant dropdown.** Uncomment the dropdown, remove
  the lint disables and TODOs, re-enable the skipped tests, and make the
  vertical banner and legend position control variant-aware. (R10–R12)

The engineer adds the changesets for these PRs.
