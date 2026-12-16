# Per-widget schema references for the Perseus Claude plugin

Issue: PER-4761

Design doc: https://claude.ai/artifact/WCAc559axEuyduDCSzCfwR

This plan tracks the PR stack that builds the generator. Each PR lands on
`main` on its own and checks off its item here. Delete this file in the last
PR.

## Ground rules

- The generator lives in `packages/perseus-claude-plugin/generator/`.
  `build.sh` runs it and writes its output into
  `dist/perseus-claude-plugin/skills/perseus-authoring/schema/`. Output is never
  committed.
- Every PR is safe to land and release on its own. The hand-written
  `skills/perseus-authoring/SKILL.md` only describes what the output contains
  at that point.
- The widget coverage test lists the widgets that aren't covered yet. Each
  PR that adds coverage shrinks that list.
- The generator uses the repo's own `typescript`.
- The generator emits TypeScript only. Every generated fact about a widget
  (types, version, alignments, defaults, example, avoid note) goes in its
  `schema/<widget>/index.ts`.
- From PR 8 on, every widget has a hand-written guide, and the build fails
  when one is missing. It is written for agents and lives next to the
  widget's code, at
  `packages/perseus/src/widgets/<widget>/authoring.md`. The build copies it
  to `schema/<widget>/authoring.md`, beside the generated `index.ts`. It
  holds public guidance only: no Khan Academy content rules.

## PRs

- [x] **1. Package setup and wiring**
    - [x] Generator CLI in `generator/`, which only checks its arguments
    - [x] `build.sh` runs the generator
    - [x] PR CI runs `build.sh`
    - [x] knip checks `generator/`
    - [x] This plan file
- [x] **2. Declaration index and import guard**
    - [x] Parse `data-schema.ts` with `ts.createSourceFile` (no type checker)
    - [x] Map each name to its declaration: type alias, interface, `const`
    - [x] Fail on any import in `data-schema.ts`
    - [x] Fail on duplicate names
    - [x] Add `generator/**/*.test.ts` to knip's entries for the plugin
    - [x] Add `typescript` to the plugin's devDependencies
- [x] **3. Reach walk**
    - [x] Collect a root name's closure: type references, `typeof` queries,
          `extends`
    - [x] Keep declarations in source order
    - [x] Fail on names that aren't a declaration, a type parameter or a
          TypeScript built-in
    - [x] Tests on small fixtures
- [x] **4. Core `index.ts`**
    - [x] Emit core types from `PerseusItem`, `PerseusArticle`,
          `PerseusRenderer`, `Hint`, `PerseusAnswerArea`, `WidgetOptions`
    - [x] Cut at `WidgetOptions.options`; describe `PerseusRenderer.widgets`
          as widget ID → `WidgetOptions`
    - [x] Emit by slicing original source text
    - [x] Hand-written `perseus-authoring` `SKILL.md` points to
          `schema/index.ts`
    - [x] Snapshot test of the core output
- [x] **5. Comments**
    - [x] Strip `//` comments
    - [x] Keep all JSDoc and every `@deprecated` field
- [x] **6. Widget options types**
    - [x] Read widget type → options type from `PerseusWidgetTypes`
    - [x] Emit `<widget>/index.ts` for widgets with no nested renderer
    - [x] `perseus-authoring` SKILL.md: look up a widget's options in
          `schema/<widget>/index.ts`, replacing the line that says to copy
          options from an existing item
    - [x] Coverage test, with the not-yet-covered widgets listed
- [x] **7. Stop at `PerseusRenderer` and `PerseusWidgetsMap`**
    - [x] Leave any field typed as (or containing) either one as that name,
          imported from core
    - [x] Find those fields by walking the types, with no hand-written list
    - [x] Cover the nested-renderer widgets
- [ ] **8. Widget authoring guides**
    - [ ] Add an `authoring.md` for every widget in
          `packages/perseus/src/widgets/<widget>/`
    - [ ] Copy each widget's `authoring.md` to `schema/<widget>/`, and fail
          the build when a widget has none. The folder matches the widget
          type except `interactive-graph`, whose folder is
          `interactive-graphs`
    - [ ] `perseus-authoring` SKILL.md tells agents to read the
          `authoring.md` beside a widget's `index.ts`
- [ ] **9. User input types**
    - [ ] Parse `validation.types.ts`; read `UserInputRegistry`
    - [ ] Follow its imports from other files (e.g. `Relationship` from
          `types.ts`)
    - [ ] Top-level user input types (`UserInput`, `UserInputMap`) in core
- [ ] **10. Version and alignments**
    - [ ] Runtime pass: `registerCoreWidgets()`, then `getCurrentVersion`,
          `getSupportedAlignments`, `getDefaultAlignment` per widget
    - [ ] Add `@khanacademy/perseus-core` to the plugin's dependencies once
          the generator first depends on it, so Changesets bumps the plugin
          when core changes
    - [ ] Emit them as typed consts in each widget's `index.ts`
    - [ ] `perseus-authoring` SKILL.md tells agents to always write
          `version`, even `{major: 0, minor: 0}`
- [ ] **11. Defaults**
    - [ ] `getDefaultWidgetOptions` as a typed `defaultWidgetOptions` const in
          each widget's `index.ts`
- [ ] **12. JSON examples**
    - [ ] Find each widget's generator in
          `packages/perseus-core/src/utils/generators/` by naming convention:
          `<widget>-widget-generator.ts` exporting `generate<Widget>Widget`
    - [ ] Add `generateGrapherWidget` and `generateTableWidget` to fit the
          convention
    - [ ] Decide: add generators for `cs-program`, `iframe`, `interaction`
          and `python-program`, or ship them without an example
    - [ ] Stamp each example with `getCurrentVersion(type)`
    - [ ] Emit each example as a typed `example` const in the widget's
          `index.ts`
- [ ] **13. Deprecated, aliased and child-only widgets**
    - [ ] Hand-written avoid-in-new-items list, based on `hidden: true` and
          the deprecation wording in `packages/perseus`
    - [ ] One-line avoid note in the header JSDoc of each listed widget's
          `index.ts`
    - [ ] The header JSDoc of `input-number`'s `index.ts` points to
          `numeric-input`
    - [ ] `PerseusBlankWidgetOptions` JSDoc says `blank` is only valid inside
          `fill-in-the-blank`
    - [ ] `perseus-authoring` SKILL.md tells agents never to write
          deprecated fields in new items
- [ ] **14. Docs and cleanup**
    - [ ] `packages/perseus-claude-plugin/README.md`: how references are
          generated and how to inspect them locally
    - [ ] `data-schema.ts` header notes that the plugin's references are
          generated from it
    - [ ] Delete this plan
