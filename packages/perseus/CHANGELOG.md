# @khanacademy/perseus

## 96.0.2

### Patch Changes

-   [#4696](https://github.com/Khan/perseus/pull/4696) [`3a01521`](https://github.com/Khan/perseus/commit/3a01521c11a14fe4f222924c66c9a6220f9eaa11) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Remove PropTypes: drop the deprecated `keypadElementPropType` export from math-input (use the `KeypadAPI` type instead), type `SimpleKeypadInput`'s props, and remove the `prop-types` dependency

-   [#4685](https://github.com/Khan/perseus/pull/4685) [`3f34632`](https://github.com/Khan/perseus/commit/3f346329a5d716a0c3b393f813cebf3fb831dbff) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Adds translation hook and calls it in IG

-   [#4673](https://github.com/Khan/perseus/pull/4673) [`1401f34`](https://github.com/Khan/perseus/commit/1401f345d072b0fdc2438a2f24517a9f1d73f41e) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Improve accessibility of grouped elements, and fix rendering error involving Google translation

-   [#4583](https://github.com/Khan/perseus/pull/4583) [`13ec09e`](https://github.com/Khan/perseus/commit/13ec09efc1bc97e0f97b7afd497a55dd897917fc) Thanks [@nishasy](https://github.com/nishasy)! - [FITB] Add transition animations to FITB widget

-   [#4700](https://github.com/Khan/perseus/pull/4700) [`8f50519`](https://github.com/Khan/perseus/commit/8f505194cda9e553b1ab77b5782b5a448c4604da) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styles] Remove unneeded blank-background style definition

-   [#4565](https://github.com/Khan/perseus/pull/4565) [`cb93eb9`](https://github.com/Khan/perseus/commit/cb93eb9a09c9cba7c0ebe6226725da4b953e1129) Thanks [@nishasy](https://github.com/nishasy)! - [FITB] Make the blanks the size of the widest tile- [#4565](https://github.com/Khan/perseus/issues/4565)

-   [#4655](https://github.com/Khan/perseus/pull/4655) [`629b72c`](https://github.com/Khan/perseus/commit/629b72cd4e57a9d1966a4328e00916cd24c1b6a2) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove lint rule regarding duplicate Sorter cards

-   Updated dependencies [[`3a01521`](https://github.com/Khan/perseus/commit/3a01521c11a14fe4f222924c66c9a6220f9eaa11), [`77f765e`](https://github.com/Khan/perseus/commit/77f765e75ede3543c25fdc7cc502efe79fb65822), [`152eb06`](https://github.com/Khan/perseus/commit/152eb06c07f6f3f8de629aca21ff08638ca4bf2b), [`091a0a5`](https://github.com/Khan/perseus/commit/091a0a598898d27a49498c4693eb68f683b57edd), [`629b72c`](https://github.com/Khan/perseus/commit/629b72cd4e57a9d1966a4328e00916cd24c1b6a2), [`1fe6b04`](https://github.com/Khan/perseus/commit/1fe6b04f146eb4e7cf2694bcf020462709ded581)]:
    -   @khanacademy/math-input@31.0.0
    -   @khanacademy/perseus-core@44.1.0
    -   @khanacademy/perseus-linter@8.4.1
    -   @khanacademy/keypad-context@6.0.22
    -   @khanacademy/kmath@3.1.15
    -   @khanacademy/perseus-score@10.0.7

## 96.0.1

### Patch Changes

-   Updated dependencies [[`b41ce6e`](https://github.com/Khan/perseus/commit/b41ce6e359168784c324e47cb213caca3963cadf)]:
    -   @khanacademy/perseus-linter@8.4.0

## 96.0.0

### Major Changes

-   [#4576](https://github.com/Khan/perseus/pull/4576) [`cf1b0e6`](https://github.com/Khan/perseus/commit/cf1b0e660de04493e3059b5a78d613b441395128) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove old Sorter widget from the codebase

### Patch Changes

-   [#4577](https://github.com/Khan/perseus/pull/4577) [`c58b240`](https://github.com/Khan/perseus/commit/c58b2406462355f730c6455d4b978a48a8ccf0a5) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove dnd-widget-sorter feature flag

-   [#4580](https://github.com/Khan/perseus/pull/4580) [`580ec32`](https://github.com/Khan/perseus/commit/580ec3204c0b00068c6a43ddcd27a2481b8d7cfa) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `padding` from Sorter schema

-   [#4579](https://github.com/Khan/perseus/pull/4579) [`ca34d1b`](https://github.com/Khan/perseus/commit/ca34d1b1213ea79238d95bead2159f4bddce44fd) Thanks [@handeyeco](https://github.com/handeyeco)! - Move Sorter files from sorter/new/ to sorter/

-   Updated dependencies [[`c58b240`](https://github.com/Khan/perseus/commit/c58b2406462355f730c6455d4b978a48a8ccf0a5), [`580ec32`](https://github.com/Khan/perseus/commit/580ec3204c0b00068c6a43ddcd27a2481b8d7cfa)]:
    -   @khanacademy/perseus-core@44.0.0
    -   @khanacademy/keypad-context@6.0.21
    -   @khanacademy/kmath@3.1.14
    -   @khanacademy/math-input@30.2.11
    -   @khanacademy/perseus-linter@8.3.4
    -   @khanacademy/perseus-score@10.0.6

## 95.1.3

### Patch Changes

-   [#4644](https://github.com/Khan/perseus/pull/4644) [`629e220`](https://github.com/Khan/perseus/commit/629e2205f1a8bd718d7145cd3ae2a1b4cdef4dd6) Thanks [@benchristel](https://github.com/benchristel)! - Deleted unused `#answercontent`, `.no-select`, `.perseus-input-size-normal`, and `.perseus-input-size-small` selectors.

-   [#4634](https://github.com/Khan/perseus/pull/4634) [`b0f7c27`](https://github.com/Khan/perseus/commit/b0f7c27448e42dce9f4399da3739c17d1bb7214b) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Separates out linter warnings so that they're not causing a re-build of widgets in the preview

-   [#4624](https://github.com/Khan/perseus/pull/4624) [`60b75a6`](https://github.com/Khan/perseus/commit/60b75a6f191f5af1dcf4e8b34b839615886f852d) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Moved editor-specific CSS from `perseus` to `perseus-editor`.

-   [#4628](https://github.com/Khan/perseus/pull/4628) [`1acf0bd`](https://github.com/Khan/perseus/commit/1acf0bd46126519a555c04dc365929f6117d5777) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Moved editor-only styles to CSS modules in the perseus-editor package.

-   Updated dependencies [[`3af6d9d`](https://github.com/Khan/perseus/commit/3af6d9d0013f308a995b56bacc652b7dac96e95c)]:
    -   @khanacademy/perseus-core@43.0.2
    -   @khanacademy/keypad-context@6.0.20
    -   @khanacademy/kmath@3.1.13
    -   @khanacademy/math-input@30.2.10
    -   @khanacademy/perseus-linter@8.3.3
    -   @khanacademy/perseus-score@10.0.5

## 95.1.2

### Patch Changes

-   [#4619](https://github.com/Khan/perseus/pull/4619) [`8dab55a`](https://github.com/Khan/perseus/commit/8dab55af07eb90ef1a0696b5dd54efafbd17dc7a) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Sorter: switch to the vertical layout, legend included, when the widget is narrower than 504px

-   [#4629](https://github.com/Khan/perseus/pull/4629) [`e5b9391`](https://github.com/Khan/perseus/commit/e5b9391a22377b595259ca6efcf9bc00cafeed78) Thanks [@jandrade](https://github.com/jandrade)! - Update Wonder Blocks peer/dev dependencies to the CSS Modules releases (e.g. `@khanacademy/wonder-blocks-core` 13.0.0), and adapt KeypadButton and Explanation to WB rendering plain style objects as inline styles

-   Updated dependencies [[`7f5842f`](https://github.com/Khan/perseus/commit/7f5842f16c8505474f169a6f590c56f5b1a6eaaa), [`e5b9391`](https://github.com/Khan/perseus/commit/e5b9391a22377b595259ca6efcf9bc00cafeed78)]:
    -   @khanacademy/perseus-core@43.0.1
    -   @khanacademy/math-input@30.2.9
    -   @khanacademy/keypad-context@6.0.19
    -   @khanacademy/kmath@3.1.12
    -   @khanacademy/perseus-linter@8.3.2
    -   @khanacademy/perseus-score@10.0.4

## 95.1.1

### Patch Changes

-   [#4610](https://github.com/Khan/perseus/pull/4610) [`e3599bd`](https://github.com/Khan/perseus/commit/e3599bd512385bcd677b82e3557f2baef189d292) Thanks [@benchristel](https://github.com/benchristel)! - Removed "default" as an option for a widget's `alignment`. To use the default alignment, callers should leave the `alignment` property unset, or set it to `undefined`.

-   Updated dependencies [[`e3599bd`](https://github.com/Khan/perseus/commit/e3599bd512385bcd677b82e3557f2baef189d292)]:
    -   @khanacademy/perseus-core@43.0.0
    -   @khanacademy/keypad-context@6.0.18
    -   @khanacademy/kmath@3.1.11
    -   @khanacademy/math-input@30.2.8
    -   @khanacademy/perseus-linter@8.3.1
    -   @khanacademy/perseus-score@10.0.3

## 95.1.0

### Minor Changes

-   [#4592](https://github.com/Khan/perseus/pull/4592) [`92bb751`](https://github.com/Khan/perseus/commit/92bb751aea60df42fe8e80212e2329b096d45996) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Render a markdown table whose column headers are all empty as a layout table (`role="presentation"`, with the title as a paragraph rather than a caption), so screen readers don't announce rows and columns for tables used only for layout.

### Patch Changes

-   [#4562](https://github.com/Khan/perseus/pull/4562) [`dacdf56`](https://github.com/Khan/perseus/commit/dacdf564b46060ff15132f27fd88cf98a144e754) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Add a `table-empty-column-header` lint warning for markdown tables with an empty column header, skipping row header and layout tables. Move `tableHasRowHeaders` to perseus-core so the renderer and linter share it.

-   [#4593](https://github.com/Khan/perseus/pull/4593) [`3d8d5db`](https://github.com/Khan/perseus/commit/3d8d5db030bdeb6d69653abdfe7d0b43799d5f44) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix Zoomable's `transition-property` so browsers apply its fade and zoom transitions

-   [#4599](https://github.com/Khan/perseus/pull/4599) [`8124442`](https://github.com/Khan/perseus/commit/81244420bf691a26cc07bf833743c5448dc6b3d8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: consolidated CSS for hints in hint-renderer.css

-   [#4595](https://github.com/Khan/perseus/pull/4595) [`b148150`](https://github.com/Khan/perseus/commit/b148150a9838730faa306863ba9a3cbd0772af5f) Thanks [@benchristel](https://github.com/benchristel)! - Fixed rendering of locked functions in Safari. Previously, functions with asymptotes at the edge of the graph bounds didn't render.

-   [#4590](https://github.com/Khan/perseus/pull/4590) [`9484b91`](https://github.com/Khan/perseus/commit/9484b91f8062208e628e2f33d5b27a399ff0a338) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styles] Relocate image inversion for Dark Mode

-   [#4587](https://github.com/Khan/perseus/pull/4587) [`350a342`](https://github.com/Khan/perseus/commit/350a342446efed9e81b7412a0b2083b9aeba6dfc) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styles] Remove unused `.zoomable` style definition

-   Updated dependencies [[`dacdf56`](https://github.com/Khan/perseus/commit/dacdf564b46060ff15132f27fd88cf98a144e754), [`5cf4078`](https://github.com/Khan/perseus/commit/5cf407825804a813e4b7de7891e413f52db18a0d), [`ced0334`](https://github.com/Khan/perseus/commit/ced03342e6cf0005355544b3f0a9dd22785394ec)]:
    -   @khanacademy/perseus-linter@8.3.0
    -   @khanacademy/perseus-core@42.6.0
    -   @khanacademy/math-input@30.2.7
    -   @khanacademy/keypad-context@6.0.17
    -   @khanacademy/kmath@3.1.10
    -   @khanacademy/perseus-score@10.0.2

## 95.0.2

### Patch Changes

-   [#4597](https://github.com/Khan/perseus/pull/4597) [`d1fe849`](https://github.com/Khan/perseus/commit/d1fe84942f2cb904489fad42526b196b95b355a0) Thanks [@handeyeco](https://github.com/handeyeco)! - Override TeX user-select rule in Draggable

## 95.0.1

### Patch Changes

-   [#4596](https://github.com/Khan/perseus/pull/4596) [`511ffda`](https://github.com/Khan/perseus/commit/511ffda98ce1cef6cf6d31882f0500c317d4beb6) Thanks [@handeyeco](https://github.com/handeyeco)! - Disable select on draggable elements for dnd-kit components

-   Updated dependencies [[`f1e953e`](https://github.com/Khan/perseus/commit/f1e953ebce191080630bb42e318c0e6aab5ec2b0)]:
    -   @khanacademy/perseus-core@42.5.1
    -   @khanacademy/keypad-context@6.0.16
    -   @khanacademy/kmath@3.1.9
    -   @khanacademy/math-input@30.2.6
    -   @khanacademy/perseus-linter@8.2.1
    -   @khanacademy/perseus-score@10.0.1

## 95.0.0

### Major Changes

-   [#4558](https://github.com/Khan/perseus/pull/4558) [`87cb448`](https://github.com/Khan/perseus/commit/87cb448874ee0edb7fe4e062a99e3343e4a2290c) Thanks [@benchristel](https://github.com/benchristel)! - Renamed `scorePerseusItem` to `scoreQuestion`; the old name is kept as a deprecated alias. Also removed the deprecated `score` method of `Renderer` and the export of `scoreWidgetsFunctional` from `perseus-score`.

-   [#4581](https://github.com/Khan/perseus/pull/4581) [`d1791f0`](https://github.com/Khan/perseus/commit/d1791f02e8170b61fc283eee9c4d1e492f8732b1) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Stop exporting `generateTestCategorizerWidget` and `registerAllWidgetsForTesting`, which only tests used. Use `generateCategorizerWidget` from `@khanacademy/perseus-core` instead of `generateTestCategorizerWidget`.

### Minor Changes

-   [#4550](https://github.com/Khan/perseus/pull/4550) [`a0b8db9`](https://github.com/Khan/perseus/commit/a0b8db913a3497f8344610791635a4489ed68800) Thanks [@nishasy](https://github.com/nishasy)! - [FITB] Update schema to handle max uses per tile (no existing content yet)

### Patch Changes

-   [#4541](https://github.com/Khan/perseus/pull/4541) [`18aabdc`](https://github.com/Khan/perseus/commit/18aabdcfcbe7a753263514143c1af7711de1f474) Thanks [@benchristel](https://github.com/benchristel)! - Export `isCorrect` from `@khanacademy/perseus-core`

-   [#4563](https://github.com/Khan/perseus/pull/4563) [`23f1575`](https://github.com/Khan/perseus/commit/23f1575d5ff0fe467e22bc52a8d11d6cece2b7be) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styles] Consolidate Graphie-specific styles

-   [#4582](https://github.com/Khan/perseus/pull/4582) [`b6eee6a`](https://github.com/Khan/perseus/commit/b6eee6a714b11ee702189442ecc70de19810e755) Thanks [@benchristel](https://github.com/benchristel)! - Deleted unused CSS for MathJax-rendered math

-   [#4560](https://github.com/Khan/perseus/pull/4560) [`4228723`](https://github.com/Khan/perseus/commit/4228723cb405f8201c630519f1600a559a2b8750) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Deleted references to the unused CSS class `perseus-rendered-radio`

-   [#4561](https://github.com/Khan/perseus/pull/4561) [`284d4ea`](https://github.com/Khan/perseus/commit/284d4eac1d37241a6d3c20a612fe76566df228a6) Thanks [@benchristel](https://github.com/benchristel)! - Removed unused CSS rules from the Interactive Graph widget stylesheet

-   [#4568](https://github.com/Khan/perseus/pull/4568) [`a335819`](https://github.com/Khan/perseus/commit/a3358196dd1a7649bac3b214868dde032b740c63) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styles] Remove unused .perseus-formats-tooltip styling

-   [#4569](https://github.com/Khan/perseus/pull/4569) [`18e060d`](https://github.com/Khan/perseus/commit/18e060d98eb1f9408338ff6f56c996d96795617d) Thanks [@nedredmond](https://github.com/nedredmond)! - Radio: clicking a choice's content now focuses its button, so keyboard navigation continues from that choice instead of jumping to the first focusable parent

-   [#4586](https://github.com/Khan/perseus/pull/4586) [`e178624`](https://github.com/Khan/perseus/commit/e178624f485116c3727cbcfec3247d0a638d5941) Thanks [@jandrade](https://github.com/jandrade)! - Update Wonder Blocks peer/dev dependencies to the latest releases, including `@khanacademy/wonder-blocks-layout` 4.0.0, which removes the deprecated `MediaLayout` APIs (unused by Perseus)

-   [#4572](https://github.com/Khan/perseus/pull/4572) [`c017260`](https://github.com/Khan/perseus/commit/c01726070a5c6a686131e0cff34683d4d76c6a83) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Floated images that are taller than the surrounding text were invading space of a subsequent renderer

-   [#4570](https://github.com/Khan/perseus/pull/4570) [`97d0f52`](https://github.com/Khan/perseus/commit/97d0f527acecd0619ac75529f63be3fb2dd31950) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Consolidated CSS for SVG images

-   [#4567](https://github.com/Khan/perseus/pull/4567) [`8c751a4`](https://github.com/Khan/perseus/commit/8c751a4be09536040308d2abf3cc2e3e065a3c1a) Thanks [@benchristel](https://github.com/benchristel)! - Updated dependencies

-   Updated dependencies [[`87cb448`](https://github.com/Khan/perseus/commit/87cb448874ee0edb7fe4e062a99e3343e4a2290c), [`d1b2485`](https://github.com/Khan/perseus/commit/d1b2485eeec77256d0f1219f49aba3cf6fa4d27c), [`18aabdc`](https://github.com/Khan/perseus/commit/18aabdcfcbe7a753263514143c1af7711de1f474), [`a0b8db9`](https://github.com/Khan/perseus/commit/a0b8db913a3497f8344610791635a4489ed68800), [`894ed72`](https://github.com/Khan/perseus/commit/894ed729bff8e27ea338eca3a11dca91c213a82a), [`79c4ac2`](https://github.com/Khan/perseus/commit/79c4ac24ad2c927cd109181b55248884be1961b2), [`e178624`](https://github.com/Khan/perseus/commit/e178624f485116c3727cbcfec3247d0a638d5941), [`8c751a4`](https://github.com/Khan/perseus/commit/8c751a4be09536040308d2abf3cc2e3e065a3c1a)]:
    -   @khanacademy/perseus-score@10.0.0
    -   @khanacademy/perseus-core@42.5.0
    -   @khanacademy/perseus-linter@8.2.0
    -   @khanacademy/math-input@30.2.5
    -   @khanacademy/keypad-context@6.0.15
    -   @khanacademy/kmath@3.1.8

## 94.0.0

### Major Changes

-   [#4503](https://github.com/Khan/perseus/pull/4503) [`c8ae23d`](https://github.com/Khan/perseus/commit/c8ae23d2aa3b43d8a35e005189ccc4dfe025d953) Thanks [@benchristel](https://github.com/benchristel)! - Removed `getSaveWarnings()` methods from Perseus editors. Clients should use `@khanacademy/perseus-linter` for all linting needs. The `legacyPerseusLint` props have also been removed from the renderers and the `PreviewContent` types.

### Minor Changes

-   [#4462](https://github.com/Khan/perseus/pull/4462) [`f534b24`](https://github.com/Khan/perseus/commit/f534b242de153fd659b366c9ea2e066b381dd1f7) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Render the first column of a markdown table as row headers (`<th scope="row">`) when its column header is empty or when every body cell in it is bold, so screen readers announce each row's label.

-   [#4432](https://github.com/Khan/perseus/pull/4432) [`920d8bb`](https://github.com/Khan/perseus/commit/920d8bb75f94116f2fac4f00da2b8713f7e36f33) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Adds sorter legend bar, end caps, and labels

### Patch Changes

-   [#4534](https://github.com/Khan/perseus/pull/4534) [`9249cc3`](https://github.com/Khan/perseus/commit/9249cc360f025a6433eff364eb8625890069f678) Thanks [@benchristel](https://github.com/benchristel)! - Unconditionally render `<div role="paragraph">` elements instead of `<p>` to prevent invalid DOM nesting.

-   [#4523](https://github.com/Khan/perseus/pull/4523) [`0ade729`](https://github.com/Khan/perseus/commit/0ade729de3b12fbecbe5c7c6749964ca14b44f5b) Thanks [@nishasy](https://github.com/nishasy)! - [Plotter] Add disabled state to Plotter widget and remove static overlay

-   [#4507](https://github.com/Khan/perseus/pull/4507) [`743d06b`](https://github.com/Khan/perseus/commit/743d06bf7e4436e44596fd9d709505e0f7e76af5) Thanks [@benchristel](https://github.com/benchristel)! - Consolidated the styling for image widget captions. Styling is now consistent across screen sizes and aligned with Wonder Blocks tokens.

-   [#4509](https://github.com/Khan/perseus/pull/4509) [`318e9a6`](https://github.com/Khan/perseus/commit/318e9a604933bf3dfe1d1f46a798eacb0f2e5b72) Thanks [@benchristel](https://github.com/benchristel)! - Internal: consolidated CSS for image widget titles

-   [#4547](https://github.com/Khan/perseus/pull/4547) [`3fa79d2`](https://github.com/Khan/perseus/commit/3fa79d2e66a2833588519d7dc851db84677da673) Thanks [@benchristel](https://github.com/benchristel)! - Consolidated CSS for inline code and code blocks, and made the styling consistent across desktop and mobile.

-   [#4543](https://github.com/Khan/perseus/pull/4543) [`61a5988`](https://github.com/Khan/perseus/commit/61a5988aa93144234757e70fcbac38524c3b4be2) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styling] Migrate remaining styling associated with lists

-   [#4419](https://github.com/Khan/perseus/pull/4419) [`e86e304`](https://github.com/Khan/perseus/commit/e86e30436b76b90c8acaa529d1525b0339d06bd1) Thanks [@nishasy](https://github.com/nishasy)! - [FITB] Foundation for a fill-in-the-blank widget

-   [#4556](https://github.com/Khan/perseus/pull/4556) [`6807723`](https://github.com/Khan/perseus/commit/6807723d58e413edcc86724092dce50931ca5a22) Thanks [@benchristel](https://github.com/benchristel)! - Deleted unused CSS for `<sup>` tags.

-   [#4536](https://github.com/Khan/perseus/pull/4536) [`4b251fb`](https://github.com/Khan/perseus/commit/4b251fbb1361ff07ee75b24ce7b68586c7923bcc) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styling] Remove redundant styling associated with headers in a mobile context

-   [#4519](https://github.com/Khan/perseus/pull/4519) [`184e26e`](https://github.com/Khan/perseus/commit/184e26e0123897346a2691122909ef1991bd0523) Thanks [@nishasy](https://github.com/nishasy)! - [Number Line] Add disabled state to Number Line widget and remove static overlay

-   [#4546](https://github.com/Khan/perseus/pull/4546) [`d3ef535`](https://github.com/Khan/perseus/commit/d3ef535f47ca46f64dc9b55d2abcbd6c0850a1f7) Thanks [@benchristel](https://github.com/benchristel)! - Removed the unused `blockHighlight` concept from the linting system.

-   [#4454](https://github.com/Khan/perseus/pull/4454) [`49d06ee`](https://github.com/Khan/perseus/commit/49d06eec4fff2f307fa391557b6c69dd7a1a36a3) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Normalize vertical spacing to fit the new font styles

-   [#4533](https://github.com/Khan/perseus/pull/4533) [`cc332b2`](https://github.com/Khan/perseus/commit/cc332b245d97ceee80d95a26db3a526acad4c60e) Thanks [@benchristel](https://github.com/benchristel)! - Locked lines with coincident points no longer render NaN coordinates, and `NumberInput` passes only known props to its `<input>`

-   [#4526](https://github.com/Khan/perseus/pull/4526) [`61c84cc`](https://github.com/Khan/perseus/commit/61c84cccfa4b9aeb25a6a7736d5ecb9915f6c6e7) Thanks [@kevinb-khan](https://github.com/kevinb-khan)! - Update Wonder Blocks peer/dev dependencies from frontend, including `@khanacademy/wonder-blocks-dropdown` 11.0.0, whose OptionItem and ActionItem now forward refs to their DOM element

-   [#4548](https://github.com/Khan/perseus/pull/4548) [`bc30f01`](https://github.com/Khan/perseus/commit/bc30f0186e3b7460392663b824f7e82adc5285a4) Thanks [@benchristel](https://github.com/benchristel)! - Consolidated styling of blockquote elements, making it consistent across desktop and mobile.

-   Updated dependencies [[`4163210`](https://github.com/Khan/perseus/commit/4163210b8e6b71ecda752cd1d882bb87973ee571), [`874f1a8`](https://github.com/Khan/perseus/commit/874f1a8bb4678411437be2d6fbdf844be0ef9271), [`d3ef535`](https://github.com/Khan/perseus/commit/d3ef535f47ca46f64dc9b55d2abcbd6c0850a1f7), [`b65a0f6`](https://github.com/Khan/perseus/commit/b65a0f62fd6d2a2d4d636b872111188bc7f2602c), [`4163210`](https://github.com/Khan/perseus/commit/4163210b8e6b71ecda752cd1d882bb87973ee571), [`61c84cc`](https://github.com/Khan/perseus/commit/61c84cccfa4b9aeb25a6a7736d5ecb9915f6c6e7), [`e86e304`](https://github.com/Khan/perseus/commit/e86e30436b76b90c8acaa529d1525b0339d06bd1)]:
    -   @khanacademy/perseus-score@9.0.15
    -   @khanacademy/perseus-linter@8.1.0
    -   @khanacademy/perseus-core@42.4.0
    -   @khanacademy/math-input@30.2.4
    -   @khanacademy/keypad-context@6.0.14
    -   @khanacademy/kmath@3.1.7

## 93.1.0

### Minor Changes

-   [#4511](https://github.com/Khan/perseus/pull/4511) [`aa65a1f`](https://github.com/Khan/perseus/commit/aa65a1f73488da6067c5a82bfac225c23e744074) Thanks [@benchristel](https://github.com/benchristel)! - Dropped support for the deprecated 'columns' markdown parse node type. The column separator '=====' is now ignored, and has no effect on rendered content.

### Patch Changes

-   [#4490](https://github.com/Khan/perseus/pull/4490) [`07110c6`](https://github.com/Khan/perseus/commit/07110c6393ee705660e959f2b438734261de3b0c) Thanks [@handeyeco](https://github.com/handeyeco)! - Reduce dnd-kit pointer delay

-   [#4486](https://github.com/Khan/perseus/pull/4486) [`043173f`](https://github.com/Khan/perseus/commit/043173f00fc5a794113890ff5bb12aaa2128886f) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove extra margins around TeX in Sorter widgets

-   [#4489](https://github.com/Khan/perseus/pull/4489) [`33928d6`](https://github.com/Khan/perseus/commit/33928d642696436ccfd13a5ba8886710f4a55201) Thanks [@handeyeco](https://github.com/handeyeco)! - Add breakpoint for Sorter to switch from horizontal to vertical

-   [#4498](https://github.com/Khan/perseus/pull/4498) [`26b5931`](https://github.com/Khan/perseus/commit/26b593173902e19d5578ed84a8f373f5ca3a8534) Thanks [@handeyeco](https://github.com/handeyeco)! - Sorter: convert TeX to text with SpeechRuleEngine for screen readers

-   [#4487](https://github.com/Khan/perseus/pull/4487) [`b337344`](https://github.com/Khan/perseus/commit/b33734424004d4ba1999ff4549ba09f3f734af1f) Thanks [@handeyeco](https://github.com/handeyeco)! - Add drag and drop target styles to card bank when moving from blank

-   [#4494](https://github.com/Khan/perseus/pull/4494) [`d5d3257`](https://github.com/Khan/perseus/commit/d5d3257f6c7b83b1b907ab1ae3a0b6dcd5d0a44b) Thanks [@nishasy](https://github.com/nishasy)! - [Group + Graded Group/Set] Updated Group, Graded Group, and Graded Group set parsers to drop static

-   [#4488](https://github.com/Khan/perseus/pull/4488) [`19a9701`](https://github.com/Khan/perseus/commit/19a97013673b8ecd50b8e953a9d8ed2504cd531a) Thanks [@handeyeco](https://github.com/handeyeco)! - Fix long text reflow in new Sorter

-   [#4527](https://github.com/Khan/perseus/pull/4527) [`f73dbd1`](https://github.com/Khan/perseus/commit/f73dbd129bc30dc8261b9fe8da8746a0a6e0ece8) Thanks [@benchristel](https://github.com/benchristel)! - Updated catalog hash

-   [#4520](https://github.com/Khan/perseus/pull/4520) [`043beb2`](https://github.com/Khan/perseus/commit/043beb248736b12c0bf3d7527eee1f59260c21a7) Thanks [@benchristel](https://github.com/benchristel)! - Fixed an invalid DOM nesting issue that happened when the click-blocking "static overlay" was displayed. This overlay element appears when a widget is answered correctly.

-   [#4492](https://github.com/Khan/perseus/pull/4492) [`f343966`](https://github.com/Khan/perseus/commit/f34396603982ccbd69ffe2fd784f46dbde0f27d0) Thanks [@nishasy](https://github.com/nishasy)! - [Free Response] Add disabled state to Free Response and remove overlay

-   [#4499](https://github.com/Khan/perseus/pull/4499) [`b092f46`](https://github.com/Khan/perseus/commit/b092f4657f151edb98f84c9ed29eb7384a4e7e20) Thanks [@handeyeco](https://github.com/handeyeco)! - Sorter: Fix vertical jump when removing tile from blank

-   [#4493](https://github.com/Khan/perseus/pull/4493) [`61b57d2`](https://github.com/Khan/perseus/commit/61b57d23d264d31776a4a5e0a41c479f53e6ccd0) Thanks [@nishasy](https://github.com/nishasy)! - [Grapher] Add disabled state to Grapher and remove overlay

-   [#4514](https://github.com/Khan/perseus/pull/4514) [`c493a2b`](https://github.com/Khan/perseus/commit/c493a2b3c9f4a676368c4144622d03f0e40917e2) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Tables on mobile showed at full size instead of reduced (zoomable)

-   [#4495](https://github.com/Khan/perseus/pull/4495) [`cab6677`](https://github.com/Khan/perseus/commit/cab6677530a2c1d66df841beccc7ee9b91374d3f) Thanks [@nishasy](https://github.com/nishasy)! - [Label Image] Add disabled state to Label Image widget and remove static overlay

-   [#4481](https://github.com/Khan/perseus/pull/4481) [`49c8b4d`](https://github.com/Khan/perseus/commit/49c8b4d7780ae9aeab10b29e822985e63501c833) Thanks [@nishasy](https://github.com/nishasy)! - [Categorizer] Update Categorizer widget to handle its own static elements and remove overlay

-   [#4521](https://github.com/Khan/perseus/pull/4521) [`067c806`](https://github.com/Khan/perseus/commit/067c80623d9dc16ed0e655158d1a66958ad9bff8) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - move `mathOnlyParser` and `replaceOutsideTeX` out of the Interactive Graph widget into a shared Perseus util, so other widgets can render text-and-TeX labels without importing Interactive Graph internals.

-   Updated dependencies [[`0782684`](https://github.com/Khan/perseus/commit/0782684495ed6a2a588248f67b0a569193f51009), [`aa65a1f`](https://github.com/Khan/perseus/commit/aa65a1f73488da6067c5a82bfac225c23e744074), [`d5d3257`](https://github.com/Khan/perseus/commit/d5d3257f6c7b83b1b907ab1ae3a0b6dcd5d0a44b), [`3d90cad`](https://github.com/Khan/perseus/commit/3d90cade198d395d563f01332d4d9788e3251f78)]:
    -   @khanacademy/perseus-linter@8.0.1
    -   @khanacademy/pure-markdown@4.0.0
    -   @khanacademy/perseus-core@42.3.0
    -   @khanacademy/keypad-context@6.0.13
    -   @khanacademy/kmath@3.1.6
    -   @khanacademy/math-input@30.2.3
    -   @khanacademy/perseus-score@9.0.14

## 93.0.3

### Patch Changes

-   [#4479](https://github.com/Khan/perseus/pull/4479) [`e183904`](https://github.com/Khan/perseus/commit/e183904fe87a41c5a3f878893258ffbb3047d63e) Thanks [@nishasy](https://github.com/nishasy)! - Remove static overlay from widgets that handle their own static elements already

-   [#4478](https://github.com/Khan/perseus/pull/4478) [`3f65aa5`](https://github.com/Khan/perseus/commit/3f65aa58c10ce4594fbd72cd3d6f1fed63a47d9e) Thanks [@benchristel](https://github.com/benchristel)! - The editor preview no longer shows duplicate red-dot lint indicators on widgets with internal renderers

-   Updated dependencies [[`d477ac6`](https://github.com/Khan/perseus/commit/d477ac65fcd6b05ee9d538c015134a97573e0f85), [`ab4be27`](https://github.com/Khan/perseus/commit/ab4be2718fe891ff4485623f67675e25ebff07ea), [`a410c69`](https://github.com/Khan/perseus/commit/a410c692a8acdd512fa6bdee20ba1ff9abff79ba), [`d0a30fd`](https://github.com/Khan/perseus/commit/d0a30fd32b2be0a9b7e56f3439acb78c997045dd), [`cb3f878`](https://github.com/Khan/perseus/commit/cb3f878314870df2299fab42ee772e73127ca218), [`c5af770`](https://github.com/Khan/perseus/commit/c5af770a0d201230568e47677d6a300c885efab4), [`3cc554f`](https://github.com/Khan/perseus/commit/3cc554f63495651b9181aee97216c4bf73e80111), [`c5e9fd8`](https://github.com/Khan/perseus/commit/c5e9fd8c9ac031e536c6d610ad91ff103601e124)]:
    -   @khanacademy/perseus-core@42.2.0
    -   @khanacademy/perseus-linter@8.0.0
    -   @khanacademy/keypad-context@6.0.12
    -   @khanacademy/kmath@3.1.5
    -   @khanacademy/math-input@30.2.2
    -   @khanacademy/perseus-score@9.0.13

## 93.0.2

### Patch Changes

-   [#4452](https://github.com/Khan/perseus/pull/4452) [`9370c0d`](https://github.com/Khan/perseus/commit/9370c0d080a4bf3f3a18b32ca62659b94681cf0f) Thanks [@benchristel](https://github.com/benchristel)! - Moved markdown table styles to renderer.css, and consolidated desktop and mobile styles. The styles are now in the perseus-base layer.

-   [#4448](https://github.com/Khan/perseus/pull/4448) [`c58e2a7`](https://github.com/Khan/perseus/commit/c58e2a76ef41feaa224f0030ee906b035d3c351b) Thanks [@handeyeco](https://github.com/handeyeco)! - Ban React.createElement and replace uses

-   [#4443](https://github.com/Khan/perseus/pull/4443) [`e71d6ff`](https://github.com/Khan/perseus/commit/e71d6ff0c1d04d2882de142fb8c647b51c046123) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Adjust heading font settings to match what is used in the app

-   [#4459](https://github.com/Khan/perseus/pull/4459) [`70b6b86`](https://github.com/Khan/perseus/commit/70b6b86e35cfd9cf90f8c5ddc5972f6ddc435963) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Internal: Remove stale `TODO(LEMS-4304)` comments and "active changes in the renderer" warning banners now that the feature flag cleanup is complete.

-   Updated dependencies [[`c58e2a7`](https://github.com/Khan/perseus/commit/c58e2a76ef41feaa224f0030ee906b035d3c351b), [`de3f186`](https://github.com/Khan/perseus/commit/de3f186628f1cf0bedaa40286a787622f086cb34), [`2b9fa74`](https://github.com/Khan/perseus/commit/2b9fa743061dc27dfbe79392d232f712f7686216), [`645b55f`](https://github.com/Khan/perseus/commit/645b55fcc87f40c8b920f2ed0046e04b000515e9), [`00d20b8`](https://github.com/Khan/perseus/commit/00d20b86648e27e2e4a53b159078a3d802152668), [`e0afd53`](https://github.com/Khan/perseus/commit/e0afd53b939f315223c7e948cd1da8eb32c279f5)]:
    -   @khanacademy/simple-markdown@4.0.3
    -   @khanacademy/perseus-linter@7.0.2
    -   @khanacademy/perseus-score@9.0.12
    -   @khanacademy/pure-markdown@3.1.2
    -   @khanacademy/perseus-core@42.1.1
    -   @khanacademy/keypad-context@6.0.11
    -   @khanacademy/kmath@3.1.4
    -   @khanacademy/math-input@30.2.1

## 93.0.1

### Patch Changes

-   [#4423](https://github.com/Khan/perseus/pull/4423) [`93090e7`](https://github.com/Khan/perseus/commit/93090e7a87033920257a173378fcfe72b8099f97) Thanks [@benchristel](https://github.com/benchristel)! - Set the font styles for Markdown content in a single place, and delete styles for specific elements and platforms (i.e. desktop/mobile).

-   [#4431](https://github.com/Khan/perseus/pull/4431) [`5041a65`](https://github.com/Khan/perseus/commit/5041a65fc41837ddd09f447a9694ca5acefe122e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Deleted unused code.

-   Updated dependencies [[`29c19fd`](https://github.com/Khan/perseus/commit/29c19fd709b24776d10d64bdff23c3ccb6114ff4), [`4ea106b`](https://github.com/Khan/perseus/commit/4ea106be0fe054843917515c717270d006e78e77), [`5041a65`](https://github.com/Khan/perseus/commit/5041a65fc41837ddd09f447a9694ca5acefe122e)]:
    -   @khanacademy/perseus-core@42.1.0
    -   @khanacademy/math-input@30.2.0
    -   @khanacademy/perseus-score@9.0.11
    -   @khanacademy/kas@3.1.1
    -   @khanacademy/keypad-context@6.0.10
    -   @khanacademy/kmath@3.1.3
    -   @khanacademy/perseus-linter@7.0.1

## 93.0.0

### Major Changes

-   [#4311](https://github.com/Khan/perseus/pull/4311) [`7e34ae2`](https://github.com/Khan/perseus/commit/7e34ae28f3ab30981d36798780241bedc32eadb1) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Stop publishing the `@khanacademy/perseus/testing` entry point. It holds internal test tooling that was never meant to ship. Because it was the only code that imported `@khanacademy/mathjax-renderer`'s stylesheets, `@khanacademy/perseus/styles.css` no longer includes them. Consumers that need those styles should import them from `@khanacademy/mathjax-renderer` directly.

### Patch Changes

-   [#4420](https://github.com/Khan/perseus/pull/4420) [`395606a`](https://github.com/Khan/perseus/commit/395606ae8306d741655232b1fbf9b2f5dd781e94) Thanks [@benchristel](https://github.com/benchristel)! - Internal: added the `framework-perseus` CSS class to the top-level elements of ServerItemRenderer, matching ArticleRenderer.

-   [#4422](https://github.com/Khan/perseus/pull/4422) [`8a5fdcd`](https://github.com/Khan/perseus/commit/8a5fdcd5f9969db12a674085a95ee72bc0e91e7a) Thanks [@benchristel](https://github.com/benchristel)! - Upgraded jQuery to 4.0.0.

-   [#4218](https://github.com/Khan/perseus/pull/4218) [`6d5198f`](https://github.com/Khan/perseus/commit/6d5198f49957818df3b05801b27b76c6835a069c) Thanks [@benchristel](https://github.com/benchristel)! - Math notation rendered by MathJax now inherits its color from its context, so it matches surrounding text.

-   [#4410](https://github.com/Khan/perseus/pull/4410) [`f90356d`](https://github.com/Khan/perseus/commit/f90356db97c66278c6391f1c99a57d592351baed) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Styling] Migrate layout formatting for articles to a centralized renderer stylesheet and adjust how elements are centered on the page.

-   [#4429](https://github.com/Khan/perseus/pull/4429) [`ced3262`](https://github.com/Khan/perseus/commit/ced3262bd5fbb41d2979522d87497e45916009d4) Thanks [@benchristel](https://github.com/benchristel)! - Internal: deleted unused code.

-   [#4427](https://github.com/Khan/perseus/pull/4427) [`c184cc1`](https://github.com/Khan/perseus/commit/c184cc18dd632ea0e0a1e9543a5900881bdc1cab) Thanks [@benchristel](https://github.com/benchristel)! - Internal: deleted unused code, and moved test data out of production files.

-   [#4440](https://github.com/Khan/perseus/pull/4440) [`73ebfad`](https://github.com/Khan/perseus/commit/73ebfadd6a1aad433d42eec133acf81d950f8910) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Update peer/dev dependencies from frontend

-   [#4321](https://github.com/Khan/perseus/pull/4321) [`8d621d5`](https://github.com/Khan/perseus/commit/8d621d5be504f9253064b1f21fe3d3a1270845be) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Build packages with Vite (Rolldown and Oxc) instead of Rollup and SWC. Packages now import `react/jsx-runtime` and `react-dom/client` from their React peer dependencies instead of bundling copies. CSS is now built for Chrome 144 and Safari 16.6, which expands nested rules so they apply in Safari versions before 17.2.

-   Updated dependencies [[`7e34ae2`](https://github.com/Khan/perseus/commit/7e34ae28f3ab30981d36798780241bedc32eadb1), [`2153e64`](https://github.com/Khan/perseus/commit/2153e645f949c5bb156dc534e0ebd7b8850ec00b), [`30e081d`](https://github.com/Khan/perseus/commit/30e081d2cf5c9cd180b336c3270aad18f507a25e), [`8fce9ef`](https://github.com/Khan/perseus/commit/8fce9ef1fa6fe741ff131116a0f04372c1ebbdfa), [`7e34ae2`](https://github.com/Khan/perseus/commit/7e34ae28f3ab30981d36798780241bedc32eadb1), [`f90356d`](https://github.com/Khan/perseus/commit/f90356db97c66278c6391f1c99a57d592351baed), [`f77aa0e`](https://github.com/Khan/perseus/commit/f77aa0eb74afca6d2b815555db675c3d0e48ea77), [`ced3262`](https://github.com/Khan/perseus/commit/ced3262bd5fbb41d2979522d87497e45916009d4), [`c184cc1`](https://github.com/Khan/perseus/commit/c184cc18dd632ea0e0a1e9543a5900881bdc1cab), [`73ebfad`](https://github.com/Khan/perseus/commit/73ebfadd6a1aad433d42eec133acf81d950f8910), [`8d621d5`](https://github.com/Khan/perseus/commit/8d621d5be504f9253064b1f21fe3d3a1270845be)]:
    -   @khanacademy/perseus-core@42.0.2
    -   @khanacademy/perseus-score@9.0.10
    -   @khanacademy/perseus-linter@7.0.0
    -   @khanacademy/kas@3.1.0
    -   @khanacademy/math-input@30.1.4
    -   @khanacademy/keypad-context@6.0.9
    -   @khanacademy/kmath@3.1.2
    -   @khanacademy/perseus-utils@3.0.2
    -   @khanacademy/pure-markdown@3.1.1
    -   @khanacademy/simple-markdown@4.0.2

## 92.1.0

### Minor Changes

-   [#4369](https://github.com/Khan/perseus/pull/4369) [`e31cb71`](https://github.com/Khan/perseus/commit/e31cb71241854670efe12d058489d735dda48aed) Thanks [@handeyeco](https://github.com/handeyeco)! - Add new feature flag: dnd-widget-sorter. Behind it is a new implementation of the Sorter widget using dnd-kit.

### Patch Changes

-   [#4413](https://github.com/Khan/perseus/pull/4413) [`0187197`](https://github.com/Khan/perseus/commit/0187197cb8d310301609643de4e63b7fc289fca1) Thanks [@benchristel](https://github.com/benchristel)! - Delete references to the `.paragraph` CSS class, which is now unused.

-   [#4406](https://github.com/Khan/perseus/pull/4406) [`bdfa518`](https://github.com/Khan/perseus/commit/bdfa51839c85a8869f58f96a6ca980a17e6428a3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: ButtonGroup is now generic over the type of its button values, so `onChange` receives a typed value instead of `any`

-   [#4404](https://github.com/Khan/perseus/pull/4404) [`46de488`](https://github.com/Khan/perseus/commit/46de488f6a0f765a127c1921bc13c5c36e4f4471) Thanks [@benchristel](https://github.com/benchristel)! - Internal: clarified comments

-   Updated dependencies [[`e31cb71`](https://github.com/Khan/perseus/commit/e31cb71241854670efe12d058489d735dda48aed), [`1b2519f`](https://github.com/Khan/perseus/commit/1b2519ff904a2e7a8d917bc5cce448c213e12890), [`d12619d`](https://github.com/Khan/perseus/commit/d12619d59d1b368ac1a4d651a2b12e36e4ff4ac6)]:
    -   @khanacademy/perseus-core@42.0.1
    -   @khanacademy/perseus-linter@6.2.0
    -   @khanacademy/pure-markdown@3.1.0
    -   @khanacademy/keypad-context@6.0.8
    -   @khanacademy/kmath@3.1.1
    -   @khanacademy/math-input@30.1.3
    -   @khanacademy/perseus-score@9.0.9

## 92.0.2

### Patch Changes

-   [#4403](https://github.com/Khan/perseus/pull/4403) [`9c48aaa`](https://github.com/Khan/perseus/commit/9c48aaacedc824d06434e645c27e9e2e6fc2df19) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: Previously, `<p>` elements created by the Renderer didn't have React keys. Now they do..

## 92.0.1

### Patch Changes

-   [#4310](https://github.com/Khan/perseus/pull/4310) [`ef74f9e`](https://github.com/Khan/perseus/commit/ef74f9e88cdf82af0690bf8a8191d713c54f45cd) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group a11y] Update invalid string copy

-   [#4390](https://github.com/Khan/perseus/pull/4390) [`71349cd`](https://github.com/Khan/perseus/commit/71349cd6bae041d6986f012c8c4c209c2f837695) Thanks [@benchristel](https://github.com/benchristel)! - Remove feature flag for markdown renderer and consolidate associated stylesheets

## 92.0.0

### Major Changes

-   [#4350](https://github.com/Khan/perseus/pull/4350) [`574a740`](https://github.com/Khan/perseus/commit/574a7401b35398433ba1cd49aa1f108ed0acbca2) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Treat removed widget types like any other widget type Perseus doesn't implement. There is no longer a `deprecated-standin` widget: for any widget type without a registered implementation, the renderer shows a notice (and logs the type and widget ID), the editor shows a fallback editor that keeps the widget's options, and scoring skips the widget.

    Breaking changes:

    -   `@khanacademy/perseus`: removed `Widgets.replaceWidget`, `replaceDeprecatedWidgets`, `registerEditors`, `getEditor`, `replaceEditor` and `replaceDeprecatedEditors`. The `deprecatedStandin` string is now `unsupportedWidget`.
    -   `@khanacademy/perseus-core`: removed `DeprecatedStandinWidget` and the deprecated widget types from `PerseusWidgetTypes`, and the `deprecated-standin` widget logic is gone. The parser now accepts removed widget types the same way as any unknown type, with any options.
    -   `@khanacademy/perseus-editor`: no longer re-exports `widgets` from `@khanacademy/perseus`.

### Minor Changes

-   [#4384](https://github.com/Khan/perseus/pull/4384) [`679dedd`](https://github.com/Khan/perseus/commit/679dedd258d6c16654527c466c9e4b77488dbf76) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add types to the RangeInput component.

-   [#4379](https://github.com/Khan/perseus/pull/4379) [`2a931f0`](https://github.com/Khan/perseus/commit/2a931f0e9b28d5ab83822e01c1cc3bb1dadc3225) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Make the NumberInput component typesafe.

### Patch Changes

-   [#4193](https://github.com/Khan/perseus/pull/4193) [`eda7ea8`](https://github.com/Khan/perseus/commit/eda7ea8685ab73274101844a6183904df53b0238) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating snapshots to contain CSS information.

-   [#4374](https://github.com/Khan/perseus/pull/4374) [`0c44951`](https://github.com/Khan/perseus/commit/0c44951edd1d95353cc55b9e551bad26e727fc7f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Dispatch `perseus:widget:unsupported` analytics event when encountering an unsupported widget

-   [#4381](https://github.com/Khan/perseus/pull/4381) [`b9604ec`](https://github.com/Khan/perseus/commit/b9604ec7b516de9c963f53c703190d83ead7f1ed) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Categorizer widget had incorrect row height in mobile views

-   [#4388](https://github.com/Khan/perseus/pull/4388) [`51932bc`](https://github.com/Khan/perseus/commit/51932bc05dbcd85fa3dd66d00085426f03e17b2b) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove _.forEach, _.random, _.toArray, and _.head from the code

-   [#4361](https://github.com/Khan/perseus/pull/4361) [`e2106e2`](https://github.com/Khan/perseus/commit/e2106e284655cc9ab74123818a08600cc044242a) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: responsive markdown images (which are rendered using `<div>`s) are no longer wrapped in `<p>` tags. This caused an invalid DOM nesting error.

-   Updated dependencies [[`574a740`](https://github.com/Khan/perseus/commit/574a7401b35398433ba1cd49aa1f108ed0acbca2), [`eda7ea8`](https://github.com/Khan/perseus/commit/eda7ea8685ab73274101844a6183904df53b0238), [`0c44951`](https://github.com/Khan/perseus/commit/0c44951edd1d95353cc55b9e551bad26e727fc7f), [`2a931f0`](https://github.com/Khan/perseus/commit/2a931f0e9b28d5ab83822e01c1cc3bb1dadc3225), [`51932bc`](https://github.com/Khan/perseus/commit/51932bc05dbcd85fa3dd66d00085426f03e17b2b)]:
    -   @khanacademy/perseus-core@42.0.0
    -   @khanacademy/perseus-score@9.0.8
    -   @khanacademy/math-input@30.1.2
    -   @khanacademy/kmath@3.1.0
    -   @khanacademy/kas@3.0.2
    -   @khanacademy/keypad-context@6.0.7
    -   @khanacademy/perseus-linter@6.1.5

## 91.1.1

### Patch Changes

-   [#4262](https://github.com/Khan/perseus/pull/4262) [`2d8bbca`](https://github.com/Khan/perseus/commit/2d8bbca1b09a2be0721306773497fbbace8c826e) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Upgraded tooling - pnpm v12

-   [#4368](https://github.com/Khan/perseus/pull/4368) [`8a9b9b0`](https://github.com/Khan/perseus/commit/8a9b9b0d43a013c945d980ea1714b5b154246a41) Thanks [@beaesguerra](https://github.com/beaesguerra)! - Update Wonder Blocks dependencies (i18n strings for tabs, functional component refactors)

-   [#4376](https://github.com/Khan/perseus/pull/4376) [`4bae42b`](https://github.com/Khan/perseus/commit/4bae42bea39c8788188226c5c3654ae83647a5eb) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: dropdown widgets had a too-small font size when the `perseus-renderer-upgrade` feature flag was on. The font size has been fixed.

-   Updated dependencies [[`2d8bbca`](https://github.com/Khan/perseus/commit/2d8bbca1b09a2be0721306773497fbbace8c826e), [`8a9b9b0`](https://github.com/Khan/perseus/commit/8a9b9b0d43a013c945d980ea1714b5b154246a41)]:
    -   @khanacademy/kas@3.0.1
    -   @khanacademy/keypad-context@6.0.6
    -   @khanacademy/kmath@3.0.7
    -   @khanacademy/math-input@30.1.1
    -   @khanacademy/perseus-core@41.2.2
    -   @khanacademy/perseus-linter@6.1.4
    -   @khanacademy/perseus-score@9.0.7
    -   @khanacademy/perseus-utils@3.0.1
    -   @khanacademy/pure-markdown@3.0.1
    -   @khanacademy/simple-markdown@4.0.1

## 91.1.0

### Minor Changes

-   [#4292](https://github.com/Khan/perseus/pull/4292) [`cf403f3`](https://github.com/Khan/perseus/commit/cf403f3426dc2b36db48ecdb14c8f5c6c7df7203) Thanks [@handeyeco](https://github.com/handeyeco)! - Consume `isScorable` in NumericInput to mark inputs as `aria-required` when in the context of ServerItemRenderer and GradedGroup.

### Patch Changes

-   [#4358](https://github.com/Khan/perseus/pull/4358) [`0820d05`](https://github.com/Khan/perseus/commit/0820d05f39cb115c23b2ec43ab8204558f05653a) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group a11y] Wait a frame so Android/talkback announces Correct state

-   [#4357](https://github.com/Khan/perseus/pull/4357) [`ef8308b`](https://github.com/Khan/perseus/commit/ef8308b767f84b55d0c73c9c82040486a6649d13) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Extra space at top of articles

-   [#4338](https://github.com/Khan/perseus/pull/4338) [`aa883b6`](https://github.com/Khan/perseus/commit/aa883b652e999736627ccdbaf80b1c0aadcf77c6) Thanks [@handeyeco](https://github.com/handeyeco)! - Mark FreeResponse as required when in a scorable context

-   [#4362](https://github.com/Khan/perseus/pull/4362) [`da98ab1`](https://github.com/Khan/perseus/commit/da98ab194f8874569836f760c032a1930e323f77) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] | (a11y) | Add "required" SR text to Interactive Graph

-   [#4371](https://github.com/Khan/perseus/pull/4371) [`8458e06`](https://github.com/Khan/perseus/commit/8458e06dfabebd0cb1e7d417c2d425edcdba750c) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Markdown tables with image widgets had a bottom margin causing extra spacing

-   [#4347](https://github.com/Khan/perseus/pull/4347) [`dcffbc6`](https://github.com/Khan/perseus/commit/dcffbc6f32e296f263d5019ff189a4a16e6c7bcc) Thanks [@handeyeco](https://github.com/handeyeco)! - Add aria-required to Expression where appropriate

-   [#4367](https://github.com/Khan/perseus/pull/4367) [`2858e40`](https://github.com/Khan/perseus/commit/2858e40c4bfe9c7a2674f34a53e038250e086bbc) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Missing margin below Explanation widget when on a line by itself

-   Updated dependencies [[`cf403f3`](https://github.com/Khan/perseus/commit/cf403f3426dc2b36db48ecdb14c8f5c6c7df7203), [`f450f74`](https://github.com/Khan/perseus/commit/f450f74509e0e757ba73c3449bf66ceb654c7e0d)]:
    -   @khanacademy/math-input@30.1.0
    -   @khanacademy/perseus-core@41.2.1
    -   @khanacademy/keypad-context@6.0.5
    -   @khanacademy/kmath@3.0.6
    -   @khanacademy/perseus-linter@6.1.3
    -   @khanacademy/perseus-score@9.0.6

## 91.0.0

### Major Changes

-   [#4359](https://github.com/Khan/perseus/pull/4359) [`721c495`](https://github.com/Khan/perseus/commit/721c4951e8aa5e2034aaa0d9a01a397672a775b8) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove unused dynamic `getWidget()` function from `WidgetExports<T>`

### Patch Changes

-   [#4349](https://github.com/Khan/perseus/pull/4349) [`89a477b`](https://github.com/Khan/perseus/commit/89a477bfc510eafd65573ed92bbb31cca984d36d) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert MockAssetLoading widget to a functional component

-   [#4355](https://github.com/Khan/perseus/pull/4355) [`7f11f79`](https://github.com/Khan/perseus/commit/7f11f79706ba358bf6d884d1c147ff77c168917c) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug where inline markdown (e.g. in dropdown options) was incorrectly wrapped in a div element.

-   [#4352](https://github.com/Khan/perseus/pull/4352) [`962b3fe`](https://github.com/Khan/perseus/commit/962b3fe3e41184c0e44d530dbe2ee301ad0dbbbc) Thanks [@nishasy](https://github.com/nishasy)! - [Label Image] Create local Pill component instead of using deprecated WB Pill

-   [#4342](https://github.com/Khan/perseus/pull/4342) [`c1ad2d7`](https://github.com/Khan/perseus/commit/c1ad2d7e37a583ecc64c8a0d6d3a3561b2b9b804) Thanks [@nishasy](https://github.com/nishasy)! - [Dropdown] | (a11y) | Add aria-required to Dropdown

-   [#4330](https://github.com/Khan/perseus/pull/4330) [`0c210d9`](https://github.com/Khan/perseus/commit/0c210d90f5d653349fde675b66b5c9f267916bb8) Thanks [@nishasy](https://github.com/nishasy)! - [Label Image] | (a11y) | Add aria-required to Label Image

-   Updated dependencies [[`c7b27f6`](https://github.com/Khan/perseus/commit/c7b27f6ea6d51e3d06d48f7eb07fb0e69a42d1c4)]:
    -   @khanacademy/perseus-core@41.2.0
    -   @khanacademy/keypad-context@6.0.4
    -   @khanacademy/kmath@3.0.5
    -   @khanacademy/math-input@30.0.5
    -   @khanacademy/perseus-linter@6.1.2
    -   @khanacademy/perseus-score@9.0.5

## 90.2.0

### Minor Changes

-   [#4260](https://github.com/Khan/perseus/pull/4260) [`a36956f`](https://github.com/Khan/perseus/commit/a36956faf71532f640cb268fc29785bb8b59dbe2) Thanks [@benchristel](https://github.com/benchristel)! - Paragraphs are now correctly styled and use accessible `<p>` elements when the perseus-renderer-upgrade feature flag is on.

### Patch Changes

-   [#4339](https://github.com/Khan/perseus/pull/4339) [`7285d58`](https://github.com/Khan/perseus/commit/7285d58eb81ff71a8a0c6fd5d62d7082c3b8e0e1) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert the Mock widget (testing widget) to a functional component

-   Updated dependencies [[`1c610e4`](https://github.com/Khan/perseus/commit/1c610e4bd481bb5c5cb76801a3093b86c7068640)]:
    -   @khanacademy/perseus-core@41.1.0
    -   @khanacademy/keypad-context@6.0.3
    -   @khanacademy/kmath@3.0.4
    -   @khanacademy/math-input@30.0.4
    -   @khanacademy/perseus-linter@6.1.1
    -   @khanacademy/perseus-score@9.0.4

## 90.1.0

### Minor Changes

-   [#4257](https://github.com/Khan/perseus/pull/4257) [`0cdddbe`](https://github.com/Khan/perseus/commit/0cdddbe4b300e802ce502d6d191b3fd1674c57f3) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - updates explain button for graded group

### Patch Changes

-   [#4276](https://github.com/Khan/perseus/pull/4276) [`fb84fc6`](https://github.com/Khan/perseus/commit/fb84fc6a6d62d69d74692de31b35db04d699c11e) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group a11y] Announce correctness state when Check/Try Again button is pressed

-   [#4276](https://github.com/Khan/perseus/pull/4276) [`fb84fc6`](https://github.com/Khan/perseus/commit/fb84fc6a6d62d69d74692de31b35db04d699c11e) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group] | (DX) | Streamline "invalid" logic in Graded Group widget

-   [#4334](https://github.com/Khan/perseus/pull/4334) [`7eaf83b`](https://github.com/Khan/perseus/commit/7eaf83b740701e960fc6c99a7e32326ce60ec37c) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Adds required span when radio is required - exercises and gg

-   [#4315](https://github.com/Khan/perseus/pull/4315) [`2c1f469`](https://github.com/Khan/perseus/commit/2c1f4693c8f35fcca92319462fd4be4f76888cb4) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Fix focus after navigating to next question in graded group set

-   [#4331](https://github.com/Khan/perseus/pull/4331) [`b4d9f41`](https://github.com/Khan/perseus/commit/b4d9f41ab606e7c980eacfe3183d1e6ef64f12da) Thanks [@benchristel](https://github.com/benchristel)! - There was a bug where inline math was incorrectly wrapped in a `<div>` element when `inline: true` was passed to the Renderer and the `perseus-renderer-upgrade` feature flag was on. This has been fixed.

-   [#4325](https://github.com/Khan/perseus/pull/4325) [`e0dad22`](https://github.com/Khan/perseus/commit/e0dad2234fdd98388cee00abc2772fec18c58ed2) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group a11y] Fix KAC alignment issues in Graded Group answer bar

-   [#4232](https://github.com/Khan/perseus/pull/4232) [`d6995fd`](https://github.com/Khan/perseus/commit/d6995fd3d08526d5881d752ce31ecbe0475c6d13) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group] Consolidate mobile and desktop styles

-   Updated dependencies [[`0b744b8`](https://github.com/Khan/perseus/commit/0b744b812341c31a2b21f7294d1dc6e465b3ef6d)]:
    -   @khanacademy/perseus-linter@6.1.0

## 90.0.2

### Patch Changes

-   [#4323](https://github.com/Khan/perseus/pull/4323) [`320349f`](https://github.com/Khan/perseus/commit/320349fec03f44be8c9989097ccd7caed5411edf) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove the vestigial `clearfix` CSS class

-   [#4324](https://github.com/Khan/perseus/pull/4324) [`dad705c`](https://github.com/Khan/perseus/commit/dad705c9e4002211d0d4ce5cc7854586a3c2d354) Thanks [@jandrade](https://github.com/jandrade)! - Updates WB peer deps, including `@khanacademy/wonder-blocks-popover` 7.0.0, which is now built on `@khanacademy/wonder-blocks-floating`. Tests and snapshots are updated for the new Popover.

-   [#4329](https://github.com/Khan/perseus/pull/4329) [`e0c0fe5`](https://github.com/Khan/perseus/commit/e0c0fe5742b5e4a75611878a46358ef00aa5b6df) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert iFrame into a functional component

-   Updated dependencies [[`4da9528`](https://github.com/Khan/perseus/commit/4da95281f38eca305b8e82ea6a21ae60248a76b1), [`dad705c`](https://github.com/Khan/perseus/commit/dad705c9e4002211d0d4ce5cc7854586a3c2d354)]:
    -   @khanacademy/math-input@30.0.3

## 90.0.1

### Patch Changes

-   [#4309](https://github.com/Khan/perseus/pull/4309) [`2613f46`](https://github.com/Khan/perseus/commit/2613f468c669c8d5fe4636fd8387f57120185181) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert DeprecatedStandin to functional

-   [#4313](https://github.com/Khan/perseus/pull/4313) [`dcf68d6`](https://github.com/Khan/perseus/commit/dcf68d6f83d64574560b949cfa04ed965a00e979) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert FreeResponse to a functional component

-   [#4304](https://github.com/Khan/perseus/pull/4304) [`c3afabc`](https://github.com/Khan/perseus/commit/c3afabcef1903e8cb1fa0a57abbaea4c7d4f9548) Thanks [@nishasy](https://github.com/nishasy)! - Remove unused testdata file

-   [#4302](https://github.com/Khan/perseus/pull/4302) [`b50edb9`](https://github.com/Khan/perseus/commit/b50edb961335264c17acc1fe8176597b54796854) Thanks [@handeyeco](https://github.com/handeyeco)! - Stop serializing dependencies

-   [#4298](https://github.com/Khan/perseus/pull/4298) [`7512252`](https://github.com/Khan/perseus/commit/751225261589bd3877db9f3ea4237620cb712555) Thanks [@nishasy](https://github.com/nishasy)! - Clean up testdata, remove exports that are no longer needed

-   [#4312](https://github.com/Khan/perseus/pull/4312) [`b7087f8`](https://github.com/Khan/perseus/commit/b7087f8b69deb2c7f9e023f8d6a4d31cfe7d06b7) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: The Label Image widget now respects its `preferredPopoverDirection` setting. This was broken around March 5, 2026, when the Perseus parser started discarding unrecognized object properties.

-   Updated dependencies [[`999df5b`](https://github.com/Khan/perseus/commit/999df5bcd7958788e486b5cf72fb8fba1a612b1a), [`b50edb9`](https://github.com/Khan/perseus/commit/b50edb961335264c17acc1fe8176597b54796854), [`b7087f8`](https://github.com/Khan/perseus/commit/b7087f8b69deb2c7f9e023f8d6a4d31cfe7d06b7), [`97c15c4`](https://github.com/Khan/perseus/commit/97c15c4c4d951dc6ee05ad10cafb6ec0d08b3a51)]:
    -   @khanacademy/perseus-core@41.0.0
    -   @khanacademy/keypad-context@6.0.2
    -   @khanacademy/kmath@3.0.3
    -   @khanacademy/math-input@30.0.2
    -   @khanacademy/perseus-linter@6.0.3
    -   @khanacademy/perseus-score@9.0.3

## 90.0.0

### Major Changes

-   [#4285](https://github.com/Khan/perseus/pull/4285) [`a4372f8`](https://github.com/Khan/perseus/commit/a4372f860833f4954b32d007f26bbf8720c7db94) Thanks [@handeyeco](https://github.com/handeyeco)! - Revert ServerItemRenderer encapsulation (Perseus#4126)

### Patch Changes

-   [#4275](https://github.com/Khan/perseus/pull/4275) [`4608173`](https://github.com/Khan/perseus/commit/46081733b9995aa840286b16e82216e45e0a0be6) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - create new util for alignment, propagate through perseus and fix markdown so linter errors doesn't cause wrapping in preview

-   [#4295](https://github.com/Khan/perseus/pull/4295) [`f4ebbe8`](https://github.com/Khan/perseus/commit/f4ebbe83e76699e2d5446c8a1ace829f6e895263) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove ApiOptions.PropTypes which was unused

-   [#4291](https://github.com/Khan/perseus/pull/4291) [`460483d`](https://github.com/Khan/perseus/commit/460483d3ad269330fd9dae3d9198cabc6df16245) Thanks [@handeyeco](https://github.com/handeyeco)! - Add a new optional `isScorable` flag to Renderer, which is used by ServerItemRenderer and GradedGroup to mark inputs as `aria-required`.

-   Updated dependencies [[`4608173`](https://github.com/Khan/perseus/commit/46081733b9995aa840286b16e82216e45e0a0be6), [`460483d`](https://github.com/Khan/perseus/commit/460483d3ad269330fd9dae3d9198cabc6df16245), [`a4372f8`](https://github.com/Khan/perseus/commit/a4372f860833f4954b32d007f26bbf8720c7db94)]:
    -   @khanacademy/perseus-core@40.1.0
    -   @khanacademy/keypad-context@6.0.1
    -   @khanacademy/kmath@3.0.2
    -   @khanacademy/math-input@30.0.1
    -   @khanacademy/perseus-linter@6.0.2
    -   @khanacademy/perseus-score@9.0.2

## 89.0.0

### Major Changes

-   [#4126](https://github.com/Khan/perseus/pull/4126) [`bf02601`](https://github.com/Khan/perseus/commit/bf02601f17fc0c11844b0d077b60cafd2c8e1a37) Thanks [@handeyeco](https://github.com/handeyeco)! - Encapsulate ServerItemRenderer to only allow explicitly declared imperative APIS

### Patch Changes

-   [#4126](https://github.com/Khan/perseus/pull/4126) [`bf02601`](https://github.com/Khan/perseus/commit/bf02601f17fc0c11844b0d077b60cafd2c8e1a37) Thanks [@handeyeco](https://github.com/handeyeco)! - Change KeypadContext API so that rather than exposing a raw `renderer` we abstract functionality behind `blurRenderer`

-   Updated dependencies [[`bf02601`](https://github.com/Khan/perseus/commit/bf02601f17fc0c11844b0d077b60cafd2c8e1a37), [`bf02601`](https://github.com/Khan/perseus/commit/bf02601f17fc0c11844b0d077b60cafd2c8e1a37)]:
    -   @khanacademy/perseus-core@40.0.1
    -   @khanacademy/keypad-context@6.0.0
    -   @khanacademy/math-input@30.0.0
    -   @khanacademy/kmath@3.0.1
    -   @khanacademy/perseus-linter@6.0.1
    -   @khanacademy/perseus-score@9.0.1

## 88.0.0

### Major Changes

-   [#4242](https://github.com/Khan/perseus/pull/4242) [`324add8`](https://github.com/Khan/perseus/commit/324add8b5e2cf5752fd3bee882caffbcbd84238c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Ship ES modules only. Every package now declares `"type": "module"`, drops
    the legacy `main` and `module` fields, and no longer offers a `require`
    condition, so `require()` of a
    package or any of its sub-paths fails at resolution time. Bundles moved from
    `dist/es/*.js` to `dist/*.js`.

    `import` specifiers are unchanged — `@khanacademy/perseus`,
    `@khanacademy/perseus/strings`, `@khanacademy/perseus/styles.css` and the rest
    all still resolve. CJS consumers need to either move to `import`, or use a
    dynamic `await import()` from an async context.

### Patch Changes

-   [#4273](https://github.com/Khan/perseus/pull/4273) [`7d7705a`](https://github.com/Khan/perseus/commit/7d7705a43b13dd31ca52cf331c1cc04a9eed3fcc) Thanks [@beaesguerra](https://github.com/beaesguerra)! - Update WB dependencies

-   Updated dependencies [[`324add8`](https://github.com/Khan/perseus/commit/324add8b5e2cf5752fd3bee882caffbcbd84238c), [`7d7705a`](https://github.com/Khan/perseus/commit/7d7705a43b13dd31ca52cf331c1cc04a9eed3fcc)]:
    -   @khanacademy/kas@3.0.0
    -   @khanacademy/keypad-context@5.0.0
    -   @khanacademy/kmath@3.0.0
    -   @khanacademy/math-input@29.0.0
    -   @khanacademy/perseus-core@40.0.0
    -   @khanacademy/perseus-linter@6.0.0
    -   @khanacademy/perseus-score@9.0.0
    -   @khanacademy/perseus-utils@3.0.0
    -   @khanacademy/pure-markdown@3.0.0
    -   @khanacademy/simple-markdown@4.0.0

## 87.3.0

### Minor Changes

-   [#4220](https://github.com/Khan/perseus/pull/4220) [`82c5bd1`](https://github.com/Khan/perseus/commit/82c5bd1167b98f894436b9de4ea4621e245fab76) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Replaces Sorter with Deprecated Stand in when cards > 10

### Patch Changes

-   [#4274](https://github.com/Khan/perseus/pull/4274) [`188c0bf`](https://github.com/Khan/perseus/commit/188c0bf711c16f0d7ef4aa98d7cecf3bc82cf471) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: Inline Renderers no longer break up text into separate elements at punctuation marks when the `perseus-renderer-upgrade` feature flag is on. The previous buggy behavior confused screenreaders, especially in cases where words contained an apostrophe. E.g. `"don't"` would become something like `<span>don</span><span>'t</span>`.

-   [#4196](https://github.com/Khan/perseus/pull/4196) [`e86d317`](https://github.com/Khan/perseus/commit/e86d317c25e791739ff7c9cae6cbb1c0331cfd3d) Thanks [@nishasy](https://github.com/nishasy)! - [Sorter] Render horizontal sorters as vertical if they have too many cards

-   Updated dependencies [[`82c5bd1`](https://github.com/Khan/perseus/commit/82c5bd1167b98f894436b9de4ea4621e245fab76), [`e86d317`](https://github.com/Khan/perseus/commit/e86d317c25e791739ff7c9cae6cbb1c0331cfd3d)]:
    -   @khanacademy/perseus-score@8.13.0
    -   @khanacademy/perseus-core@39.2.3
    -   @khanacademy/keypad-context@4.0.1
    -   @khanacademy/kmath@2.4.54
    -   @khanacademy/math-input@28.0.1
    -   @khanacademy/perseus-linter@5.4.4

## 87.2.2

### Patch Changes

-   [#4133](https://github.com/Khan/perseus/pull/4133) [`54959a3`](https://github.com/Khan/perseus/commit/54959a308d6bd9cc41fbb06feb6dbb7029d5371b) Thanks [@handeyeco](https://github.com/handeyeco)! - Change KeypadContext API so that rather than exposing a raw `renderer` we abstract functionality behind `blurRenderer`

-   Updated dependencies [[`6b422ce`](https://github.com/Khan/perseus/commit/6b422ce7aeb04b9928fd21dabf42d2edbe048886), [`54959a3`](https://github.com/Khan/perseus/commit/54959a308d6bd9cc41fbb06feb6dbb7029d5371b)]:
    -   @khanacademy/perseus-core@39.2.2
    -   @khanacademy/keypad-context@4.0.0
    -   @khanacademy/math-input@28.0.0
    -   @khanacademy/kmath@2.4.53
    -   @khanacademy/perseus-linter@5.4.3
    -   @khanacademy/perseus-score@8.12.26

## 87.2.1

### Patch Changes

-   [#4167](https://github.com/Khan/perseus/pull/4167) [`b718fbc`](https://github.com/Khan/perseus/commit/b718fbc8ff3f3588cbc113cd7d45de0b207bd660) Thanks [@Myranae](https://github.com/Myranae)! - Internal color cleanup. The only visible change is that the shadow under the mobile keypad's cursor handle may appear very slightly darker.

-   [#4235](https://github.com/Khan/perseus/pull/4235) [`7929ab8`](https://github.com/Khan/perseus/commit/7929ab847c9e4a36da08da51c22619bc2bae123a) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove deprecated `serialize()` methods from hint editors.

-   Updated dependencies [[`b718fbc`](https://github.com/Khan/perseus/commit/b718fbc8ff3f3588cbc113cd7d45de0b207bd660), [`284ac95`](https://github.com/Khan/perseus/commit/284ac95dce32e3d3ddbe2287106ad253b16ffadb)]:
    -   @khanacademy/math-input@27.0.17
    -   @khanacademy/perseus-core@39.2.1
    -   @khanacademy/keypad-context@3.2.93
    -   @khanacademy/kmath@2.4.52
    -   @khanacademy/perseus-linter@5.4.2
    -   @khanacademy/perseus-score@8.12.25

## 87.2.0

### Minor Changes

-   [#4208](https://github.com/Khan/perseus/pull/4208) [`9f6043b`](https://github.com/Khan/perseus/commit/9f6043b0c8230c353304c7455f70d5e4724c4659) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add a placeholder Fill in the Blank content editor behind a feature flag

-   [#4203](https://github.com/Khan/perseus/pull/4203) [`834d458`](https://github.com/Khan/perseus/commit/834d458ee5aee90ad705b81dc1323c417854d0ac) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Register the Fill in the Blank widget with a placeholder render- [#4203](https://github.com/Khan/perseus/issues/4203)

-   [#4181](https://github.com/Khan/perseus/pull/4181) [`995aa68`](https://github.com/Khan/perseus/commit/995aa68d04bdc95f7b463406d797ed6a24107cad) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add the new Fill in the Blank widget's schema and logic to perseus-core

### Patch Changes

-   [#4227](https://github.com/Khan/perseus/pull/4227) [`c927205`](https://github.com/Khan/perseus/commit/c9272053e926d8c78f2b07c64855ec6a27674839) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dependencies

-   Updated dependencies [[`e114416`](https://github.com/Khan/perseus/commit/e11441600e2b4c9efe6ec008d387ee245f11470d), [`995aa68`](https://github.com/Khan/perseus/commit/995aa68d04bdc95f7b463406d797ed6a24107cad), [`c927205`](https://github.com/Khan/perseus/commit/c9272053e926d8c78f2b07c64855ec6a27674839)]:
    -   @khanacademy/perseus-linter@5.4.1
    -   @khanacademy/perseus-core@39.2.0
    -   @khanacademy/math-input@27.0.16
    -   @khanacademy/keypad-context@3.2.92
    -   @khanacademy/kmath@2.4.51
    -   @khanacademy/perseus-score@8.12.24

## 87.1.4

### Patch Changes

-   [#4210](https://github.com/Khan/perseus/pull/4210) [`3c0fe3a`](https://github.com/Khan/perseus/commit/3c0fe3a57b4e1d2a77a894848ec3884ce444355c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove the unused `zoomToFullSizeOnMobile` prop from `SvgImage`

-   [#4219](https://github.com/Khan/perseus/pull/4219) [`43887dc`](https://github.com/Khan/perseus/commit/43887dc4b4ca3133b00e78db16810249c70ce66c) Thanks [@jandrade](https://github.com/jandrade)! - Bumps Wonder Blocks dependencies: IconButton now requires aria-label (major), Accordion, Clickable and Link improvments

-   Updated dependencies [[`43887dc`](https://github.com/Khan/perseus/commit/43887dc4b4ca3133b00e78db16810249c70ce66c)]:
    -   @khanacademy/math-input@27.0.15

## 87.1.3

### Patch Changes

-   [#4206](https://github.com/Khan/perseus/pull/4206) [`c2a9d3e`](https://github.com/Khan/perseus/commit/c2a9d3ea577927464c53b0e027d707d41c06f78e) Thanks [@jandrade](https://github.com/jandrade)! - Updates the DnD component to use a valid WB lineHeight token

-   [#4200](https://github.com/Khan/perseus/pull/4200) [`22dc543`](https://github.com/Khan/perseus/commit/22dc5433c41fa04ebe4a718804aaec1ee7201e6a) Thanks [@nishasy](https://github.com/nishasy)! - Fix tooltips getting cut off in the editor preview

-   [#4206](https://github.com/Khan/perseus/pull/4206) [`c2a9d3e`](https://github.com/Khan/perseus/commit/c2a9d3ea577927464c53b0e027d707d41c06f78e) Thanks [@jandrade](https://github.com/jandrade)! - Updates WB peer deps

-   Updated dependencies [[`c2a9d3e`](https://github.com/Khan/perseus/commit/c2a9d3ea577927464c53b0e027d707d41c06f78e), [`dc12384`](https://github.com/Khan/perseus/commit/dc123845614fae331d8517a524212fc1dbbe110f)]:
    -   @khanacademy/math-input@27.0.14
    -   @khanacademy/perseus-linter@5.4.0
    -   @khanacademy/perseus-core@39.1.0
    -   @khanacademy/keypad-context@3.2.91
    -   @khanacademy/kmath@2.4.50
    -   @khanacademy/perseus-score@8.12.23

## 87.1.2

### Patch Changes

-   [#4183](https://github.com/Khan/perseus/pull/4183) [`724a9cc`](https://github.com/Khan/perseus/commit/724a9ccf02d007a0667ea0cc4feb7782c45773f3) Thanks [@nishasy](https://github.com/nishasy)! - Editor tooltip and spacing improvements

-   Updated dependencies [[`cf56830`](https://github.com/Khan/perseus/commit/cf568308a7ac5601af0afbc386832000c7f8cae5)]:
    -   @khanacademy/perseus-core@39.0.0
    -   @khanacademy/keypad-context@3.2.90
    -   @khanacademy/kmath@2.4.49
    -   @khanacademy/math-input@27.0.13
    -   @khanacademy/perseus-linter@5.3.1
    -   @khanacademy/perseus-score@8.12.22

## 87.1.1

### Patch Changes

-   [#4182](https://github.com/Khan/perseus/pull/4182) [`a662363`](https://github.com/Khan/perseus/commit/a662363657d468018de72ea8881720d34474276e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Temporarily replace Mafs' `vec.midpoint()` with our own `line.midpoint()` to guard against a bug. Mafs' implementation of `midpoint()` returns `[NaN, NaN]` given two equal points.

## 87.1.0

### Minor Changes

-   [#4099](https://github.com/Khan/perseus/pull/4099) [`ab04653`](https://github.com/Khan/perseus/commit/ab046532548311a90897ff9669357cf2757956b8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add AnswerTile component for the Drag-and-Drop widget family

-   [#4128](https://github.com/Khan/perseus/pull/4128) [`1fd9c1b`](https://github.com/Khan/perseus/commit/1fd9c1b9c9ff07b47d11a12bf05e360ace63c3a3) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Hook the shared Drag-and-Drop components up to dnd-kit and add the layer the widgets build on: the placement model, the move and clear actions with their announcements and focus handling, and the widest-tile measurement.

-   [#4091](https://github.com/Khan/perseus/pull/4091) [`09afc4e`](https://github.com/Khan/perseus/commit/09afc4edc3c2bc20f81496841707fdce6b4d52b7) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add DndActionMenu component for the Drag-and-Drop widget family

### Patch Changes

-   [#4186](https://github.com/Khan/perseus/pull/4186) [`e7948d2`](https://github.com/Khan/perseus/commit/e7948d21dac9d38cac27d67b139d34a71152b59c) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

-   [#4184](https://github.com/Khan/perseus/pull/4184) [`8b12a98`](https://github.com/Khan/perseus/commit/8b12a985e0be7b30af0d18e80107d54fb306a4cc) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Memoize the i18n context provider values so consumers no longer re-render whenever the provider's parent renders

-   [#4148](https://github.com/Khan/perseus/pull/4148) [`a2e65fc`](https://github.com/Khan/perseus/commit/a2e65fce39b054b27bee12f31cacf0abe75f0e08) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Swap `withDependencies` HOC for `useDependencies` hook in several widgets.

-   [#4185](https://github.com/Khan/perseus/pull/4185) [`8b20d02`](https://github.com/Khan/perseus/commit/8b20d021e0a0ca7c97da148658a6aad25ca34ecf) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Fix `SvgImage` re-running `loadResources` (and calling `setState` during React's commit phase) on every update while a labeled SVG's image was still loading, which could trip React's "Maximum update depth exceeded" limit

-   Updated dependencies [[`e7948d2`](https://github.com/Khan/perseus/commit/e7948d21dac9d38cac27d67b139d34a71152b59c), [`8b12a98`](https://github.com/Khan/perseus/commit/8b12a985e0be7b30af0d18e80107d54fb306a4cc)]:
    -   @khanacademy/math-input@27.0.12

## 87.0.0

### Major Changes

-   [#4166](https://github.com/Khan/perseus/pull/4166) [`d81fe78`](https://github.com/Khan/perseus/commit/d81fe78cd5d9e34fafe9e3b07f4e9f45fd0c4860) Thanks [@Myranae](https://github.com/Myranae)! - Fixes a console error that appeared when re-clicking the already-selected function type in the Grapher widget by removing ButtonGroup's `allowEmpty` prop — clicking the selected button no longer calls `onChange`.

### Patch Changes

-   [#4175](https://github.com/Khan/perseus/pull/4175) [`5b6df58`](https://github.com/Khan/perseus/commit/5b6df580cba775fe3321262f4c8513e5160baccb) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Graded Group Set widget is now a functional component.

-   [#4173](https://github.com/Khan/perseus/pull/4173) [`3a503f8`](https://github.com/Khan/perseus/commit/3a503f815f766924dfcdfaa37f7d74a26e3c8da1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Graded Group widget is now a functional component

-   [#4104](https://github.com/Khan/perseus/pull/4104) [`147d2f6`](https://github.com/Khan/perseus/commit/147d2f6c48eec7dc3eee8fbc93edc420a5a976fc) Thanks [@maddy531](https://github.com/maddy531)! - Pass LTR-facing directional icons and let PhosphorIcon mirror them in RTL, opting the graph-editor's absolute-axis arrows out.

-   Updated dependencies [[`8fe153e`](https://github.com/Khan/perseus/commit/8fe153ebde6a97f8500e21cf1410e6cf9cabae7d), [`b9df1a4`](https://github.com/Khan/perseus/commit/b9df1a4bb9ef2d0b2cc1ac2a3e648396bce4fb05)]:
    -   @khanacademy/perseus-linter@5.3.0

## 86.0.1

### Patch Changes

-   [#4169](https://github.com/Khan/perseus/pull/4169) [`44ca8c9`](https://github.com/Khan/perseus/commit/44ca8c92e03609e3d665cbb7bee3d86086ad7553) Thanks [@benchristel](https://github.com/benchristel)! - The editor preview for the Image widget now displays the correct colors for Graphie labels when the dark mode preview is toggled on.

-   [#4169](https://github.com/Khan/perseus/pull/4169) [`44ca8c9`](https://github.com/Khan/perseus/commit/44ca8c92e03609e3d665cbb7bee3d86086ad7553) Thanks [@benchristel](https://github.com/benchristel)! - Bugfix: Graphie labels with no `style` property no longer crash the Renderer.

## 86.0.0

### Major Changes

-   [#4164](https://github.com/Khan/perseus/pull/4164) [`c0345f1`](https://github.com/Khan/perseus/commit/c0345f1f9f151914110d47fdf5b1f811d4cbbff3) Thanks [@benchristel](https://github.com/benchristel)! - The temporary `wb-themed-math` class has been removed. Clients must now use `@khanacademy/mathjax-renderer` 3.2.0 or later with Perseus.

-   [#4165](https://github.com/Khan/perseus/pull/4165) [`771abcc`](https://github.com/Khan/perseus/commit/771abcc097cd95ce83ea0e478f87836f9227312c) Thanks [@handeyeco](https://github.com/handeyeco)! - Add a required `seed` prop to ArticleRenderer to make sure things shuffle correctly.

### Patch Changes

-   [#4154](https://github.com/Khan/perseus/pull/4154) [`d8a833c`](https://github.com/Khan/perseus/commit/d8a833cf55776966ca63c6cd8d78d4949abf7f83) Thanks [@Myranae](https://github.com/Myranae)! - Removes unused color constants and unused interactive graph code. No visible changes to exercises or articles; if your code imports rarely-used entries from Perseus's `KhanColors`, some are no longer available.

-   [#4146](https://github.com/Khan/perseus/pull/4146) [`bc99235`](https://github.com/Khan/perseus/commit/bc99235dae2e89da7bc8dd04704fcf89e468c073) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove `shouldComponentUpdate` methods that just check shallow equality of props and state

-   [#4158](https://github.com/Khan/perseus/pull/4158) [`1f6424a`](https://github.com/Khan/perseus/commit/1f6424a4a34123a1e9609ae8499ac6e8138c589d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Adding new dnd-widget-fitb flag

-   [#4153](https://github.com/Khan/perseus/pull/4153) [`53a77dd`](https://github.com/Khan/perseus/commit/53a77ddca87eea74e6fd544e44f7b8c8a24fed4e) Thanks [@Myranae](https://github.com/Myranae)! - Interactive graph shadows and a few remaining colors now follow the Khan Academy theme, including dark mode

-   [#4156](https://github.com/Khan/perseus/pull/4156) [`a732531`](https://github.com/Khan/perseus/commit/a732531a3a653f7fdc668c61ee1a699e789aa168) Thanks [@Myranae](https://github.com/Myranae)! - Converts the last hardcoded white/off-white colors in the shared responsive input and radio styles to theme-aware semantic color tokens. No visible changes to exercises or articles.

-   [#4157](https://github.com/Khan/perseus/pull/4157) [`afcc17c`](https://github.com/Khan/perseus/commit/afcc17c844f0f08f9704042a79eb3d458ea01224) Thanks [@Myranae](https://github.com/Myranae)! - The multi-select button group (used when authoring Grapher widgets with multiple function types) now shares the single-select button group's theme-aware colors.

-   [#4161](https://github.com/Khan/perseus/pull/4161) [`510351d`](https://github.com/Khan/perseus/commit/510351ddd9e3637b4191656a81c6bc599b89c1b4) Thanks [@benchristel](https://github.com/benchristel)! - Graphie labels now render in colors from the Wonder Blocks theme. We use the WB learning.math.foreground color that best matches the authored color.

-   Updated dependencies [[`1f6424a`](https://github.com/Khan/perseus/commit/1f6424a4a34123a1e9609ae8499ac6e8138c589d)]:
    -   @khanacademy/perseus-core@38.1.1
    -   @khanacademy/keypad-context@3.2.89
    -   @khanacademy/kmath@2.4.48
    -   @khanacademy/math-input@27.0.11
    -   @khanacademy/perseus-linter@5.2.2
    -   @khanacademy/perseus-score@8.12.21

## 85.2.0

### Minor Changes

-   [#4094](https://github.com/Khan/perseus/pull/4094) [`68e3230`](https://github.com/Khan/perseus/commit/68e32306819a52d9d2ade1f11a3b5f9f4167c9e3) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Renames item extras editor to item editor; adds extras editor to graded group

### Patch Changes

-   [#4145](https://github.com/Khan/perseus/pull/4145) [`f72a2d9`](https://github.com/Khan/perseus/commit/f72a2d970e0c53e63b9bf85384e7952bcd751149) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `widgetName` from editors and refactor how we register widget editors so it doesn't depend on `widgetName`

-   Updated dependencies [[`68e3230`](https://github.com/Khan/perseus/commit/68e32306819a52d9d2ade1f11a3b5f9f4167c9e3)]:
    -   @khanacademy/perseus-core@38.1.0
    -   @khanacademy/keypad-context@3.2.88
    -   @khanacademy/kmath@2.4.47
    -   @khanacademy/math-input@27.0.10
    -   @khanacademy/perseus-linter@5.2.1
    -   @khanacademy/perseus-score@8.12.20

## 85.1.3

### Patch Changes

-   Updated dependencies [[`09e969b`](https://github.com/Khan/perseus/commit/09e969b51ddfcaad917b9886f4e4a18827c394cf)]:
    -   @khanacademy/math-input@27.0.9

## 85.1.2

### Patch Changes

-   Updated dependencies [[`4670fbe`](https://github.com/Khan/perseus/commit/4670fbe5129d7903ffa7304ed14f0fa4e61c0572)]:
    -   @khanacademy/math-input@27.0.8

## 85.1.1

### Patch Changes

-   [#4130](https://github.com/Khan/perseus/pull/4130) [`92dbc50`](https://github.com/Khan/perseus/commit/92dbc504f89af312f00c1827600e5173bcbdd27e) Thanks [@Myranae](https://github.com/Myranae)! - Align Expression and Keypad with design (updates styles to tokens and updates interactions)

-   Updated dependencies [[`6136694`](https://github.com/Khan/perseus/commit/61366941590e0134bcf796eda4979cda83bc1f6b), [`92dbc50`](https://github.com/Khan/perseus/commit/92dbc504f89af312f00c1827600e5173bcbdd27e)]:
    -   @khanacademy/perseus-linter@5.2.0
    -   @khanacademy/perseus-core@38.0.1
    -   @khanacademy/math-input@27.0.7
    -   @khanacademy/keypad-context@3.2.87
    -   @khanacademy/kmath@2.4.46
    -   @khanacademy/perseus-score@8.12.19

## 85.1.0

### Minor Changes

-   [#4131](https://github.com/Khan/perseus/pull/4131) [`89dc8c5`](https://github.com/Khan/perseus/commit/89dc8c5402c7a6e0649b612328e086e4ec3ffe83) Thanks [@benchristel](https://github.com/benchristel)! - Clients can now set a `wb-themed-math` CSS class on the `framework-perseus` element to opt into Wonder Blocks math styling. Clients should upgrade to `@khanacademy/mathjax-renderer` 3.2.0 at the same time, and should not use 3.2.0 without enabling `wb-themed-math`.

-   [#4109](https://github.com/Khan/perseus/pull/4109) [`5cd912a`](https://github.com/Khan/perseus/commit/5cd912a062767fc9b0567d7f2a0ea9847778b9c3) Thanks [@benchristel](https://github.com/benchristel)! - The style of the interactive points on Plotter's line plots has been updated. The points now have a colored "halo" that follows the theme, similar to Interactive Graph's points.

### Patch Changes

-   [#4118](https://github.com/Khan/perseus/pull/4118) [`d06c9ec`](https://github.com/Khan/perseus/commit/d06c9ecce4e62079e94870d17506ae92e016f0f6) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove Perseus*Rubric and Perseus*ValidationData types in favor of Perseus*WidgetOptions and *PublicWidgetOptions

-   [#4127](https://github.com/Khan/perseus/pull/4127) [`f790d81`](https://github.com/Khan/perseus/commit/f790d8144427d00840337d1b8e96576ed293d428) Thanks [@handeyeco](https://github.com/handeyeco)! - Replace some uses of underscore with native alternatives

-   [#4111](https://github.com/Khan/perseus/pull/4111) [`8de668d`](https://github.com/Khan/perseus/commit/8de668d35df6f5b59c328357c3beec8e0befe699) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The Explanation widget is now a functional component.

-   [#4129](https://github.com/Khan/perseus/pull/4129) [`d64e137`](https://github.com/Khan/perseus/commit/d64e137fb18c39b203a05f615bd6066ce66144ca) Thanks [@Myranae](https://github.com/Myranae)! - Fix contrast of Expression's open keypad button in Dark Mode

-   [#4114](https://github.com/Khan/perseus/pull/4114) [`20d11be`](https://github.com/Khan/perseus/commit/20d11be077ad6df8053a77759b97ffab1b3d535f) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove *DefaultWidgetOptions and use Perseus*WidgetOptions instead

-   [#4113](https://github.com/Khan/perseus/pull/4113) [`7658e1c`](https://github.com/Khan/perseus/commit/7658e1c26ae24692faecc164311c138d00cb42f4) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio Widget] Adjust focus/hover indicator to display better in Dark Mode

-   [#4120](https://github.com/Khan/perseus/pull/4120) [`a992f0b`](https://github.com/Khan/perseus/commit/a992f0b7b270e2ac1f9608d7458cd1b80987c396) Thanks [@handeyeco](https://github.com/handeyeco)! - Internal: convert Sorter to a functional component from a class component

-   [#4137](https://github.com/Khan/perseus/pull/4137) [`38e8109`](https://github.com/Khan/perseus/commit/38e810978ab19084719b49adfad53773de6b43cc) Thanks [@Myranae](https://github.com/Myranae)! - Make the correctness indicator bar colors match their correctness indicator symbol color in Graded Group

-   [#4135](https://github.com/Khan/perseus/pull/4135) [`769a407`](https://github.com/Khan/perseus/commit/769a407e8a08198082fb5268fb7f89d5d28dc52e) Thanks [@Myranae](https://github.com/Myranae)! - Fix incorrect semantic token for graded group

-   [#4116](https://github.com/Khan/perseus/pull/4116) [`42d1f83`](https://github.com/Khan/perseus/commit/42d1f8395736cfb0d204750a003292db1a20e76a) Thanks [@Myranae](https://github.com/Myranae)! - Update Grapher and Editor Page with tokens so certain buttons are thematic (including Grapher function type selectors).

-   [#4010](https://github.com/Khan/perseus/pull/4010) [`b5201ce`](https://github.com/Khan/perseus/commit/b5201ce4ec3238e07951e84df033ac71191d6580) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update documentation for interactive graph screen reader

-   Updated dependencies [[`d06c9ec`](https://github.com/Khan/perseus/commit/d06c9ecce4e62079e94870d17506ae92e016f0f6), [`f790d81`](https://github.com/Khan/perseus/commit/f790d8144427d00840337d1b8e96576ed293d428), [`20d11be`](https://github.com/Khan/perseus/commit/20d11be077ad6df8053a77759b97ffab1b3d535f), [`88eeb3a`](https://github.com/Khan/perseus/commit/88eeb3a2146c391bccd18dfd9a5d3467d10b2556), [`6f5fe5b`](https://github.com/Khan/perseus/commit/6f5fe5baaf0fc3f699b82f214dca8783ca9cbc78)]:
    -   @khanacademy/perseus-core@38.0.0
    -   @khanacademy/perseus-score@8.12.18
    -   @khanacademy/math-input@27.0.6
    -   @khanacademy/keypad-context@3.2.86
    -   @khanacademy/kmath@2.4.45
    -   @khanacademy/perseus-linter@5.1.26

## 85.0.0

### Major Changes

-   [#4072](https://github.com/Khan/perseus/pull/4072) [`fe85d50`](https://github.com/Khan/perseus/commit/fe85d503ec26f124dd62447428bc5aad5dd414dd) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `static` from `Perseus*WidgetOptions` since it was shadowed by `static` in `WidgetOptions` (the higher-level type). This has some large implications: types in `perseus-core` have changed and serialization in `perseus-editor` and `perseus` are also likely to change.

-   [#4110](https://github.com/Khan/perseus/pull/4110) [`0767712`](https://github.com/Khan/perseus/commit/07677120b27fa61507e31d13bdc3eb45fbd0206e) Thanks [@handeyeco](https://github.com/handeyeco)! - Move editor-specific mixins from Perseus to PerseusEditor

-   [#4108](https://github.com/Khan/perseus/pull/4108) [`3dae49e`](https://github.com/Khan/perseus/commit/3dae49e12dc2ca5d2b3a1090ecf27a9fbe3c154c) Thanks [@benchristel](https://github.com/benchristel)! - The deprecated `Renderer#serialize()` method has been removed.

### Patch Changes

-   [#4106](https://github.com/Khan/perseus/pull/4106) [`cd1bef6`](https://github.com/Khan/perseus/commit/cd1bef6ebc8c0043435f62ff8f262a069758843d) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The Definition widget is now a functional component.

-   [#4107](https://github.com/Khan/perseus/pull/4107) [`161bcef`](https://github.com/Khan/perseus/commit/161bceffe364d1755a11bab902aa60124283e6ac) Thanks [@Myranae](https://github.com/Myranae)! - Fix contrast issues with label image answer bubble

-   [#4082](https://github.com/Khan/perseus/pull/4082) [`6d8d09d`](https://github.com/Khan/perseus/commit/6d8d09d62bbb2bd192f74aca3814e07f3fa2f0b8) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Sortable (used by matcher and sorter) remeasures its rows once web fonts
    finish loading. Before, rows were measured against the fallback font's line
    box and never again, so on a cold cache every row rendered a few pixels too
    tall and stayed that way for the session.

-   [#4103](https://github.com/Khan/perseus/pull/4103) [`13da83d`](https://github.com/Khan/perseus/commit/13da83da28cc29c320e003013607ea139348bda1) Thanks [@Myranae](https://github.com/Myranae)! - Update image widget modal background to stay dark across themes

-   [#4032](https://github.com/Khan/perseus/pull/4032) [`77f6c96`](https://github.com/Khan/perseus/commit/77f6c962b11298f662de5258081d9b41649f40c1) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `hasHint`, `widgetEnabled`, and `immutableWidgets` from `PerseusGradedGroupWidgetOptions` as they were marked as unused.

-   Updated dependencies [[`fe85d50`](https://github.com/Khan/perseus/commit/fe85d503ec26f124dd62447428bc5aad5dd414dd), [`0767712`](https://github.com/Khan/perseus/commit/07677120b27fa61507e31d13bdc3eb45fbd0206e), [`77f6c96`](https://github.com/Khan/perseus/commit/77f6c962b11298f662de5258081d9b41649f40c1)]:
    -   @khanacademy/perseus-core@37.0.0
    -   @khanacademy/keypad-context@3.2.85
    -   @khanacademy/kmath@2.4.44
    -   @khanacademy/math-input@27.0.5
    -   @khanacademy/perseus-linter@5.1.25
    -   @khanacademy/perseus-score@8.12.17

## 84.3.0

### Minor Changes

-   [#4100](https://github.com/Khan/perseus/pull/4100) [`f533e12`](https://github.com/Khan/perseus/commit/f533e124310ff0827af74d7303c2537dbdb737da) Thanks [@benchristel](https://github.com/benchristel)! - The Definition widget now contrasts more clearly with surrounding text, especially in dark mode.

### Patch Changes

-   [#3983](https://github.com/Khan/perseus/pull/3983) [`8e55ded`](https://github.com/Khan/perseus/commit/8e55ded23dc3bee126d738e8190b650ceef80229) Thanks [@handeyeco](https://github.com/handeyeco)! - Some text changes for the NumericInput examples

## 84.2.0

### Minor Changes

-   [#4081](https://github.com/Khan/perseus/pull/4081) [`37d4457`](https://github.com/Khan/perseus/commit/37d44579e75ddad16b6d96f5c85f9b9e8ae212af) Thanks [@benchristel](https://github.com/benchristel)! - The Plotter widget is now styled using Wonder Blocks semantic colors, which allow it to be themed.

-   [#4096](https://github.com/Khan/perseus/pull/4096) [`9be52ec`](https://github.com/Khan/perseus/commit/9be52ec615403aa0236226564a60a09c139606f6) Thanks [@nedredmond](https://github.com/nedredmond)! - jquery moves from a peer dep to a direct dep. Will not break any current or future consumers; just leaves a redundant dep in the consuming package config that the consuming app can remove.

### Patch Changes

-   [#4088](https://github.com/Khan/perseus/pull/4088) [`707bce5`](https://github.com/Khan/perseus/commit/707bce562ac369bfd67b084afb5e2cbd27c06b78) Thanks [@Myranae](https://github.com/Myranae)! - Add the ray arrow for number line and fix styling

-   [#4086](https://github.com/Khan/perseus/pull/4086) [`2f7bdee`](https://github.com/Khan/perseus/commit/2f7bdeee7cbd5773069fcd95b26e42f8558d51cc) Thanks [@Myranae](https://github.com/Myranae)! - Convert number-line styles to use tokens

-   [#4097](https://github.com/Khan/perseus/pull/4097) [`1a06aad`](https://github.com/Khan/perseus/commit/1a06aad62bc5fe6cec1de0dc6d91ff9413848c6b) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove some uses of jQuery

-   [#3922](https://github.com/Khan/perseus/pull/3922) [`7c10823`](https://github.com/Khan/perseus/commit/7c10823c74a97690eb85e635fcdafc7265f81a62) Thanks [@Myranae](https://github.com/Myranae)! - Add regression tests for Grapher and update styling to tokens

## 84.1.1

### Patch Changes

-   [#4085](https://github.com/Khan/perseus/pull/4085) [`d5a4643`](https://github.com/Khan/perseus/commit/d5a46431256cf4b2db7c7fe8812c6d57e5bb1d99) Thanks [@handeyeco](https://github.com/handeyeco)! - Test changes only: adding some coverage to Sorter

-   Updated dependencies [[`92722a7`](https://github.com/Khan/perseus/commit/92722a76d91c9e5c41b870341b44efbe45bf8318)]:
    -   @khanacademy/perseus-core@36.1.0
    -   @khanacademy/keypad-context@3.2.84
    -   @khanacademy/kmath@2.4.43
    -   @khanacademy/math-input@27.0.4
    -   @khanacademy/perseus-linter@5.1.24
    -   @khanacademy/perseus-score@8.12.16

## 84.1.0

### Minor Changes

-   [#4027](https://github.com/Khan/perseus/pull/4027) [`f2c5a6e`](https://github.com/Khan/perseus/commit/f2c5a6ec5d2f1259690862a76b6b986ed1add9be) Thanks [@Myranae](https://github.com/Myranae)! - Migrate Sortable/Orderer styles to semantic tokens, fix Orderer cards losing their text when removed, and add a color indicator while removing a card.

-   [#4066](https://github.com/Khan/perseus/pull/4066) [`6edb892`](https://github.com/Khan/perseus/commit/6edb892db0d36c51db5e7cac2fe395d052060fff) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add ChoiceBank component for the Drag-and-Drop widget family

-   [#4071](https://github.com/Khan/perseus/pull/4071) [`4846057`](https://github.com/Khan/perseus/commit/4846057c18541513bcc7b7281af6c681e7d143a9) Thanks [@benchristel](https://github.com/benchristel)! - Perseus articles are now styled according to the current theme (Wonder Blocks or Shape Your Learning).

### Patch Changes

-   [#3872](https://github.com/Khan/perseus/pull/3872) [`4bc6934`](https://github.com/Khan/perseus/commit/4bc69342f225267727873040ddd372bd5a3d50a1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Collect all widget options into a single `options` prop.

-   [#4030](https://github.com/Khan/perseus/pull/4030) [`38beb6a`](https://github.com/Khan/perseus/commit/38beb6ad405811ca17264fda558b884adcf47df6) Thanks [@Myranae](https://github.com/Myranae)! - Convert non-token borders and sizing in definition, explanation, matrix, radio, and group/graded-group to semantic tokens

-   [#4021](https://github.com/Khan/perseus/pull/4021) [`aef2763`](https://github.com/Khan/perseus/commit/aef27633169de9ff1b6b7affbd2309a753484085) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Fix keyboard prompt appearing when dragging the polygon body

-   [#4083](https://github.com/Khan/perseus/pull/4083) [`96d2d65`](https://github.com/Khan/perseus/commit/96d2d65b367f5be2bc8197d12d3c8877c0b72084) Thanks [@benchristel](https://github.com/benchristel)! - Fixes the tokenized background color of Grapher, Measurer, and Orderer to be more similar to the original background color (`#fdfdfd`) in the default theme.

-   [#4069](https://github.com/Khan/perseus/pull/4069) [`b1e7d53`](https://github.com/Khan/perseus/commit/b1e7d530e142619071f04f4aac69cb4a10ac2f9b) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add folder for FillInTheBlank widget and context notes for Drag and Drop work and Fill In The Blank widget

-   [#4029](https://github.com/Khan/perseus/pull/4029) [`82140d0`](https://github.com/Khan/perseus/commit/82140d0ace3f5759991cf401483fd9235859e8f0) Thanks [@Myranae](https://github.com/Myranae)! - Update missed table, interactive graph, and label image styling to semantic tokens

-   [#3921](https://github.com/Khan/perseus/pull/3921) [`a08ebf6`](https://github.com/Khan/perseus/commit/a08ebf6af33ca492601b9bb4d860f9553ec92e98) Thanks [@Myranae](https://github.com/Myranae)! - Create number line generator and add visual regression stories

-   [#4028](https://github.com/Khan/perseus/pull/4028) [`a0c9e01`](https://github.com/Khan/perseus/commit/a0c9e017c0fd505e6b4f3e1289b9b2b1163cd70f) Thanks [@Myranae](https://github.com/Myranae)! - Update some numeric input styling to semantic tokens

-   Updated dependencies [[`191e07b`](https://github.com/Khan/perseus/commit/191e07b481b15cdcec127b9ae8c09eadde38480a), [`93f5fbe`](https://github.com/Khan/perseus/commit/93f5fbea09bcd58f9d8e8a746a0085292a9707ba), [`a08ebf6`](https://github.com/Khan/perseus/commit/a08ebf6af33ca492601b9bb4d860f9553ec92e98)]:
    -   @khanacademy/perseus-core@36.0.0
    -   @khanacademy/keypad-context@3.2.83
    -   @khanacademy/kmath@2.4.42
    -   @khanacademy/math-input@27.0.3
    -   @khanacademy/perseus-linter@5.1.23
    -   @khanacademy/perseus-score@8.12.15

## 84.0.2

### Patch Changes

-   [#3955](https://github.com/Khan/perseus/pull/3955) [`e90af81`](https://github.com/Khan/perseus/commit/e90af815bdef3fd75ca1cff6c6854cdee2d1dbd6) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - FIX: `ServerItemRenderer` now waits for zoomable content to settle before
    calling the `onRendered` callback.

-   [#4052](https://github.com/Khan/perseus/pull/4052) [`94f42d7`](https://github.com/Khan/perseus/commit/94f42d74e8b840f05b0360e0e631e185db52af18) Thanks [@benchristel](https://github.com/benchristel)! - Delete CSS styles related to the TexButtons component (removed in [#838](https://github.com/Khan/perseus/issues/838)).

-   [#3953](https://github.com/Khan/perseus/pull/3953) [`dd9c4f4`](https://github.com/Khan/perseus/commit/dd9c4f43d2060d931c307e63aa190041dedde1c6) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - FIX: `ServerItemRenderer` no longer calls `onRendered` before
    asynchronously-rendered content has finished rendering. Assets register
    themselves while it is still rendering, so it now tracks their statuses
    synchronously instead of in React state, where they weren't visible until after
    it had already reported completion. Previously any item containing an async
    asset — math or images — reported complete during mount, and because that report
    is only made once, no corrected call followed.

## 84.0.1

### Patch Changes

-   [#4056](https://github.com/Khan/perseus/pull/4056) [`b975d65`](https://github.com/Khan/perseus/commit/b975d65735b39800a5d0719a9352228233183a06) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing a forwardRef issue with the blank widget.

## 84.0.0

### Major Changes

-   [#4031](https://github.com/Khan/perseus/pull/4031) [`ce0d820`](https://github.com/Khan/perseus/commit/ce0d82019af3248924201d6a6fda06805ccb84c5) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `Changeable.propTypes` since both `Changeable` and `PropTypes` are deprecated. This is a major change for `@khanacademy/perseus` since it's removing an export.

-   [#3928](https://github.com/Khan/perseus/pull/3928) [`bbf8a63`](https://github.com/Khan/perseus/commit/bbf8a63287d1137e64b58f4902fae06c43042dc0) Thanks [@Evelas78](https://github.com/Evelas78)! - Created a new blank widget which will require schema updates in both frontend and webapp

### Minor Changes

-   [#4051](https://github.com/Khan/perseus/pull/4051) [`9b1e845`](https://github.com/Khan/perseus/commit/9b1e845261eeccda6df46829a12ca676266c10f2) Thanks [@benchristel](https://github.com/benchristel)! - Migrate hint-related color styles to Wonder Blocks semantic colors. This enables hints to be themed.

### Patch Changes

-   Updated dependencies [[`bbf8a63`](https://github.com/Khan/perseus/commit/bbf8a63287d1137e64b58f4902fae06c43042dc0)]:
    -   @khanacademy/perseus-core@35.0.0
    -   @khanacademy/keypad-context@3.2.82
    -   @khanacademy/kmath@2.4.41
    -   @khanacademy/math-input@27.0.2
    -   @khanacademy/perseus-linter@5.1.22
    -   @khanacademy/perseus-score@8.12.14

## 83.1.0

### Minor Changes

-   [#4004](https://github.com/Khan/perseus/pull/4004) [`4639d92`](https://github.com/Khan/perseus/commit/4639d927508f40a0aeb43e31beac46ba266355dd) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Add "none" (fill-only) stroke style for locked polygons and ellipses

### Patch Changes

-   [#4050](https://github.com/Khan/perseus/pull/4050) [`dd6ff9d`](https://github.com/Khan/perseus/commit/dd6ff9d165dcbb7ad07b52192abceaf5ff51c5a0) Thanks [@handeyeco](https://github.com/handeyeco)! - Reorganize widget editor files

-   [#3981](https://github.com/Khan/perseus/pull/3981) [`da36e20`](https://github.com/Khan/perseus/commit/da36e2018154df985e830abd1ff7448d2d0fe273) Thanks [@maddy531](https://github.com/maddy531)! - Adopt the Wonder Blocks `require-logical-properties-for-rtl` ESLint rule and auto-fix physical CSS properties to their logical equivalents (e.g. `marginLeft` → `marginInlineStart`) for RTL support. No behavior change in LTR; correctly mirrors in RTL.

-   Updated dependencies [[`4639d92`](https://github.com/Khan/perseus/commit/4639d927508f40a0aeb43e31beac46ba266355dd), [`da36e20`](https://github.com/Khan/perseus/commit/da36e2018154df985e830abd1ff7448d2d0fe273)]:
    -   @khanacademy/perseus-core@34.1.0
    -   @khanacademy/math-input@27.0.1
    -   @khanacademy/keypad-context@3.2.81
    -   @khanacademy/kmath@2.4.40
    -   @khanacademy/perseus-linter@5.1.21
    -   @khanacademy/perseus-score@8.12.13

## 83.0.1

### Patch Changes

-   [#4024](https://github.com/Khan/perseus/pull/4024) [`c38df95`](https://github.com/Khan/perseus/commit/c38df95f089b31c4338fbbcb88600bff4b5ab859) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused Eslint exceptions

-   [#4037](https://github.com/Khan/perseus/pull/4037) [`36ca8d0`](https://github.com/Khan/perseus/commit/36ca8d0851e23afdb7bc00c2d0a4d712e2d758fe) Thanks [@benchristel](https://github.com/benchristel)! - Internal: GradedGroupSet no longer has defaultProps.

-   [#4048](https://github.com/Khan/perseus/pull/4048) [`fa53b64`](https://github.com/Khan/perseus/commit/fa53b648c5ae56f41fe7449a3c584374a3f36940) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Update wonder-blocks dependencies

-   [#4040](https://github.com/Khan/perseus/pull/4040) [`9f68e16`](https://github.com/Khan/perseus/commit/9f68e164adeb39f80648b581f3e389cd233d0a9c) Thanks [@benchristel](https://github.com/benchristel)! - Internal: MockWidget no longer has defaultProps.

-   [#3974](https://github.com/Khan/perseus/pull/3974) [`e69dab6`](https://github.com/Khan/perseus/commit/e69dab6adc8b433470d74ab3ba1434c1607d7894) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Fix locked figure screen-reader order to match author order

-   [#4023](https://github.com/Khan/perseus/pull/4023) [`41f38b0`](https://github.com/Khan/perseus/commit/41f38b0fac2795472c3234ad91fd15508fdd4674) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the defaultProps of the Interactive Graph widget have been removed.

-   [#4035](https://github.com/Khan/perseus/pull/4035) [`1cabb62`](https://github.com/Khan/perseus/commit/1cabb6281f64fd0c277d564bba4692283b0c276b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The Group widget no longer has defaultProps; all props are always passed.

-   [#4036](https://github.com/Khan/perseus/pull/4036) [`834951f`](https://github.com/Khan/perseus/commit/834951f1f41ac0e7a1e1ccde403b0453ee37a0b4) Thanks [@benchristel](https://github.com/benchristel)! - Internal: GradedGroup no longer has defaultProps.

-   [#4039](https://github.com/Khan/perseus/pull/4039) [`e32c294`](https://github.com/Khan/perseus/commit/e32c2946edf38519898143d2994e4ab5fdbdcbbd) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Orderer no longer has defaultProps.

-   [#3993](https://github.com/Khan/perseus/pull/3993) [`9cc9875`](https://github.com/Khan/perseus/commit/9cc9875ba57ef609b841323ea1252fabcaa472ad) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Scale locked-figure dash pattern with stroke weight

-   Updated dependencies [[`c38df95`](https://github.com/Khan/perseus/commit/c38df95f089b31c4338fbbcb88600bff4b5ab859), [`fa53b64`](https://github.com/Khan/perseus/commit/fa53b648c5ae56f41fe7449a3c584374a3f36940), [`41f38b0`](https://github.com/Khan/perseus/commit/41f38b0fac2795472c3234ad91fd15508fdd4674), [`25e0c4e`](https://github.com/Khan/perseus/commit/25e0c4ec0c9424617a1476c8a0e58284fdf8c4bb)]:
    -   @khanacademy/simple-markdown@3.0.1
    -   @khanacademy/perseus-linter@5.1.20
    -   @khanacademy/perseus-core@34.0.2
    -   @khanacademy/math-input@27.0.0
    -   @khanacademy/kas@2.2.6
    -   @khanacademy/pure-markdown@2.3.2
    -   @khanacademy/keypad-context@3.2.80
    -   @khanacademy/kmath@2.4.39
    -   @khanacademy/perseus-score@8.12.12
    -   @khanacademy/perseus-utils@2.1.5

## 83.0.0

### Major Changes

-   [#4015](https://github.com/Khan/perseus/pull/4015) [`073e642`](https://github.com/Khan/perseus/commit/073e642cd7fdc77a7f4f9a07f102805fcf15e073) Thanks [@handeyeco](https://github.com/handeyeco)! - Move InfoTip and TextListEditor from Perseus into PerseusEditor. These weren't used in `@khanacademy/perseus` (only in `@khanacademy/perseus-editor`) or outside of the Perseus repo. They were being exported needlessly. It's still a major change since it's an API break.

### Minor Changes

-   [#4026](https://github.com/Khan/perseus/pull/4026) [`35d8bf5`](https://github.com/Khan/perseus/commit/35d8bf5879e44230af79f5c795aa684c126d65ba) Thanks [@benchristel](https://github.com/benchristel)! - Use Wonder Blocks semantic colors in hints.

-   [#4013](https://github.com/Khan/perseus/pull/4013) [`4852e23`](https://github.com/Khan/perseus/commit/4852e23c47433d7828074b0fc4ff96fd991d11dd) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Inclusion of new dnd-kit dependency for upcoming widgets.

### Patch Changes

-   [#3991](https://github.com/Khan/perseus/pull/3991) [`ed25029`](https://github.com/Khan/perseus/commit/ed2502933fd0bd14b7de545c7ea1c70ad6eef6a8) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert some uses of underscore (_.indexOf and _.keys) to native equivalents

-   [#4025](https://github.com/Khan/perseus/pull/4025) [`863572b`](https://github.com/Khan/perseus/commit/863572be647661e9817af1eaca327599cba87680) Thanks [@Myranae](https://github.com/Myranae)! - Convert shared markdown table styles to semantic tokens

-   [#4001](https://github.com/Khan/perseus/pull/4001) [`b0a0561`](https://github.com/Khan/perseus/commit/b0a056133627e441927efdee6a1f6d58d4d2be17) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Color] Tokenize the left border of the open content in Explanation widget

-   [#4016](https://github.com/Khan/perseus/pull/4016) [`e1c0d40`](https://github.com/Khan/perseus/commit/e1c0d40e03ca881fb97ab56f55efbfa52d5b2b14) Thanks [@Myranae](https://github.com/Myranae)! - Update Perseus's Storybook background to correct semantic token to show dark mode theme

-   [#3984](https://github.com/Khan/perseus/pull/3984) [`69fc51a`](https://github.com/Khan/perseus/commit/69fc51ad6ab542f8ecd30663bee8d90fbdc61cec) Thanks [@Myranae](https://github.com/Myranae)! - Update Categorizer to reflect the current theme using semantic tokens for colors and fonts

-   [#4011](https://github.com/Khan/perseus/pull/4011) [`233204b`](https://github.com/Khan/perseus/commit/233204bb0df329cfa0e0818605c362ec8e89687c) Thanks [@handeyeco](https://github.com/handeyeco)! - Replace some uses of `bind` with cleaner alternatives

-   [#4007](https://github.com/Khan/perseus/pull/4007) [`273c61a`](https://github.com/Khan/perseus/commit/273c61a2e9cc8fdade8356da66cd5d0d358e8c47) Thanks [@handeyeco](https://github.com/handeyeco)! - Replace low-risk uses of `_.map` with `Array.map`

-   [#3997](https://github.com/Khan/perseus/pull/3997) [`8c52c56`](https://github.com/Khan/perseus/commit/8c52c568d5911cdb08ae98cf0247cc53da47e15a) Thanks [@Myranae](https://github.com/Myranae)! - Update phet simulation to reflect the current user's theme by updating styling to tokens

-   [#4006](https://github.com/Khan/perseus/pull/4006) [`3d4518f`](https://github.com/Khan/perseus/commit/3d4518fb5c6c6b25cf47d138b3b399289a4f6b07) Thanks [@benchristel](https://github.com/benchristel)! - Fixes a bug where the protractor in the Measurer widget did not have a rotation handle.

-   [#4002](https://github.com/Khan/perseus/pull/4002) [`ddfd715`](https://github.com/Khan/perseus/commit/ddfd715fef24e29d088d16a6b61e2b51fd773c26) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert some uses of underscore to native JS functions

-   [#4022](https://github.com/Khan/perseus/pull/4022) [`21efcc6`](https://github.com/Khan/perseus/commit/21efcc6d495ab1c8d130edadd656dcada86b27ed) Thanks [@handeyeco](https://github.com/handeyeco)! - Internal refactor to remove some TS exceptions along with some general code cleaning

-   [#3996](https://github.com/Khan/perseus/pull/3996) [`a772767`](https://github.com/Khan/perseus/commit/a7727672fd090cab3857a0c9fda44182c80ca115) Thanks [@Myranae](https://github.com/Myranae)! - Update Graded Group vertical correctness bar to align with themes

-   [#3995](https://github.com/Khan/perseus/pull/3995) [`9ce8791`](https://github.com/Khan/perseus/commit/9ce87916b851ee1729db1fc880841b96f14cd6a9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Table widget no longer has default props.

-   [#3999](https://github.com/Khan/perseus/pull/3999) [`41cb721`](https://github.com/Khan/perseus/commit/41cb7213261497a9fcb9a8c92a08373e5af9265c) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Table widget is now a functional component. `getDOMNodeForPath()`
    returns the cell's `<input>` element directly instead of going through
    `ReactDOM.findDOMNode()`, except on mobile where the cell is a keypad input.

-   [#4019](https://github.com/Khan/perseus/pull/4019) [`f9758d6`](https://github.com/Khan/perseus/commit/f9758d61ed3f54477f41abd757268099c60a5ca6) Thanks [@handeyeco](https://github.com/handeyeco)! - Switch some `function`s to arrow functions, allowing us to remove some ts-expect-errors. Also convert some underscore methods to native.

-   Updated dependencies [[`ed25029`](https://github.com/Khan/perseus/commit/ed2502933fd0bd14b7de545c7ea1c70ad6eef6a8), [`233204b`](https://github.com/Khan/perseus/commit/233204bb0df329cfa0e0818605c362ec8e89687c), [`273c61a`](https://github.com/Khan/perseus/commit/273c61a2e9cc8fdade8356da66cd5d0d358e8c47), [`8c52c56`](https://github.com/Khan/perseus/commit/8c52c568d5911cdb08ae98cf0247cc53da47e15a), [`ddfd715`](https://github.com/Khan/perseus/commit/ddfd715fef24e29d088d16a6b61e2b51fd773c26)]:
    -   @khanacademy/perseus-core@34.0.1
    -   @khanacademy/kas@2.2.5
    -   @khanacademy/perseus-score@8.12.11
    -   @khanacademy/keypad-context@3.2.79
    -   @khanacademy/kmath@2.4.38
    -   @khanacademy/math-input@26.6.8
    -   @khanacademy/perseus-linter@5.1.19

## 82.2.0

### Minor Changes

-   [#3875](https://github.com/Khan/perseus/pull/3875) [`64c06a5`](https://github.com/Khan/perseus/commit/64c06a5a6c6b3197ea5705dd8b415591e3489a06) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Renderer] Refactor how the markdown renderer works with paragraphs and widgets to be semantically correct

### Patch Changes

-   [#3972](https://github.com/Khan/perseus/pull/3972) [`95b1447`](https://github.com/Khan/perseus/commit/95b14478fa5450d3ec22cbdbfebfc84851d8a47b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Categorizer widget is now a functional component.

-   [#3975](https://github.com/Khan/perseus/pull/3975) [`b9f7019`](https://github.com/Khan/perseus/commit/b9f7019c3f11680a1bd189456924293bd63ee950) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused underscore imports

-   [#3977](https://github.com/Khan/perseus/pull/3977) [`024094b`](https://github.com/Khan/perseus/commit/024094b0a0ad114aa6180e725a3a9cfa8050af2d) Thanks [@handeyeco](https://github.com/handeyeco)! - Tweak an eslint rule related to unused `_` variables and clean up related code

-   [#3982](https://github.com/Khan/perseus/pull/3982) [`30f1260`](https://github.com/Khan/perseus/commit/30f1260e0f5a4591a1a24b0d1d8fff656200d218) Thanks [@Myranae](https://github.com/Myranae)! - Decrease size of graded group answer bar text and icon

-   [#3986](https://github.com/Khan/perseus/pull/3986) [`40b8da7`](https://github.com/Khan/perseus/commit/40b8da7df4315e83d5e7ede9d341f20e283e4304) Thanks [@nishasy](https://github.com/nishasy)! - Update dependencies

-   [#3976](https://github.com/Khan/perseus/pull/3976) [`75ee2ce`](https://github.com/Khan/perseus/commit/75ee2ce4925420002cb709cdd204985bd6502fc6) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Matcher widget is now a functional component.

-   [#3965](https://github.com/Khan/perseus/pull/3965) [`0c65ab9`](https://github.com/Khan/perseus/commit/0c65ab98e5fdb64e316b7d747293708abbfc2b05) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Numeric Input widget is now a functional component. Its widget
    instance no longer has a public `blur()` method; `blur()` was never part of the
    `Widget` interface, and renderers blur the widget through `blurInputPath()`.

-   [#3772](https://github.com/Khan/perseus/pull/3772) [`9e23342`](https://github.com/Khan/perseus/commit/9e233429b719b3956cd9a77166565826f0b08f8f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - PhET widget: remove `URL.canParse` so simulations load on Safari/iOS < 17, and on web browsers without Fullscreen API support (e.g. Safari on iPhone) replace the non-functional fullscreen button with a link that opens the simulation on PhET's site in a new tab

-   [#3968](https://github.com/Khan/perseus/pull/3968) [`7947f2f`](https://github.com/Khan/perseus/commit/7947f2fbefdf37aec838e956782cf71f591ef626) Thanks [@benchristel](https://github.com/benchristel)! - Math uses the appropriate colors for dark mode in more contexts (e.g. Radio widget choices).

-   [#3966](https://github.com/Khan/perseus/pull/3966) [`0446f23`](https://github.com/Khan/perseus/commit/0446f2312fac5fbad1ecf5c4f737f887c924945e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: deleted unnecessary types.

-   [#3967](https://github.com/Khan/perseus/pull/3967) [`4c8fd5a`](https://github.com/Khan/perseus/commit/4c8fd5a27c89d180e55dac264b85155683d7e9f2) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Categorizer's unused defaultProps have been removed.

-   [#3979](https://github.com/Khan/perseus/pull/3979) [`d03effd`](https://github.com/Khan/perseus/commit/d03effdad6888177671a53741f3a2134569b5f05) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert \_.isArray to Array.isArray

-   [#3978](https://github.com/Khan/perseus/pull/3978) [`bc68abe`](https://github.com/Khan/perseus/commit/bc68abeb361923464a61edb5a3fcda2b816cf6ba) Thanks [@benchristel](https://github.com/benchristel)! - The unused `cursorPosition` and `static` options of the Matrix widget have been removed, and the `prefix` and `suffix` options are now required. As always, clients should use the parsers to migrate data to the latest schema, and avoid constructing Perseus widget data manually.

-   [#3973](https://github.com/Khan/perseus/pull/3973) [`5c1f672`](https://github.com/Khan/perseus/commit/5c1f6724927a428d7e8c33ae6aa08c68c307862b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the unused defaultProps of the Matcher widget have been removed.

-   Updated dependencies [[`b9f7019`](https://github.com/Khan/perseus/commit/b9f7019c3f11680a1bd189456924293bd63ee950), [`024094b`](https://github.com/Khan/perseus/commit/024094b0a0ad114aa6180e725a3a9cfa8050af2d), [`40b8da7`](https://github.com/Khan/perseus/commit/40b8da7df4315e83d5e7ede9d341f20e283e4304), [`9e23342`](https://github.com/Khan/perseus/commit/9e233429b719b3956cd9a77166565826f0b08f8f), [`d03effd`](https://github.com/Khan/perseus/commit/d03effdad6888177671a53741f3a2134569b5f05), [`bc68abe`](https://github.com/Khan/perseus/commit/bc68abeb361923464a61edb5a3fcda2b816cf6ba), [`bb842c0`](https://github.com/Khan/perseus/commit/bb842c0756783bc0e90d6a1ebbfe4b55d5867e95)]:
    -   @khanacademy/perseus-score@8.12.10
    -   @khanacademy/perseus-core@34.0.0
    -   @khanacademy/kas@2.2.4
    -   @khanacademy/math-input@26.6.7
    -   @khanacademy/keypad-context@3.2.78
    -   @khanacademy/kmath@2.4.37
    -   @khanacademy/perseus-linter@5.1.18

## 82.1.0

### Minor Changes

-   [#3920](https://github.com/Khan/perseus/pull/3920) [`db0ae65`](https://github.com/Khan/perseus/commit/db0ae654acae519342d3d2f6b125348f9514c552) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Color] Add option in the editor to suppress image dark-mode filter

### Patch Changes

-   [#3960](https://github.com/Khan/perseus/pull/3960) [`6c054db`](https://github.com/Khan/perseus/commit/6c054db4c26e7866cd9acaa63a156bcd59ee7317) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update code comments and technical notes related to IGP2 (Interactive Graph Phase 2) project

-   [#3958](https://github.com/Khan/perseus/pull/3958) [`1d0db84`](https://github.com/Khan/perseus/commit/1d0db84be71ce1c864be4f948192f28fb3b6f38b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The CS Program widget is now a functional component.

-   [#3947](https://github.com/Khan/perseus/pull/3947) [`1d19cca`](https://github.com/Khan/perseus/commit/1d19cca263c555454d785d5e78cafd3722acc8bc) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Number Line widget is now a functional component.

-   [#3931](https://github.com/Khan/perseus/pull/3931) [`bfa51eb`](https://github.com/Khan/perseus/commit/bfa51ebe859e0b88afe21063295eaa95656d85d2) Thanks [@Evelas78](https://github.com/Evelas78)! - Created Regression Story and Generator for Categorizer

-   [#3954](https://github.com/Khan/perseus/pull/3954) [`a4e51fc`](https://github.com/Khan/perseus/commit/a4e51fc66a1666735869fe8d6e8dc3449729d340) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix tangent graph showing asymptotes for degenerate vertical/horizontal control-point line

-   [#3889](https://github.com/Khan/perseus/pull/3889) [`d82ecda`](https://github.com/Khan/perseus/commit/d82ecda95e9800219c9092212fee4505b4247f02) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader instructions.

-   [#3949](https://github.com/Khan/perseus/pull/3949) [`10a050e`](https://github.com/Khan/perseus/commit/10a050e0184cbe94a6a5ea8f191705b866431af8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor the NumberLine component, collecting hooks near the top.

-   Updated dependencies [[`bfa51eb`](https://github.com/Khan/perseus/commit/bfa51ebe859e0b88afe21063295eaa95656d85d2)]:
    -   @khanacademy/perseus-core@33.0.1
    -   @khanacademy/keypad-context@3.2.77
    -   @khanacademy/kmath@2.4.36
    -   @khanacademy/math-input@26.6.6
    -   @khanacademy/perseus-linter@5.1.17
    -   @khanacademy/perseus-score@8.12.9

## 82.0.1

### Patch Changes

-   [#3836](https://github.com/Khan/perseus/pull/3836) [`3ade343`](https://github.com/Khan/perseus/commit/3ade34395ead8a25f2dc1e909275d736b6b4298a) Thanks [@Myranae](https://github.com/Myranae)! - Convert the `graded-group`, `graded-group-answer-bar`, and `graded-group-set` widgets to use Wonder Blocks semantic color and typography tokens. These widgets now follow the active theme (including dark mode).

-   [#3898](https://github.com/Khan/perseus/pull/3898) [`a23cf05`](https://github.com/Khan/perseus/commit/a23cf05c82bc9ef3e78f8f11b4b8b44d8a99ca37) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add asympote to tangent interactive graph

-   [#3946](https://github.com/Khan/perseus/pull/3946) [`839e471`](https://github.com/Khan/perseus/commit/839e471be4108f6103cede4d1e7f9391872de519) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Number Line widget has been refactored.

-   [#3951](https://github.com/Khan/perseus/pull/3951) [`38d9791`](https://github.com/Khan/perseus/commit/38d9791debec5865a3e4eaf5801323636a8516d5) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Fix editor crash when point graph is set to unlimited (0/unlimited points), and deleted unused '0 points' dropdown selection

## 82.0.0

### Major Changes

-   [#3936](https://github.com/Khan/perseus/pull/3936) [`2a0da4f`](https://github.com/Khan/perseus/commit/2a0da4f190dce68d12b04eef13f84698b18b4ebd) Thanks [@benchristel](https://github.com/benchristel)! - Make all options of the Plotter widget required, and default them in the parser.

### Minor Changes

-   [#3937](https://github.com/Khan/perseus/pull/3937) [`469b559`](https://github.com/Khan/perseus/commit/469b55948daa2897756a83842378ff74cadb5037) Thanks [@nishasy](https://github.com/nishasy)! - [Matrix] Stay left-to-right, even in right-to-left languages

-   [#3932](https://github.com/Khan/perseus/pull/3932) [`853d839`](https://github.com/Khan/perseus/commit/853d83947bb84692610d7691c9f8b1156f5187e0) Thanks [@benchristel](https://github.com/benchristel)! - The Molecule widget (already deprecated and hidden from the editor) has been removed. It now renders as the DeprecatedStandin widget.

-   [#3943](https://github.com/Khan/perseus/pull/3943) [`0c19685`](https://github.com/Khan/perseus/commit/0c196858400547eb3180747fc4bfc34aee9dd684) Thanks [@EmiliaPalaghita](https://github.com/EmiliaPalaghita)! - Remove the `perseus-enable-point-label-field` feature flag (AITQ-385). `showPointLabels` is now honored unconditionally on interactive graphs and in the editor toggle.

-   [#3890](https://github.com/Khan/perseus/pull/3890) [`4278b68`](https://github.com/Khan/perseus/commit/4278b68ab445c90c8efeb23924ffce5d9471dc73) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update strings for more dynamic point labels.

### Patch Changes

-   [#3938](https://github.com/Khan/perseus/pull/3938) [`bfb1191`](https://github.com/Khan/perseus/commit/bfb11914e4052fe1938e55f75732b742533f37d1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The PythonProgram widget no longer assigns defaults for props, since its options are never undefined in the data.

-   [#3933](https://github.com/Khan/perseus/pull/3933) [`0e0abbc`](https://github.com/Khan/perseus/commit/0e0abbc84f4c65a3b1750102f76823a7746f97c0) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the unused default props of the Measurer widget have been removed.

-   [#3939](https://github.com/Khan/perseus/pull/3939) [`53d364e`](https://github.com/Khan/perseus/commit/53d364e51313887960ebec480a10d97f70a54d57) Thanks [@benchristel](https://github.com/benchristel)! - Internal: `defaultProps` have been removed from the `FreeResponse` widget. The `userInput` prop did not need a default; it is always passed.

-   [#3934](https://github.com/Khan/perseus/pull/3934) [`da5054f`](https://github.com/Khan/perseus/commit/da5054fb310803a9db446052533121dbce3a149f) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove unused default props from the NumberLine widget. All required options are defaulted by the parser.

-   Updated dependencies [[`2a0da4f`](https://github.com/Khan/perseus/commit/2a0da4f190dce68d12b04eef13f84698b18b4ebd), [`853d839`](https://github.com/Khan/perseus/commit/853d83947bb84692610d7691c9f8b1156f5187e0), [`0e0abbc`](https://github.com/Khan/perseus/commit/0e0abbc84f4c65a3b1750102f76823a7746f97c0), [`0c19685`](https://github.com/Khan/perseus/commit/0c196858400547eb3180747fc4bfc34aee9dd684), [`e50990e`](https://github.com/Khan/perseus/commit/e50990e172e0c6a28c69384a3a0f01240694efc6)]:
    -   @khanacademy/perseus-core@33.0.0
    -   @khanacademy/perseus-linter@5.1.16
    -   @khanacademy/keypad-context@3.2.76
    -   @khanacademy/kmath@2.4.35
    -   @khanacademy/math-input@26.6.5
    -   @khanacademy/perseus-score@8.12.8

## 81.0.2

### Patch Changes

-   Updated dependencies [[`6db4fc8`](https://github.com/Khan/perseus/commit/6db4fc87370fdd2488a14a9eab514a22b6ad3dcc)]:
    -   @khanacademy/math-input@26.6.4

## 81.0.1

### Patch Changes

-   [#3913](https://github.com/Khan/perseus/pull/3913) [`7f6bf7a`](https://github.com/Khan/perseus/commit/7f6bf7a2970febb79fe897e4a295a9df5682c5a9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: the Image widget is now a functional component.

-   [#3918](https://github.com/Khan/perseus/pull/3918) [`f08b5fb`](https://github.com/Khan/perseus/commit/f08b5fb3adc235a6c7f9e419539cd8574d9b9bcf) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Increase Vector arrowhead border from 5px to 8px.

-   [#3882](https://github.com/Khan/perseus/pull/3882) [`7fa63fa`](https://github.com/Khan/perseus/commit/7fa63fad47c9f7ef80479b99d89f877498cb08c1) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Interactive Graph: fix graphs blocking page scroll on touch devices (iOS 26.5+)

-   [#3917](https://github.com/Khan/perseus/pull/3917) [`eb7d6fd`](https://github.com/Khan/perseus/commit/eb7d6fd422213f981c9cf51c0bd06ae2714e5fbf) Thanks [@nishasy](https://github.com/nishasy)! - [Color Sync] [Interactive Graph] Update tooltip background

-   [#3919](https://github.com/Khan/perseus/pull/3919) [`920391b`](https://github.com/Khan/perseus/commit/920391bee8c414ac290ee681d672e59155f2c121) Thanks [@jandrade](https://github.com/jandrade)! - Update primitive HEX colors to use semanticColor tokens (to support multiple WB themes including dark mode)

-   Updated dependencies [[`03eced8`](https://github.com/Khan/perseus/commit/03eced8c7ee90996c407c33f382b46b08aee06a2), [`eb7d6fd`](https://github.com/Khan/perseus/commit/eb7d6fd422213f981c9cf51c0bd06ae2714e5fbf)]:
    -   @khanacademy/simple-markdown@3.0.0
    -   @khanacademy/math-input@26.6.3
    -   @khanacademy/pure-markdown@2.3.1
    -   @khanacademy/perseus-core@32.0.1
    -   @khanacademy/perseus-linter@5.1.15
    -   @khanacademy/keypad-context@3.2.75
    -   @khanacademy/kmath@2.4.34
    -   @khanacademy/perseus-score@8.12.7

## 81.0.0

### Major Changes

-   [#3899](https://github.com/Khan/perseus/pull/3899) [`f40cca4`](https://github.com/Khan/perseus/commit/f40cca4a1ca6edf04620bb9b700cd07d617a08cf) Thanks [@benchristel](https://github.com/benchristel)! - Make all options of the image widget required. Perseus consumers should, as always, use the parsers to upgrade data to the latest schema.

### Patch Changes

-   [#3891](https://github.com/Khan/perseus/pull/3891) [`995be3f`](https://github.com/Khan/perseus/commit/995be3f2f1fedc7354148381fb1acd3b7f3785cc) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve type safety and tests of Crowdin just-in-place-translation (JIPT) code.

-   [#3790](https://github.com/Khan/perseus/pull/3790) [`7ca90d3`](https://github.com/Khan/perseus/commit/7ca90d3668010bd6d1c91a8d0250a4c1e77fe860) Thanks [@Myranae](https://github.com/Myranae)! - Update the movable points and lines in the grapher, interaction, and number-line widgets to use Wonder Blocks semantic color tokens so they render correctly across themes. Interactive points and lines that were green are now blue in the default theme, and static (non-interactive) ones now render in a muted gray.

-   Updated dependencies [[`f40cca4`](https://github.com/Khan/perseus/commit/f40cca4a1ca6edf04620bb9b700cd07d617a08cf)]:
    -   @khanacademy/perseus-core@32.0.0
    -   @khanacademy/keypad-context@3.2.74
    -   @khanacademy/kmath@2.4.33
    -   @khanacademy/math-input@26.6.2
    -   @khanacademy/perseus-linter@5.1.14
    -   @khanacademy/perseus-score@8.12.6

## 80.0.1

### Patch Changes

-   [#3892](https://github.com/Khan/perseus/pull/3892) [`cb770a1`](https://github.com/Khan/perseus/commit/cb770a15596e6fd2986ba504f9d5402d3f39ce7e) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Sync deps from Frontend

-   Updated dependencies [[`cb770a1`](https://github.com/Khan/perseus/commit/cb770a15596e6fd2986ba504f9d5402d3f39ce7e)]:
    -   @khanacademy/math-input@26.6.1

## 80.0.0

### Major Changes

-   [#3843](https://github.com/Khan/perseus/pull/3843) [`47f9f11`](https://github.com/Khan/perseus/commit/47f9f1167452aa9d91ca49f5525a22f0d01bbd13) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - [number-line] Narrow `labelStyle` type to the supported list of styles: "decimal", "improper", "mixed", and "non-reduced". Also removes legacy code for long-removed label style `"decimal ticks"`.

### Patch Changes

-   [#3849](https://github.com/Khan/perseus/pull/3849) [`45fbde7`](https://github.com/Khan/perseus/commit/45fbde7323b775e63d32cda12c9c4dfac32c36d1) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync][Plotter] Add Plotter visual regression stories

-   [#3753](https://github.com/Khan/perseus/pull/3753) [`cbd7ea7`](https://github.com/Khan/perseus/commit/cbd7ea77f72cab10334190e8032f1a011bc0710e) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Re-organize interactive graph string files to centralize string patterns and streamline testing.

-   [#3844](https://github.com/Khan/perseus/pull/3844) [`86593cf`](https://github.com/Khan/perseus/commit/86593cf72f137c53011f40024cf48d27e76ce6ef) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix crash in Graphie consumers when a labelStyle is used that is invalid (causing an 'undefined' entity to be added to Graphi'es tracking list of entities - resulting in a call to `.toFront()` on this `undefined` entity).

-   [#3856](https://github.com/Khan/perseus/pull/3856) [`387df6c`](https://github.com/Khan/perseus/commit/387df6cc29442ea3dbd7911df66cb4ae9ea011be) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync] [Interactive Graph] Use semantic tokens in the Interactive Graph widget

-   [#3870](https://github.com/Khan/perseus/pull/3870) [`15bdd71`](https://github.com/Khan/perseus/commit/15bdd71343c97f393cd27877e2970a0dbaf203e7) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix thin border around the interactive graph

-   [#3771](https://github.com/Khan/perseus/pull/3771) [`024ef46`](https://github.com/Khan/perseus/commit/024ef46592113b75311545f48574b7a2a927fc52) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix table (and block math) text not scaling with the device font scale on mobile: Zoomable now fits content to the zoom-adjusted container width instead of cancelling out the CSS zoom applied for font enlargement

-   Updated dependencies [[`b5f7a73`](https://github.com/Khan/perseus/commit/b5f7a73e2fa7a75ded9abf73ab7d037153b0ed61), [`47f9f11`](https://github.com/Khan/perseus/commit/47f9f1167452aa9d91ca49f5525a22f0d01bbd13)]:
    -   @khanacademy/perseus-core@31.0.0
    -   @khanacademy/math-input@26.6.0
    -   @khanacademy/keypad-context@3.2.73
    -   @khanacademy/kmath@2.4.32
    -   @khanacademy/perseus-linter@5.1.13
    -   @khanacademy/perseus-score@8.12.5

## 79.2.0

### Minor Changes

-   [#3866](https://github.com/Khan/perseus/pull/3866) [`9ae69b7`](https://github.com/Khan/perseus/commit/9ae69b76efec9fd746be09e8e71cc413a42d5906) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Syncing deps to newest major versions of Wonder Blocks

### Patch Changes

-   [#3815](https://github.com/Khan/perseus/pull/3815) [`5e27b11`](https://github.com/Khan/perseus/commit/5e27b112bdeaabd6f4f2d0587838a7706eb0ef71) Thanks [@Evelas78](https://github.com/Evelas78)! - Adding analytics events to explore image modal for tracking amount of uses and how long users linger on the widget

-   Updated dependencies [[`9ae69b7`](https://github.com/Khan/perseus/commit/9ae69b76efec9fd746be09e8e71cc413a42d5906), [`5e27b11`](https://github.com/Khan/perseus/commit/5e27b112bdeaabd6f4f2d0587838a7706eb0ef71)]:
    -   @khanacademy/math-input@26.5.0
    -   @khanacademy/perseus-core@30.1.1
    -   @khanacademy/keypad-context@3.2.72
    -   @khanacademy/kmath@2.4.31
    -   @khanacademy/perseus-linter@5.1.12
    -   @khanacademy/perseus-score@8.12.4

## 79.1.2

### Patch Changes

-   [#3847](https://github.com/Khan/perseus/pull/3847) [`855f36d`](https://github.com/Khan/perseus/commit/855f36d9cef4fab5d67cf8a68c9df0309e117b15) Thanks [@Evelas78](https://github.com/Evelas78)! - Regression tests for sorter

-   [#3802](https://github.com/Khan/perseus/pull/3802) [`45feb6d`](https://github.com/Khan/perseus/commit/45feb6d3b32fd149f6a91c6e49344369eb4c8e62) Thanks [@Evelas78](https://github.com/Evelas78)! - Added multiple regression tests for the radio widget

-   [#3812](https://github.com/Khan/perseus/pull/3812) [`53b4221`](https://github.com/Khan/perseus/commit/53b42219e47a919a936e2f9847410d8467ec84fe) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync][numeric input] Add more regression stories for the Numeric Input widget

-   [#3859](https://github.com/Khan/perseus/pull/3859) [`eec5371`](https://github.com/Khan/perseus/commit/eec537190369c6c428aa96f715c6f46fa2a1c41a) Thanks [@benchristel](https://github.com/benchristel)! - The now-unused feature flag "input-number-to-numeric-input" has been removed.

-   [#3855](https://github.com/Khan/perseus/pull/3855) [`8d25dbd`](https://github.com/Khan/perseus/commit/8d25dbd2ac07b8584c0e6b81938cca63ba1b3059) Thanks [@benchristel](https://github.com/benchristel)! - The `grapher-to-interactive-graph` feature flag has been removed. Graphers now render as Interactive Graphs if they have a single available function type that is not `quadratic`.

-   [#3835](https://github.com/Khan/perseus/pull/3835) [`e5c4c92`](https://github.com/Khan/perseus/commit/e5c4c92d269a7eb6e2c9aa79536d6aa3505b32c3) Thanks [@jandrade](https://github.com/jandrade)! - Migrate Wonder Blocks font sizing from the deprecated `font.size` / `--wb-font-size` tokens to the newer `font.body.size` / `--wb-font-body-size` tokens. Sizes that have no `body` equivalent (`large`) now use the matching `font.heading.size` token.

-   Updated dependencies [[`eec5371`](https://github.com/Khan/perseus/commit/eec537190369c6c428aa96f715c6f46fa2a1c41a), [`4306c90`](https://github.com/Khan/perseus/commit/4306c9056d5ca6b5cc788e11ada2e1f1d4e5c669), [`8d25dbd`](https://github.com/Khan/perseus/commit/8d25dbd2ac07b8584c0e6b81938cca63ba1b3059)]:
    -   @khanacademy/perseus-core@30.1.0
    -   @khanacademy/keypad-context@3.2.71
    -   @khanacademy/kmath@2.4.30
    -   @khanacademy/math-input@26.4.44
    -   @khanacademy/perseus-linter@5.1.11
    -   @khanacademy/perseus-score@8.12.3

## 79.1.1

### Patch Changes

-   Updated dependencies [[`6dd4cb8`](https://github.com/Khan/perseus/commit/6dd4cb8d009d541cb40ca1c4498065cf9c3c0abf)]:
    -   @khanacademy/perseus-core@30.0.2
    -   @khanacademy/keypad-context@3.2.70
    -   @khanacademy/kmath@2.4.29
    -   @khanacademy/math-input@26.4.43
    -   @khanacademy/perseus-linter@5.1.10
    -   @khanacademy/perseus-score@8.12.2

## 79.1.0

### Minor Changes

-   [#3840](https://github.com/Khan/perseus/pull/3840) [`a9668ad`](https://github.com/Khan/perseus/commit/a9668ad2cfe0b5a392e026f89c5219ed2a7b9bb2) Thanks [@jeanettehead](https://github.com/jeanettehead)! - Hide matcher in the editor dropdown and show categorizer in the dropdown

### Patch Changes

-   [#3833](https://github.com/Khan/perseus/pull/3833) [`ea9fec7`](https://github.com/Khan/perseus/commit/ea9fec7d8682830f77adace875b9f2f2f0055ec1) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Makes calculator variant optional instead of null when calculator is set to false

-   [#3830](https://github.com/Khan/perseus/pull/3830) [`9036580`](https://github.com/Khan/perseus/commit/90365803208ac2fb416bc11f17ca5b8ade9a9856) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync][interactive graph] Add more regression stories for interactive graph

-   Updated dependencies [[`ea9fec7`](https://github.com/Khan/perseus/commit/ea9fec7d8682830f77adace875b9f2f2f0055ec1), [`3d2c95c`](https://github.com/Khan/perseus/commit/3d2c95c68056c859619dfd9d53000ae5c2868ab8)]:
    -   @khanacademy/perseus-core@30.0.1
    -   @khanacademy/keypad-context@3.2.69
    -   @khanacademy/kmath@2.4.28
    -   @khanacademy/math-input@26.4.42
    -   @khanacademy/perseus-linter@5.1.9
    -   @khanacademy/perseus-score@8.12.1

## 79.0.0

### Major Changes

-   [#3760](https://github.com/Khan/perseus/pull/3760) [`e2c9785`](https://github.com/Khan/perseus/commit/e2c97852f2507c32906b5bd5a51e70cd0ee711fe) Thanks [@benchristel](https://github.com/benchristel)! - The InputNumber widget code has been removed; widgets with type "input-number" will now render as NumericInput widgets. This involves a breaking change to the InputNumber widget types in data-schema. Callers should, as always, use the parser to migrate Perseus JSON to the latest schema version before using it, and avoid depending directly on the schema types.

### Patch Changes

-   [#3814](https://github.com/Khan/perseus/pull/3814) [`7b1a029`](https://github.com/Khan/perseus/commit/7b1a029e79a593111619b18e8e7bdf4f83907c20) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove flaky visual regression test

-   [#3803](https://github.com/Khan/perseus/pull/3803) [`01c43fd`](https://github.com/Khan/perseus/commit/01c43fd16b3b3ff10b62c81b8ace36178300fb15) Thanks [@handeyeco](https://github.com/handeyeco)! - Fix axes from getting cut off when they're on the edge of an InteractiveGraph

-   [#3818](https://github.com/Khan/perseus/pull/3818) [`457b590`](https://github.com/Khan/perseus/commit/457b590cee509df90d5558f9fef13291a1733e59) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Interactive Graph: Fix locked figure points clipped at the graph boundary

-   [#3820](https://github.com/Khan/perseus/pull/3820) [`a74d711`](https://github.com/Khan/perseus/commit/a74d711525237027983d875457ac52f0af368c11) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Pass apiOptions to the renderer used for choice content rendering

-   [#3817](https://github.com/Khan/perseus/pull/3817) [`f6a3591`](https://github.com/Khan/perseus/commit/f6a359129f37eeae8502e62c4fbe05a656aead86) Thanks [@Evelas78](https://github.com/Evelas78)! - Removed small divider when a gif doesn't have gif controls

-   Updated dependencies [[`e2c9785`](https://github.com/Khan/perseus/commit/e2c97852f2507c32906b5bd5a51e70cd0ee711fe), [`8dafe47`](https://github.com/Khan/perseus/commit/8dafe47147be7394c473aae1a6a275baf06b9dd0), [`e2c9785`](https://github.com/Khan/perseus/commit/e2c97852f2507c32906b5bd5a51e70cd0ee711fe)]:
    -   @khanacademy/perseus-score@8.12.0
    -   @khanacademy/perseus-linter@5.1.8
    -   @khanacademy/perseus-core@30.0.0
    -   @khanacademy/keypad-context@3.2.68
    -   @khanacademy/kmath@2.4.27
    -   @khanacademy/math-input@26.4.41

## 78.4.1

### Patch Changes

-   [#3800](https://github.com/Khan/perseus/pull/3800) [`e3a00c9f19`](https://github.com/Khan/perseus/commit/e3a00c9f1913cdfa4735a1999120cfcf525555a1) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader descriptions for absolute value graph`getAbsoluteValueCoefficients` now always returns coefficients instead of `undefined`: when the two control points share an x-coordinate the slope is `±Infinity`.

*   [#3811](https://github.com/Khan/perseus/pull/3811) [`aa520a1a5e`](https://github.com/Khan/perseus/commit/aa520a1a5ee6f493df8fd45d93fe0841bc83e451) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend

-   [#3804](https://github.com/Khan/perseus/pull/3804) [`dc3713f791`](https://github.com/Khan/perseus/commit/dc3713f79142cc5a5a9944723e9a56632ab43e19) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader descriptions for tangent graph

*   [#3806](https://github.com/Khan/perseus/pull/3806) [`e5828ffe4f`](https://github.com/Khan/perseus/commit/e5828ffe4faf5b4093e05b42986222f6d937c17b) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update Interactive Graph ungraded screen reader to read out the information about the graph is not graded

*   Updated dependencies [[`e3a00c9f19`](https://github.com/Khan/perseus/commit/e3a00c9f1913cdfa4735a1999120cfcf525555a1), [`aa520a1a5e`](https://github.com/Khan/perseus/commit/aa520a1a5ee6f493df8fd45d93fe0841bc83e451)]:
    -   @khanacademy/kmath@2.4.26
    -   @khanacademy/perseus-score@8.11.10
    -   @khanacademy/math-input@26.4.40
    -   @khanacademy/perseus-linter@5.1.7

## 78.4.0

### Minor Changes

-   [#3731](https://github.com/Khan/perseus/pull/3731) [`c363a6d0c8`](https://github.com/Khan/perseus/commit/c363a6d0c8be15d4a41c4000678c89a08658cca5) Thanks [@handeyeco](https://github.com/handeyeco)! - Add support for "centered" text alignment in NumericInputs. This replaces `rightAlign` with `textAlign` in NumericInputs widgetOptions requiring a major bump for NumericInput.

### Patch Changes

-   Updated dependencies [[`c363a6d0c8`](https://github.com/Khan/perseus/commit/c363a6d0c8be15d4a41c4000678c89a08658cca5)]:
    -   @khanacademy/perseus-core@29.0.0
    -   @khanacademy/keypad-context@3.2.67
    -   @khanacademy/kmath@2.4.25
    -   @khanacademy/math-input@26.4.39
    -   @khanacademy/perseus-linter@5.1.6
    -   @khanacademy/perseus-score@8.11.9

## 78.3.0

### Minor Changes

-   [#3749](https://github.com/Khan/perseus/pull/3749) [`c04bfdc6f7`](https://github.com/Khan/perseus/commit/c04bfdc6f74056d439803b0a2ae2fc03ac5615f4) Thanks [@EmiliaPalaghita](https://github.com/EmiliaPalaghita)! - Render visible point labels on interactive graphs when the `perseus-enable-point-label-field` flag is on and the graph's `showPointLabels` field is true. Labels reposition to stay on-canvas when a point is near a graph edge. Supported on all interactive graph types except `vector` and `none`.

*   [#3770](https://github.com/Khan/perseus/pull/3770) [`8d6ed38862`](https://github.com/Khan/perseus/commit/8d6ed3886288b5fb511c83dc17efeb965ca2692a) Thanks [@nishasy](https://github.com/nishasy)! - Add feature flag for renderer upgrade

### Patch Changes

-   [#3786](https://github.com/Khan/perseus/pull/3786) [`f8638119b2`](https://github.com/Khan/perseus/commit/f8638119b2e8db68d645512e49c9ed59ce2287eb) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader descriptions for exponential graph

*   [#3798](https://github.com/Khan/perseus/pull/3798) [`e08a75689a`](https://github.com/Khan/perseus/commit/e08a75689a2985d535e55779d7cac82ad17b630e) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader descriptions for logarithm graph

-   [#3763](https://github.com/Khan/perseus/pull/3763) [`a7edbbc724`](https://github.com/Khan/perseus/commit/a7edbbc7243ad8ac129f9b922bd7af2b065465b0) Thanks [@Evelas78](https://github.com/Evelas78)! - Remove pause/play button for single frame gifs

*   [#3795](https://github.com/Khan/perseus/pull/3795) [`81c16ed65f`](https://github.com/Khan/perseus/commit/81c16ed65f0b43ed94c52ada32890b72cb30dfe1) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix Safari point-label scroll jitter in interactive graph editor

-   [#3787](https://github.com/Khan/perseus/pull/3787) [`6202a5d446`](https://github.com/Khan/perseus/commit/6202a5d446bcfec34514d36301b7acb6863d4c39) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Editor] Improve contrast of editor controls when editing is disabled

*   [#3699](https://github.com/Khan/perseus/pull/3699) [`d34f9758e6`](https://github.com/Khan/perseus/commit/d34f9758e677dc511efb5e6f4c5a463bf664da23) Thanks [@Myranae](https://github.com/Myranae)! - Add scoped AGENTS.md instruction files at repo root, packages/perseus, and packages/perseus/src/widgets; replace CLAUDE.md with symlinks to AGENTS.md so all AI tools read the same canonical source.

-   [#3799](https://github.com/Khan/perseus/pull/3799) [`f65a065bff`](https://github.com/Khan/perseus/commit/f65a065bff62cb5f6cd8980e07f1ca4f7cf3078c) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Update screen reader descriptions for vector graph

-   Updated dependencies [[`c04bfdc6f7`](https://github.com/Khan/perseus/commit/c04bfdc6f74056d439803b0a2ae2fc03ac5615f4), [`a2c520acb9`](https://github.com/Khan/perseus/commit/a2c520acb9b05f99ce6455a2871b71fbd081deb1), [`8d6ed38862`](https://github.com/Khan/perseus/commit/8d6ed3886288b5fb511c83dc17efeb965ca2692a), [`c9f6ab2e24`](https://github.com/Khan/perseus/commit/c9f6ab2e2478c8be5c9a729c2fd5c0c4e7612ec3)]:
    -   @khanacademy/perseus-core@28.3.0
    -   @khanacademy/pure-markdown@2.3.0
    -   @khanacademy/keypad-context@3.2.66
    -   @khanacademy/kmath@2.4.24
    -   @khanacademy/math-input@26.4.38
    -   @khanacademy/perseus-linter@5.1.5
    -   @khanacademy/perseus-score@8.11.8

## 78.2.0

### Minor Changes

-   [#3780](https://github.com/Khan/perseus/pull/3780) [`115a086eaa`](https://github.com/Khan/perseus/commit/115a086eaa3f042c654682a7df153e2437d7bdee) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Updates answer area to include calculator variant

### Patch Changes

-   Updated dependencies [[`115a086eaa`](https://github.com/Khan/perseus/commit/115a086eaa3f042c654682a7df153e2437d7bdee)]:
    -   @khanacademy/perseus-core@28.2.0
    -   @khanacademy/keypad-context@3.2.65
    -   @khanacademy/kmath@2.4.23
    -   @khanacademy/math-input@26.4.37
    -   @khanacademy/perseus-linter@5.1.4
    -   @khanacademy/perseus-score@8.11.7

## 78.1.0

### Minor Changes

-   [#3743](https://github.com/Khan/perseus/pull/3743) [`8c93ca9a97`](https://github.com/Khan/perseus/commit/8c93ca9a979c5769c8b961ffa9f1baf0353a22f2) Thanks [@benchristel](https://github.com/benchristel)! - When the `grapher-to-interactive-graph` feature flag is on, render Grapher widgets using the Interactive Graph UI components.

### Patch Changes

-   [#3744](https://github.com/Khan/perseus/pull/3744) [`af9eb1c495`](https://github.com/Khan/perseus/commit/af9eb1c4951aa6d77e41ff848ba4be168e21a980) Thanks [@Myranae](https://github.com/Myranae)! - Convert hardcoded colors and fonts in math-input components to semantic tokens (cursor-handle, keypad-button, navigation-button)

*   [#3777](https://github.com/Khan/perseus/pull/3777) [`af7027bb2f`](https://github.com/Khan/perseus/commit/af7027bb2f5bb06a73880cba031759bedb6d0196) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Editor] Editor label fix + editor styling/type modernization

-   [#3784](https://github.com/Khan/perseus/pull/3784) [`dd8d25c7df`](https://github.com/Khan/perseus/commit/dd8d25c7df584b86f96d1011125a5eba9d423b79) Thanks [@benchristel](https://github.com/benchristel)! - Internal: `WidgetLogic.version` is now the source of truth for widget versions.

*   [#3781](https://github.com/Khan/perseus/pull/3781) [`2a7a4c8189`](https://github.com/Khan/perseus/commit/2a7a4c8189372950fc512bea426880b19c184fbb) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend commit 1c75dbe1da3f9987d58cebe0a8186fbfba7433c7

-   [#3789](https://github.com/Khan/perseus/pull/3789) [`a4951c31a0`](https://github.com/Khan/perseus/commit/a4951c31a040784b6cefec96efbc28b55360f1fa) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend commit 6eb7b7f91562c2d8c7ba19ba73c832e0d0169649

*   [#3778](https://github.com/Khan/perseus/pull/3778) [`df41413dba`](https://github.com/Khan/perseus/commit/df41413dbab119d44490792773c3f394526a11dd) Thanks [@Myranae](https://github.com/Myranae)! - Increase delay on flaky TeX Chromatic snapshot for Matcher

-   [#3785](https://github.com/Khan/perseus/pull/3785) [`be10fbbe03`](https://github.com/Khan/perseus/commit/be10fbbe03e9c2afa557a93ced9708b71237daeb) Thanks [@benchristel](https://github.com/benchristel)! - Internal: a magical comment that was once needed to make the build work is no longer needed and has been removed.

-   Updated dependencies [[`af9eb1c495`](https://github.com/Khan/perseus/commit/af9eb1c4951aa6d77e41ff848ba4be168e21a980), [`2202d565ab`](https://github.com/Khan/perseus/commit/2202d565ab15e953cb386f764a74cddd6f93774b), [`8c93ca9a97`](https://github.com/Khan/perseus/commit/8c93ca9a979c5769c8b961ffa9f1baf0353a22f2), [`dd8d25c7df`](https://github.com/Khan/perseus/commit/dd8d25c7df584b86f96d1011125a5eba9d423b79), [`2a7a4c8189`](https://github.com/Khan/perseus/commit/2a7a4c8189372950fc512bea426880b19c184fbb), [`a4951c31a0`](https://github.com/Khan/perseus/commit/a4951c31a040784b6cefec96efbc28b55360f1fa)]:
    -   @khanacademy/math-input@26.4.36
    -   @khanacademy/perseus-core@28.1.0
    -   @khanacademy/keypad-context@3.2.64
    -   @khanacademy/kmath@2.4.22
    -   @khanacademy/perseus-linter@5.1.3
    -   @khanacademy/perseus-score@8.11.6

## 78.0.1

### Patch Changes

-   [#3737](https://github.com/Khan/perseus/pull/3737) [`0e26d60e5e`](https://github.com/Khan/perseus/commit/0e26d60e5e7b782f81a1445399a359ee4f0a0e98) Thanks [@nishasy](https://github.com/nishasy)! - [Color Sync] Add more regression stories for the Definition widget

*   [#3769](https://github.com/Khan/perseus/pull/3769) [`5dae3ba80d`](https://github.com/Khan/perseus/commit/5dae3ba80de095af5980e9893319b17c79ba1b42) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix a Safari hard-freeze when rendering graphie images with TeX labels: graphie label positioning now waits for `document.fonts.ready` at most once instead of re-checking `document.fonts.status`, which Safari can leave at "loading" while `ready` is already resolved (WebKit bugs 174030, 225790), causing an infinite microtask loop

-   [#3755](https://github.com/Khan/perseus/pull/3755) [`0f5e14e2c9`](https://github.com/Khan/perseus/commit/0f5e14e2c9be14dfe5fea3aa328b2c9649b9cbf4) Thanks [@nishasy](https://github.com/nishasy)! - [Video] Fix video widget alignment

*   [#3758](https://github.com/Khan/perseus/pull/3758) [`872736f394`](https://github.com/Khan/perseus/commit/872736f39410deceff1a1b7943205ea076aae214) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Re-order graph instructions so screen readers hear them first

-   [#3754](https://github.com/Khan/perseus/pull/3754) [`18aba08759`](https://github.com/Khan/perseus/commit/18aba087593846209979e85c07c79959893f2ca0) Thanks [@Evelas78](https://github.com/Evelas78)! - Updated dropdown orders, defaults, and names for interactive graphs

-   Updated dependencies [[`0f5e14e2c9`](https://github.com/Khan/perseus/commit/0f5e14e2c9be14dfe5fea3aa328b2c9649b9cbf4), [`18aba08759`](https://github.com/Khan/perseus/commit/18aba087593846209979e85c07c79959893f2ca0), [`1174386773`](https://github.com/Khan/perseus/commit/1174386773fa0bf7fffd479951278141cccba4b1)]:
    -   @khanacademy/perseus-core@28.0.1
    -   @khanacademy/perseus-linter@5.1.2
    -   @khanacademy/keypad-context@3.2.63
    -   @khanacademy/kmath@2.4.21
    -   @khanacademy/math-input@26.4.35
    -   @khanacademy/perseus-score@8.11.5

## 78.0.0

### Major Changes

-   [#3689](https://github.com/Khan/perseus/pull/3689) [`4a130c0367`](https://github.com/Khan/perseus/commit/4a130c0367d9e83953c4b37c19881f81437bca39) Thanks [@benchristel](https://github.com/benchristel)! - Unused and deprecated APIOptions and renderer props have been removed. Callers should stop passing these options, as they will have no effect.

### Patch Changes

-   [#3752](https://github.com/Khan/perseus/pull/3752) [`aef2d70b3c`](https://github.com/Khan/perseus/commit/aef2d70b3c68ae8ca1bcf2b13afea8797c69aa64) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove aria-live from interactive-graph in favor of using the WB Annoucer recently added logic

*   [#3748](https://github.com/Khan/perseus/pull/3748) [`a81c4ad5dd`](https://github.com/Khan/perseus/commit/a81c4ad5dd7c89744e88ae1dde37d5c5b81bcc91) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (cleanup) | Remove unused styles

*   Updated dependencies [[`444c57276e`](https://github.com/Khan/perseus/commit/444c57276e241bc9193a62d06655b955d3b0888a), [`7bf9c46454`](https://github.com/Khan/perseus/commit/7bf9c46454af953213ac8bdceba0bbda9e31e70d), [`9c8873aab0`](https://github.com/Khan/perseus/commit/9c8873aab0b04775ff4aa45cabff8e1368254933)]:
    -   @khanacademy/perseus-core@28.0.0
    -   @khanacademy/keypad-context@3.2.62
    -   @khanacademy/kmath@2.4.20
    -   @khanacademy/math-input@26.4.34
    -   @khanacademy/perseus-linter@5.1.1
    -   @khanacademy/perseus-score@8.11.4

## 77.11.0

### Minor Changes

-   [#3742](https://github.com/Khan/perseus/pull/3742) [`d15912407c`](https://github.com/Khan/perseus/commit/d15912407c8bac67bbd68a13487d7ad453da2f81) Thanks [@nishasy](https://github.com/nishasy)! - [Image] Remove gif flag, make gif controls permanent

*   [#3725](https://github.com/Khan/perseus/pull/3725) [`9c601da23f`](https://github.com/Khan/perseus/commit/9c601da23fb67a0de9af0694fe0f877998b70c88) Thanks [@EmiliaPalaghita](https://github.com/EmiliaPalaghita)! - Add new JSON field "showPointLabels" for interactive graphs. When set, every movable point gets a visible on-canvas label driven by the matching `pointLabels[i]` entry. `pointLabels` is required whenever `showPointLabels` is true (enforced by the interactive-graph-widget-error lint rule).

### Patch Changes

-   [#3678](https://github.com/Khan/perseus/pull/3678) [`5d4625eb73`](https://github.com/Khan/perseus/commit/5d4625eb735e266fd2986d4efe9e7fa461caa0ad) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Quadratic Graph

*   [#3718](https://github.com/Khan/perseus/pull/3718) [`7ba77bb3e5`](https://github.com/Khan/perseus/commit/7ba77bb3e5e62da886f63090154b623148bad298) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Refactor movable-line

-   [#3732](https://github.com/Khan/perseus/pull/3732) [`40491377ee`](https://github.com/Khan/perseus/commit/40491377eeb55fbb1bfe6b36ba2451eabf7a02c4) Thanks [@Evelas78](https://github.com/Evelas78)! - Added role="figure" to the mafs-graph

*   [#3729](https://github.com/Khan/perseus/pull/3729) [`fcd76e42c0`](https://github.com/Khan/perseus/commit/fcd76e42c0cecd17c4d5b012be625b0928fb3551) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add test to catch typo in translation e.g. %(word) -> \$(word)s

-   [#3701](https://github.com/Khan/perseus/pull/3701) [`7ccf7fbc8f`](https://github.com/Khan/perseus/commit/7ccf7fbc8f6d00cf98aafdd0921ffcad569bffd3) Thanks [@Myranae](https://github.com/Myranae)! - Migrate sortable fonts and colors to semantic tokens and add regression stories

*   [#3703](https://github.com/Khan/perseus/pull/3703) [`5d00f57022`](https://github.com/Khan/perseus/commit/5d00f57022f609724bccd781686e6db821856b2c) Thanks [@Myranae](https://github.com/Myranae)! - Convert expression widget related files to use semantic tokens

-   [#3733](https://github.com/Khan/perseus/pull/3733) [`6f711cfcf9`](https://github.com/Khan/perseus/commit/6f711cfcf9bf6a4961fee47ea596176307153a22) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Absolute Value graph.

*   [#3736](https://github.com/Khan/perseus/pull/3736) [`1cd01a4550`](https://github.com/Khan/perseus/commit/1cd01a4550a35e10f7f88f5e83fa3f91ccb82996) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Exponential graph.

-   [#3735](https://github.com/Khan/perseus/pull/3735) [`dcc83bdbf8`](https://github.com/Khan/perseus/commit/dcc83bdbf89c55273683d64d6b566e4b67f1494d) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Logarithm graph.

*   [#3734](https://github.com/Khan/perseus/pull/3734) [`b4d94b3c09`](https://github.com/Khan/perseus/commit/b4d94b3c09bcd773427f25f71dfd2a8c4154ddad) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Tangent graph.

*   Updated dependencies [[`d15912407c`](https://github.com/Khan/perseus/commit/d15912407c8bac67bbd68a13487d7ad453da2f81), [`9c601da23f`](https://github.com/Khan/perseus/commit/9c601da23fb67a0de9af0694fe0f877998b70c88), [`ec0ce8d61a`](https://github.com/Khan/perseus/commit/ec0ce8d61a8f8565acba672fe249723d025f88fc), [`5d00f57022`](https://github.com/Khan/perseus/commit/5d00f57022f609724bccd781686e6db821856b2c)]:
    -   @khanacademy/perseus-core@27.4.0
    -   @khanacademy/perseus-linter@5.1.0
    -   @khanacademy/math-input@26.4.33
    -   @khanacademy/keypad-context@3.2.61
    -   @khanacademy/kmath@2.4.19
    -   @khanacademy/perseus-score@8.11.3

## 77.10.2

### Patch Changes

-   [#3727](https://github.com/Khan/perseus/pull/3727) [`b44f34d355`](https://github.com/Khan/perseus/commit/b44f34d355d152dd97bb5d2fb95183d887c53073) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Definition] Fix typo in translation

## 77.10.1

### Patch Changes

-   [#3695](https://github.com/Khan/perseus/pull/3695) [`219272532b`](https://github.com/Khan/perseus/commit/219272532b64194d6a0f4fda235a2c90e3163f72) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Explanation] Add more visual regression tests

*   [#3671](https://github.com/Khan/perseus/pull/3671) [`bbde9057fc`](https://github.com/Khan/perseus/commit/bbde9057fce4d92ce363d83635272e5861e203eb) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync] Add more image regression stories

-   [#3713](https://github.com/Khan/perseus/pull/3713) [`d0fa621849`](https://github.com/Khan/perseus/commit/d0fa621849ce551bf71900d3040502193a8178ab) Thanks [@Myranae](https://github.com/Myranae)! - [Graded group set] Fix pip indicators broken on iOS/mobile — restore `list-style:none` and add `role="list"` to the indicator `<ul>`

*   [#3719](https://github.com/Khan/perseus/pull/3719) [`117786801c`](https://github.com/Khan/perseus/commit/117786801c597b88aeb65608ae5d75d1d373774f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of a new dropdown in Storybook to allow turning on Feature Flags

-   [#3676](https://github.com/Khan/perseus/pull/3676) [`c3c7aafa48`](https://github.com/Khan/perseus/commit/c3c7aafa48f5e252a78b532511b7df2429d55c7e) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Angle Graph

*   [#3675](https://github.com/Khan/perseus/pull/3675) [`29041d51fe`](https://github.com/Khan/perseus/commit/29041d51fe5c8de887929eba6216ffdafb908e01) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Polygon graphs.

-   [#3721](https://github.com/Khan/perseus/pull/3721) [`14b6e0b58d`](https://github.com/Khan/perseus/commit/14b6e0b58df552178b1598d26e8a9028f423b0ec) Thanks [@Evelas78](https://github.com/Evelas78)! - Changed removed tail dot and increased sizing for arrow head and line for vector graphs

*   [#3708](https://github.com/Khan/perseus/pull/3708) [`6f29b86f0b`](https://github.com/Khan/perseus/commit/6f29b86f0b917e7acac63ffb5638ba87cf8f9ea6) Thanks [@Evelas78](https://github.com/Evelas78)! - Updated strings.ts to store the screenreader's aria-label string for definition widget

-   [#3691](https://github.com/Khan/perseus/pull/3691) [`c244b3e4fe`](https://github.com/Khan/perseus/commit/c244b3e4fe3c3fed5291240bcd8b3e29c5602250) Thanks [@handeyeco](https://github.com/handeyeco)! - Don't show ungraded text for 'none' graph

*   [#3677](https://github.com/Khan/perseus/pull/3677) [`c6e7cd2e72`](https://github.com/Khan/perseus/commit/c6e7cd2e7229477e17de48331b11b663eac57e9a) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Sinusoid Graph

-   [#3717](https://github.com/Khan/perseus/pull/3717) [`23e9ad00f6`](https://github.com/Khan/perseus/commit/23e9ad00f6a364aecdbcb091d399f10235227a79) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Fix line ends bending in for Linear / Ray interactive graphs

*   [#3704](https://github.com/Khan/perseus/pull/3704) [`94d0a94623`](https://github.com/Khan/perseus/commit/94d0a94623e0e8ea9975dc354f5e5954cfc89f06) Thanks [@Myranae](https://github.com/Myranae)! - Fix GIF related visual regression stories for image

-   [#3687](https://github.com/Khan/perseus/pull/3687) [`58dbd0f93f`](https://github.com/Khan/perseus/commit/58dbd0f93fdcd5d48eea90f4577db4082708b0cb) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Linear System graph.

*   [#3683](https://github.com/Khan/perseus/pull/3683) [`11d53cb5df`](https://github.com/Khan/perseus/commit/11d53cb5df388a7dbf3bf14f7d26bfc12e3fef3d) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Linear graph.

-   [#3685](https://github.com/Khan/perseus/pull/3685) [`3e96e9ec8c`](https://github.com/Khan/perseus/commit/3e96e9ec8c906625d58ad3e36cc85f9249e0296b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Ray graph.

*   [#3688](https://github.com/Khan/perseus/pull/3688) [`00fa96087f`](https://github.com/Khan/perseus/commit/00fa96087f8668da07115ce1c39e01aa07785254) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Segment graph.

-   [#3686](https://github.com/Khan/perseus/pull/3686) [`84bcfbbe29`](https://github.com/Khan/perseus/commit/84bcfbbe29ed01890bcc0a2805b13ff0fcff2e83) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Use WB Announcer in Vector graph.

-   Updated dependencies [[`219272532b`](https://github.com/Khan/perseus/commit/219272532b64194d6a0f4fda235a2c90e3163f72), [`c27fb0f232`](https://github.com/Khan/perseus/commit/c27fb0f232d030c8a232191ccfaa2f63386f86ba), [`b8145a718b`](https://github.com/Khan/perseus/commit/b8145a718b43e6ce78f304296e953ed07341c207)]:
    -   @khanacademy/perseus-core@27.3.0
    -   @khanacademy/perseus-linter@5.0.15
    -   @khanacademy/keypad-context@3.2.60
    -   @khanacademy/kmath@2.4.18
    -   @khanacademy/math-input@26.4.32
    -   @khanacademy/perseus-score@8.11.2

## 77.10.0

### Minor Changes

-   [#3672](https://github.com/Khan/perseus/pull/3672) [`981288fe1e`](https://github.com/Khan/perseus/commit/981288fe1e389a306b58ded8f29a392f016cb224) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire pointLabels through line and ray graphs for custom points label

*   [#3696](https://github.com/Khan/perseus/pull/3696) [`0833037482`](https://github.com/Khan/perseus/commit/08330374821667e7ae2221aab166589dced85ab6) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire pointLabels through curve graphs (quadratic, sinusoid, tangent, exponential, logarithm) for custom points label

-   [#3669](https://github.com/Khan/perseus/pull/3669) [`623a29ebc5`](https://github.com/Khan/perseus/commit/623a29ebc570741fff733a8e1aaaa8685886bc7d) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire pointLabels through polygon graphs for custom points label

*   [#3673](https://github.com/Khan/perseus/pull/3673) [`3b3cf95a25`](https://github.com/Khan/perseus/commit/3b3cf95a25ebb57c36166bbe3ad76f34bf543dcf) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire pointLabels through linear-system and segment graphs for custom points label

-   [#3643](https://github.com/Khan/perseus/pull/3643) [`70575e72ca`](https://github.com/Khan/perseus/commit/70575e72ca30d6c8e3dcd9354c2ce6c71d3e12cc) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire `pointLabels` through point graphs so authors can provide custom screen-reader labels (e.g. "T") that match the question prompt instead of the generic "Point 1". Adds an inline name field next to each coordinate row in the editor under "Start coordinates", a one-line author tip, and the underlying state/helper plumbing reusable by the remaining graph types in follow-up PRs (LEMS-3995).

*   [#3697](https://github.com/Khan/perseus/pull/3697) [`551f687046`](https://github.com/Khan/perseus/commit/551f687046de02f2199e1488ae6fb92e27f9b534) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Wire pointLabels through special-shape graphs (angle, circle, absolute-value)

### Patch Changes

-   [#3661](https://github.com/Khan/perseus/pull/3661) [`ad739d77c9`](https://github.com/Khan/perseus/commit/ad739d77c9124266b13e77949212f5ef1b60b0ad) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Renderer] Add regression stories for text

*   [#3644](https://github.com/Khan/perseus/pull/3644) [`4358b33694`](https://github.com/Khan/perseus/commit/4358b33694a2d531073038b879ec84ce985889e4) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Address a bug in Safari that causes the fade zone to partially overlay choice content

-   [#3707](https://github.com/Khan/perseus/pull/3707) [`e2e53d4b81`](https://github.com/Khan/perseus/commit/e2e53d4b81922b16f5655db9323ee17b25262136) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend commit f89b0c2a550bdefe04d9a9dc2d17b2c401c0e797

*   [#3702](https://github.com/Khan/perseus/pull/3702) [`f058f83b49`](https://github.com/Khan/perseus/commit/f058f83b495ac0faf50265252a99d0b06404e485) Thanks [@Evelas78](https://github.com/Evelas78)! - Added a label to define what the definition widget button does for screenreaders

-   [#3682](https://github.com/Khan/perseus/pull/3682) [`3c8712c329`](https://github.com/Khan/perseus/commit/3c8712c3292220489476170863396872f56613d2) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix screen reader text for point graph to include the pointLabel, custom point label

*   [#3694](https://github.com/Khan/perseus/pull/3694) [`9e818db282`](https://github.com/Khan/perseus/commit/9e818db282d3d0594f7fa84228ce3cfac490cc17) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Refactor linear, point, polygon, and ray graphs to use usePointAriaLabel instead of buildPointAriaLabel

-   [#3674](https://github.com/Khan/perseus/pull/3674) [`625791bd32`](https://github.com/Khan/perseus/commit/625791bd32ebe10a477aedc3c593209892c149b3) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Point graph events.

-   Updated dependencies [[`e2e53d4b81`](https://github.com/Khan/perseus/commit/e2e53d4b81922b16f5655db9323ee17b25262136), [`981288fe1e`](https://github.com/Khan/perseus/commit/981288fe1e389a306b58ded8f29a392f016cb224), [`3b3cf95a25`](https://github.com/Khan/perseus/commit/3b3cf95a25ebb57c36166bbe3ad76f34bf543dcf)]:
    -   @khanacademy/math-input@26.4.31
    -   @khanacademy/perseus-core@27.2.0
    -   @khanacademy/keypad-context@3.2.59
    -   @khanacademy/kmath@2.4.17
    -   @khanacademy/perseus-linter@5.0.14
    -   @khanacademy/perseus-score@8.11.1

## 77.9.0

### Minor Changes

-   [#3642](https://github.com/Khan/perseus/pull/3642) [`471e3f65ef`](https://github.com/Khan/perseus/commit/471e3f65ef07ad4d09d886e77aa271d61b304237) Thanks [@nishasy](https://github.com/nishasy)! - [Image] Remove scale flag and old sizing logic (make scale feature permanent)

### Patch Changes

-   [#3665](https://github.com/Khan/perseus/pull/3665) [`9deb75be8b`](https://github.com/Khan/perseus/commit/9deb75be8b0300e7e9b87d800114af7a919af8c8) Thanks [@handeyeco](https://github.com/handeyeco)! - Comment out two flaky Chromatic tests

*   [#3660](https://github.com/Khan/perseus/pull/3660) [`4e74d94fc0`](https://github.com/Khan/perseus/commit/4e74d94fc0356d6769e7750ad301e3c9c6b08bc8) Thanks [@nishasy](https://github.com/nishasy)! - [Image] Make Graphie wait for fonts to load before calculating margins

-   [#3652](https://github.com/Khan/perseus/pull/3652) [`bb54314662`](https://github.com/Khan/perseus/commit/bb543146628f673a605893586813b146e0bc4f46) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove a11y lint warning in perseus-api.tsx

*   [#3646](https://github.com/Khan/perseus/pull/3646) [`e2e2132ab1`](https://github.com/Khan/perseus/commit/e2e2132ab1e85329d23587acfe7669ae7bc35ce7) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Interactive Graph] Add WB Announcer to Circle events.

*   Updated dependencies [[`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`202290e1f7`](https://github.com/Khan/perseus/commit/202290e1f7bd4666a5a65be4e77fdae6157e661f), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`3d273354ee`](https://github.com/Khan/perseus/commit/3d273354ee034abfbda4fa395bdbae2ae097c3e2), [`2c1a5a4a7b`](https://github.com/Khan/perseus/commit/2c1a5a4a7b690258f9537a33154ef2f7f8090aa6), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`471e3f65ef`](https://github.com/Khan/perseus/commit/471e3f65ef07ad4d09d886e77aa271d61b304237), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d), [`899b92fdc7`](https://github.com/Khan/perseus/commit/899b92fdc7dbbceabec6b64fc6649edb126fdf4d)]:
    -   @khanacademy/perseus-score@8.11.0
    -   @khanacademy/perseus-linter@5.0.13
    -   @khanacademy/perseus-core@27.1.0
    -   @khanacademy/keypad-context@3.2.58
    -   @khanacademy/kmath@2.4.16
    -   @khanacademy/math-input@26.4.30

## 77.8.0

### Minor Changes

-   [#3649](https://github.com/Khan/perseus/pull/3649) [`033719a753`](https://github.com/Khan/perseus/commit/033719a753b2f12721301e7abd2cff8d63ed9ba6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Render input-number widgets using NumericInput when the `input-number-to-numeric-input` flag is on. Add the missing `percent` entry to NumericInput's example strings.

*   [#3514](https://github.com/Khan/perseus/pull/3514) [`08fe06e533`](https://github.com/Khan/perseus/commit/08fe06e5335eb23174b9642535f41c914d83023a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Allowing all appropriate graph types to have points placed on the graph edge.

### Patch Changes

-   [#3651](https://github.com/Khan/perseus/pull/3651) [`2610300448`](https://github.com/Khan/perseus/commit/2610300448fe6a1f5e26e84097dbeb6184896550) Thanks [@handeyeco](https://github.com/handeyeco)! - - Use button, not clickable div, in CollapsedRow.
    -   Remove redundent "role" field on MockWidget.

*   [#3663](https://github.com/Khan/perseus/pull/3663) [`8cd7b5a87c`](https://github.com/Khan/perseus/commit/8cd7b5a87c356075cab29c078017bdf63fbd3534) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix jumping/drift when dragging an Interactive Graph polygon on mobile. The polygon now dispatches the anchor's absolute target position rather than a delta computed against potentially-stale render state (mirrors the MovableLine fix in #3493).

-   [#3655](https://github.com/Khan/perseus/pull/3655) [`3eb135c586`](https://github.com/Khan/perseus/commit/3eb135c586531f1a9b82d9ba853a942819204a88) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert clickable span into a button (within a test)

*   [#3657](https://github.com/Khan/perseus/pull/3657) [`dc421a2643`](https://github.com/Khan/perseus/commit/dc421a2643b686d434c52ba629ab8502c60e4217) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Minor fixes for A11Y

-   [#3659](https://github.com/Khan/perseus/pull/3659) [`c69e69a523`](https://github.com/Khan/perseus/commit/c69e69a523b942628b6c1cbe824c1521e878646f) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove interactive graph phase 2 remaining feature flags: interactive-graph-vector, interactive-graph-not-scored

*   [#3616](https://github.com/Khan/perseus/pull/3616) [`cea006d282`](https://github.com/Khan/perseus/commit/cea006d282a4abf8fb1eb2ea8bb2dcea9e315ee5) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Resolve several Safari-based issues for the Interactive Graph's Circle graph

*   Updated dependencies [[`58ff08bdd0`](https://github.com/Khan/perseus/commit/58ff08bdd0cf40fbb18fdc7a433c71bd19a89f22), [`c69e69a523`](https://github.com/Khan/perseus/commit/c69e69a523b942628b6c1cbe824c1521e878646f)]:
    -   @khanacademy/math-input@26.4.29
    -   @khanacademy/perseus-core@27.0.3
    -   @khanacademy/keypad-context@3.2.57
    -   @khanacademy/kmath@2.4.15
    -   @khanacademy/perseus-linter@5.0.12
    -   @khanacademy/perseus-score@8.10.5

## 77.7.2

### Patch Changes

-   Updated dependencies [[`33e55752df`](https://github.com/Khan/perseus/commit/33e55752df5dcec46ed53f73fa85d07d96ba6cce)]:
    -   @khanacademy/perseus-core@27.0.2
    -   @khanacademy/perseus-score@8.10.4
    -   @khanacademy/keypad-context@3.2.56
    -   @khanacademy/kmath@2.4.14
    -   @khanacademy/math-input@26.4.28
    -   @khanacademy/perseus-linter@5.0.11

## 77.7.1

### Patch Changes

-   Updated dependencies [[`e8ee170764`](https://github.com/Khan/perseus/commit/e8ee170764aad3efc6c67867cabf43bdcf4b0606)]:
    -   @khanacademy/perseus-core@27.0.1
    -   @khanacademy/keypad-context@3.2.55
    -   @khanacademy/kmath@2.4.13
    -   @khanacademy/math-input@26.4.27
    -   @khanacademy/perseus-linter@5.0.10
    -   @khanacademy/perseus-score@8.10.3

## 77.7.0

### Minor Changes

-   [#3637](https://github.com/Khan/perseus/pull/3637) [`aa023ec494`](https://github.com/Khan/perseus/commit/aa023ec494b32282ebd3ffde7bbfb362680976ad) Thanks [@handeyeco](https://github.com/handeyeco)! - Deprecate EditorJsonify

### Patch Changes

-   [#3645](https://github.com/Khan/perseus/pull/3645) [`68d9e6c074`](https://github.com/Khan/perseus/commit/68d9e6c074d5a66402976296c0299983b65db84a) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend

*   [#3619](https://github.com/Khan/perseus/pull/3619) [`1f56144658`](https://github.com/Khan/perseus/commit/1f56144658d34237c7cd8a36ddd356d9f8796244) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding new Announcer functionality to Interactive Graph.

-   [#3622](https://github.com/Khan/perseus/pull/3622) [`ca5ec49c99`](https://github.com/Khan/perseus/commit/ca5ec49c9995bd24675bd6fd6966415660a9032c) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Color] Apply color filter to images and math when in dark mode

-   Updated dependencies [[`68d9e6c074`](https://github.com/Khan/perseus/commit/68d9e6c074d5a66402976296c0299983b65db84a), [`20281f8c3d`](https://github.com/Khan/perseus/commit/20281f8c3d4652e8673fcf2ccda7b8ca58f6e02f), [`135eaf6c33`](https://github.com/Khan/perseus/commit/135eaf6c330bd3b5092bda458d2b90d450e7d9a5), [`0238831094`](https://github.com/Khan/perseus/commit/02388310944ab6bd959d465014d15386bcf9854d)]:
    -   @khanacademy/math-input@26.4.26
    -   @khanacademy/perseus-core@27.0.0
    -   @khanacademy/keypad-context@3.2.54
    -   @khanacademy/kmath@2.4.12
    -   @khanacademy/perseus-linter@5.0.9
    -   @khanacademy/perseus-score@8.10.2

## 77.6.2

### Patch Changes

-   [#3623](https://github.com/Khan/perseus/pull/3623) [`1bb975bd5d`](https://github.com/Khan/perseus/commit/1bb975bd5d0cb145e4f3f4830a343d9a066a67b7) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync] Convert radio font and colors to semantic tokens

*   [#3632](https://github.com/Khan/perseus/pull/3632) [`90f02b5973`](https://github.com/Khan/perseus/commit/90f02b59734758a12bb5832e09cdecdac86ba136) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync] Update Radio widget regression stories to use best practices

*   Updated dependencies [[`1a7796fb62`](https://github.com/Khan/perseus/commit/1a7796fb626834f3f1f4f40c7feba543530b45c9)]:
    -   @khanacademy/perseus-core@26.3.1
    -   @khanacademy/perseus-score@8.10.1
    -   @khanacademy/keypad-context@3.2.53
    -   @khanacademy/kmath@2.4.11
    -   @khanacademy/math-input@26.4.25
    -   @khanacademy/perseus-linter@5.0.8

## 77.6.1

### Patch Changes

-   [#3596](https://github.com/Khan/perseus/pull/3596) [`1557738e37`](https://github.com/Khan/perseus/commit/1557738e377f63638bccee26c9d7e2f339998b34) Thanks [@nishasy](https://github.com/nishasy)! - [Color Sync] Update color and font styles to use semantic tokens in Interactive Graph

*   [#3618](https://github.com/Khan/perseus/pull/3618) [`ddc5eb2741`](https://github.com/Khan/perseus/commit/ddc5eb2741d008714297fbb7f3e210e192120650) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove noisy error log about unbinding event handlers.

-   [#3627](https://github.com/Khan/perseus/pull/3627) [`7d5357bbea`](https://github.com/Khan/perseus/commit/7d5357bbeab4b2516059a7f5b837f39bbe5149f5) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Bump peer-dependency ranges for Wonder Blocks packages to match the latest versions synced from `khan/frontend`.

-   Updated dependencies [[`8f1e3b582e`](https://github.com/Khan/perseus/commit/8f1e3b582edd92f57eb4855891f62a5ed51b2224), [`1557738e37`](https://github.com/Khan/perseus/commit/1557738e377f63638bccee26c9d7e2f339998b34), [`7d5357bbea`](https://github.com/Khan/perseus/commit/7d5357bbeab4b2516059a7f5b837f39bbe5149f5)]:
    -   @khanacademy/perseus-score@8.10.0
    -   @khanacademy/perseus-core@26.3.0
    -   @khanacademy/math-input@26.4.24
    -   @khanacademy/keypad-context@3.2.52
    -   @khanacademy/kmath@2.4.10
    -   @khanacademy/perseus-linter@5.0.7

## 77.6.0

### Minor Changes

-   [#3601](https://github.com/Khan/perseus/pull/3601) [`bb59b5af6a`](https://github.com/Khan/perseus/commit/bb59b5af6a86cea2c63697d58dd4b1247ee5c9e4) Thanks [@handeyeco](https://github.com/handeyeco)! - Add support for showAxisTicks so content creators are able to toggle axes/numbers in InteractiveGraph

### Patch Changes

-   Updated dependencies [[`bb59b5af6a`](https://github.com/Khan/perseus/commit/bb59b5af6a86cea2c63697d58dd4b1247ee5c9e4)]:
    -   @khanacademy/perseus-core@26.2.0
    -   @khanacademy/keypad-context@3.2.51
    -   @khanacademy/kmath@2.4.9
    -   @khanacademy/math-input@26.4.23
    -   @khanacademy/perseus-linter@5.0.6
    -   @khanacademy/perseus-score@8.9.2

## 77.5.2

### Patch Changes

-   [#3604](https://github.com/Khan/perseus/pull/3604) [`b633f0d660`](https://github.com/Khan/perseus/commit/b633f0d660799ad1b980932a36e65c3cc15c4baa) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - sets condition to check for user input before setting answerable

*   [#3525](https://github.com/Khan/perseus/pull/3525) [`48afa54cfa`](https://github.com/Khan/perseus/commit/48afa54cfad3237bbaaa852f554e3018a05c2920) Thanks [@nishasy](https://github.com/nishasy)! - Convert hardcoded color values to semantic tokens for Matrix

-   [#3621](https://github.com/Khan/perseus/pull/3621) [`38d02fcee5`](https://github.com/Khan/perseus/commit/38d02fcee540879a6aea009b0bee45855dc7c603) Thanks [@handeyeco](https://github.com/handeyeco)! - Use an opaque border around locked labels rather than a transparent background

-   Updated dependencies [[`48afa54cfa`](https://github.com/Khan/perseus/commit/48afa54cfad3237bbaaa852f554e3018a05c2920)]:
    -   @khanacademy/perseus-core@26.1.1
    -   @khanacademy/keypad-context@3.2.50
    -   @khanacademy/kmath@2.4.8
    -   @khanacademy/math-input@26.4.22
    -   @khanacademy/perseus-linter@5.0.5
    -   @khanacademy/perseus-score@8.9.1

## 77.5.1

### Patch Changes

-   [#3602](https://github.com/Khan/perseus/pull/3602) [`b368a59bfc`](https://github.com/Khan/perseus/commit/b368a59bfcfe98254288bff2b80aea269397c7df) Thanks [@Myranae](https://github.com/Myranae)! - Fix regression story typing

*   [#3603](https://github.com/Khan/perseus/pull/3603) [`24bfee48d6`](https://github.com/Khan/perseus/commit/24bfee48d6b80a106de4024cb55151ba65d8544b) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Remove feature flags

-   [#3613](https://github.com/Khan/perseus/pull/3613) [`6f95004f06`](https://github.com/Khan/perseus/commit/6f95004f06779ff8963e97045309215d559b644d) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Remove extra space in Hint image widget caption and title

*   [#3573](https://github.com/Khan/perseus/pull/3573) [`b90d73bcb1`](https://github.com/Khan/perseus/commit/b90d73bcb1fe9a6d1ecb2d91ac33a8302fdf00b4) Thanks [@Myranae](https://github.com/Myranae)! - Create generator and regression stories for Sorter

-   [#3607](https://github.com/Khan/perseus/pull/3607) [`3713c0c260`](https://github.com/Khan/perseus/commit/3713c0c260a0a42af04371cf77ae204f42d43b00) Thanks [@handeyeco](https://github.com/handeyeco)! - Move some code from InteractiveGraph to get-equation-string

-   Updated dependencies [[`94707116a8`](https://github.com/Khan/perseus/commit/94707116a8292c9b7133cf32083f60b231543285), [`24bfee48d6`](https://github.com/Khan/perseus/commit/24bfee48d6b80a106de4024cb55151ba65d8544b), [`dd984a32ff`](https://github.com/Khan/perseus/commit/dd984a32ff17d05fc65cb6499dbc9fb5fa199781), [`c0761657b2`](https://github.com/Khan/perseus/commit/c0761657b216b445f729eca57804bc2ce6df298c), [`b90d73bcb1`](https://github.com/Khan/perseus/commit/b90d73bcb1fe9a6d1ecb2d91ac33a8302fdf00b4), [`2e48593131`](https://github.com/Khan/perseus/commit/2e48593131e519e7868739d98405c5ca41a66cc2)]:
    -   @khanacademy/perseus-core@26.1.0
    -   @khanacademy/perseus-score@8.9.0
    -   @khanacademy/keypad-context@3.2.49
    -   @khanacademy/kmath@2.4.7
    -   @khanacademy/math-input@26.4.21
    -   @khanacademy/perseus-linter@5.0.4

## 77.5.0

### Minor Changes

-   [#3597](https://github.com/Khan/perseus/pull/3597) [`a51b5358a0`](https://github.com/Khan/perseus/commit/a51b5358a0d8787b0493ebac24e3d342287fed3f) Thanks [@handeyeco](https://github.com/handeyeco)! - Deprecate excludeDenylistKeys and add workaround for `graded`

### Patch Changes

-   [#3593](https://github.com/Khan/perseus/pull/3593) [`7dd1ff6114`](https://github.com/Khan/perseus/commit/7dd1ff6114a66401c2a71c001e10424d24f9b517) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix blue line on vector when graph becomes interactive after correct answer

*   [#3546](https://github.com/Khan/perseus/pull/3546) [`651efcc50b`](https://github.com/Khan/perseus/commit/651efcc50bbd7c03549ba4b62a53b49c0dbff12e) Thanks [@nishasy](https://github.com/nishasy)! - Add new lint rule to avoid using `as` and suppress lint errors for existing instances of `as`

-   [#3584](https://github.com/Khan/perseus/pull/3584) [`e5e24fb670`](https://github.com/Khan/perseus/commit/e5e24fb670b1ef022310d7341305ac46c7949606) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Improving screen reader experience for pause/play button on image gifs.

-   Updated dependencies [[`651efcc50b`](https://github.com/Khan/perseus/commit/651efcc50bbd7c03549ba4b62a53b49c0dbff12e), [`51dd982ad9`](https://github.com/Khan/perseus/commit/51dd982ad90de4e3ba52dc2cc0443ca3d60b805b)]:
    -   @khanacademy/kas@2.2.3
    -   @khanacademy/math-input@26.4.20
    -   @khanacademy/perseus-core@26.0.3
    -   @khanacademy/perseus-linter@5.0.3
    -   @khanacademy/perseus-score@8.8.2
    -   @khanacademy/pure-markdown@2.2.8
    -   @khanacademy/simple-markdown@2.2.3
    -   @khanacademy/keypad-context@3.2.48
    -   @khanacademy/kmath@2.4.6

## 77.4.2

### Patch Changes

-   [#3585](https://github.com/Khan/perseus/pull/3585) [`4ea67efffa`](https://github.com/Khan/perseus/commit/4ea67efffa97a9092bec1092140be70d36b87cac) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix mobile Interactive Graph's asymptote drag not blurring previously focused point

*   [#3589](https://github.com/Khan/perseus/pull/3589) [`6da01cb76f`](https://github.com/Khan/perseus/commit/6da01cb76f867bb903fe112e8e80de0371d7338a) Thanks [@handeyeco](https://github.com/handeyeco)! - Deny graded in denylist

## 77.4.1

### Patch Changes

-   [#3574](https://github.com/Khan/perseus/pull/3574) [`1f4e2b5105`](https://github.com/Khan/perseus/commit/1f4e2b510579ef49811044af56170d7770c447af) Thanks [@handeyeco](https://github.com/handeyeco)! - Make angleOffsetDeg nullable

*   [#3566](https://github.com/Khan/perseus/pull/3566) [`cf2e061e24`](https://github.com/Khan/perseus/commit/cf2e061e24ee58ba00e23d121da3f9a123484860) Thanks [@Myranae](https://github.com/Myranae)! - Convert matcher colors to semantic tokens

-   [#3580](https://github.com/Khan/perseus/pull/3580) [`e5e93e1dab`](https://github.com/Khan/perseus/commit/e5e93e1dab22c2f4f77d351f8cf425e827fc4783) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove some feature flags related to Interactive Graph Phase 2 (absolute value, tangent, logarithm, and exponent)

*   [#3582](https://github.com/Khan/perseus/pull/3582) [`138a955dfc`](https://github.com/Khan/perseus/commit/138a955dfcf7ac55aaa702ab7fb4f125d42a2e78) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing horizontal overflow issues in GIF images.

*   Updated dependencies [[`1f4e2b5105`](https://github.com/Khan/perseus/commit/1f4e2b510579ef49811044af56170d7770c447af), [`e5e93e1dab`](https://github.com/Khan/perseus/commit/e5e93e1dab22c2f4f77d351f8cf425e827fc4783)]:
    -   @khanacademy/perseus-core@26.0.2
    -   @khanacademy/keypad-context@3.2.47
    -   @khanacademy/kmath@2.4.5
    -   @khanacademy/math-input@26.4.19
    -   @khanacademy/perseus-linter@5.0.2
    -   @khanacademy/perseus-score@8.8.1

## 77.4.0

### Minor Changes

-   [#3466](https://github.com/Khan/perseus/pull/3466) [`9a1fd15302`](https://github.com/Khan/perseus/commit/9a1fd15302854ba39943a1474d3d44bb32b20f79) Thanks [@handeyeco](https://github.com/handeyeco)! - Implement "ungraded" InteractiveGraphs: interactive IGs that aren't scored as part of the regular scoring flow

### Patch Changes

-   Updated dependencies [[`9a1fd15302`](https://github.com/Khan/perseus/commit/9a1fd15302854ba39943a1474d3d44bb32b20f79)]:
    -   @khanacademy/perseus-score@8.8.0
    -   @khanacademy/perseus-core@26.0.1
    -   @khanacademy/keypad-context@3.2.46
    -   @khanacademy/kmath@2.4.4
    -   @khanacademy/math-input@26.4.18
    -   @khanacademy/perseus-linter@5.0.1

## 77.3.2

### Patch Changes

-   [#3293](https://github.com/Khan/perseus/pull/3293) [`494f287541`](https://github.com/Khan/perseus/commit/494f28754167c1e03a36f66df4b60dd045cf59fb) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove unused default value for polygon graph point coordinates

*   [#3539](https://github.com/Khan/perseus/pull/3539) [`743ad9d5f4`](https://github.com/Khan/perseus/commit/743ad9d5f4eb73ea9abede96ff85acc99533e2da) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Adjust styling to resolve an axe-core incomplete test result

-   [#3506](https://github.com/Khan/perseus/pull/3506) [`0bf97ee3b6`](https://github.com/Khan/perseus/commit/0bf97ee3b6301c99f8dc5e1a98277dd6cf9e2af8) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Add delay to flakey Graphie image regression test

*   [#3415](https://github.com/Khan/perseus/pull/3415) [`e21c523f5d`](https://github.com/Khan/perseus/commit/e21c523f5dc6d8b90ecf741e536a5556d340b64c) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removing Interactive Graph Builder and refactoring tests/storybook to use more standardized generator patterns.

-   [#3521](https://github.com/Khan/perseus/pull/3521) [`e5ddaef207`](https://github.com/Khan/perseus/commit/e5ddaef207113869a19ed7fc734a547d06a4f478) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Allow the asymptote to be placed between points. Also allow for points to be on asymptote line so long as they don't overlap with the drag handle.

*   [#3567](https://github.com/Khan/perseus/pull/3567) [`ce83363534`](https://github.com/Khan/perseus/commit/ce8336353430668ec5eca53e16bb21dacdd7c904) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix interactive graph x-axis label overlapping with content below when y-range starts at 0 or higher

-   [#3435](https://github.com/Khan/perseus/pull/3435) [`dee6ce680c`](https://github.com/Khan/perseus/commit/dee6ce680cb19a7c966b595e1f66a2d5116c70f6) Thanks [@Myranae](https://github.com/Myranae)! - Convert hardcoded color values to semantic tokens for label image

*   [#3538](https://github.com/Khan/perseus/pull/3538) [`8b95cdf6e3`](https://github.com/Khan/perseus/commit/8b95cdf6e31e143fc70978b7aa10fd2e6b935ef2) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add Storybook MCP addon for AI-assisted UI development

-   [#3524](https://github.com/Khan/perseus/pull/3524) [`1dbd5742dc`](https://github.com/Khan/perseus/commit/1dbd5742dcb0283b824fa21b54dcac0d05bdd375) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure that Ray and Linear points cannot overlap

-   Updated dependencies [[`957970dfdb`](https://github.com/Khan/perseus/commit/957970dfdb8da4ee41f73f42af39c2ee4b12fa3b), [`e21c523f5d`](https://github.com/Khan/perseus/commit/e21c523f5dc6d8b90ecf741e536a5556d340b64c), [`896e869ef5`](https://github.com/Khan/perseus/commit/896e869ef551ad64b1fcfd5ab3e175a2edb5fc32), [`cf5147d61c`](https://github.com/Khan/perseus/commit/cf5147d61c7cab40f9f987ca952cca0b28e0bbd5), [`afc4f33090`](https://github.com/Khan/perseus/commit/afc4f33090b5ea023e75706d8c01c30664241584)]:
    -   @khanacademy/perseus-core@26.0.0
    -   @khanacademy/perseus-linter@5.0.0
    -   @khanacademy/kmath@2.4.3
    -   @khanacademy/math-input@26.4.17
    -   @khanacademy/keypad-context@3.2.45
    -   @khanacademy/perseus-score@8.7.1

## 77.3.1

### Patch Changes

-   [#3528](https://github.com/Khan/perseus/pull/3528) [`59caa3f0e2`](https://github.com/Khan/perseus/commit/59caa3f0e259c6d7a3bbe2e09629381cf65bfd7f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updating dependencies

-   Updated dependencies [[`59caa3f0e2`](https://github.com/Khan/perseus/commit/59caa3f0e259c6d7a3bbe2e09629381cf65bfd7f)]:
    -   @khanacademy/math-input@26.4.16

## 77.3.0

### Minor Changes

-   [#3441](https://github.com/Khan/perseus/pull/3441) [`de45286302`](https://github.com/Khan/perseus/commit/de45286302fa65dc387e5572d38cde5e0aff7aae) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of new Vector graph and subcomponents.

*   [#3433](https://github.com/Khan/perseus/pull/3433) [`b4bb6e2f42`](https://github.com/Khan/perseus/commit/b4bb6e2f42f5deaf72a249407fe7f97ddfa69d3d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of initial types and stubs for Vector graph

-   [#3494](https://github.com/Khan/perseus/pull/3494) [`8fb79829d0`](https://github.com/Khan/perseus/commit/8fb79829d0a48c9840cb7baf4e7847bade3d158d) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Interactive Graph: change asymptote line to dashed for both exponential and logarithm based on user feedback

### Patch Changes

-   [#3523](https://github.com/Khan/perseus/pull/3523) [`c89cdbe2aa`](https://github.com/Khan/perseus/commit/c89cdbe2aacadc20e4b5fb982ff42b113f1f08f4) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure the default coords for Exponential and Logarithm are slightly further away from the asymptote.

*   [#3508](https://github.com/Khan/perseus/pull/3508) [`16f7f77ba1`](https://github.com/Khan/perseus/commit/16f7f77ba151b660ccf9ea32a30d936323f408f5) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Give explore modal launcher a label saying it has description

-   [#3496](https://github.com/Khan/perseus/pull/3496) [`4d923417cd`](https://github.com/Khan/perseus/commit/4d923417cdf60113e3dbd057361e3e9c8c1747a6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add fallback label to Numeric Inputs and a linter warning for missing labels in the editor.

*   [#3511](https://github.com/Khan/perseus/pull/3511) [`15b0193db5`](https://github.com/Khan/perseus/commit/15b0193db5345a94a44b588a32529bbe32c23ef6) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused `static` field from PerseusCSProgramWidgetOptions. Callers should update test data that constructs `PerseusCSProgramWidgetOptions` to remove the static field.

-   [#3504](https://github.com/Khan/perseus/pull/3504) [`b8178b52e7`](https://github.com/Khan/perseus/commit/b8178b52e7e9e237c12f58c48cbd1df32ce86bf9) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Add aria-describedby to Explore Image modal

*   [#3488](https://github.com/Khan/perseus/pull/3488) [`3abc5e8277`](https://github.com/Khan/perseus/commit/3abc5e827796c267065b606b6d219d6ca90b74ea) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Free Response] Add visual regression tests

-   [#3493](https://github.com/Khan/perseus/pull/3493) [`11742c2cff`](https://github.com/Khan/perseus/commit/11742c2cff5ffd30ca4bb2676ddbe9fff6c9178e) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Implementing bug fix for jumping MovableLines in the Correct Answer graph in the editor

*   [#3483](https://github.com/Khan/perseus/pull/3483) [`7794943ec7`](https://github.com/Khan/perseus/commit/7794943ec7e4dc450ed57021d26f052a38d7c617) Thanks [@nishasy](https://github.com/nishasy)! - [ColorSync] Numeric Input - update visual regression tests

-   [#3434](https://github.com/Khan/perseus/pull/3434) [`de2dda0258`](https://github.com/Khan/perseus/commit/de2dda02585321a890cf9dfe0cea367a835df92c) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Implementation of state management logic for new Vector graph

-   Updated dependencies [[`de45286302`](https://github.com/Khan/perseus/commit/de45286302fa65dc387e5572d38cde5e0aff7aae), [`4d923417cd`](https://github.com/Khan/perseus/commit/4d923417cdf60113e3dbd057361e3e9c8c1747a6), [`15b0193db5`](https://github.com/Khan/perseus/commit/15b0193db5345a94a44b588a32529bbe32c23ef6), [`b4bb6e2f42`](https://github.com/Khan/perseus/commit/b4bb6e2f42f5deaf72a249407fe7f97ddfa69d3d), [`d3ef4dbcc2`](https://github.com/Khan/perseus/commit/d3ef4dbcc2a281c148170a2ab7ab53521e796ed6), [`a5b9105c28`](https://github.com/Khan/perseus/commit/a5b9105c288f29181b4ca82eb9f8495f757a9088), [`de2dda0258`](https://github.com/Khan/perseus/commit/de2dda02585321a890cf9dfe0cea367a835df92c)]:
    -   @khanacademy/perseus-core@25.0.0
    -   @khanacademy/perseus-linter@4.9.5
    -   @khanacademy/perseus-score@8.7.0
    -   @khanacademy/kas@2.2.2
    -   @khanacademy/keypad-context@3.2.44
    -   @khanacademy/kmath@2.4.2
    -   @khanacademy/math-input@26.4.15

## 77.2.2

### Patch Changes

-   [#3491](https://github.com/Khan/perseus/pull/3491) [`27e66ce3a6`](https://github.com/Khan/perseus/commit/27e66ce3a65d6fae158197bc028a76abf3219d18) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Interactive Graph: Fix Asymptote Line Thickness on Keyboard Focus for exponential and logarithm

*   [#3489](https://github.com/Khan/perseus/pull/3489) [`b8ed10349d`](https://github.com/Khan/perseus/commit/b8ed10349d02ff90a7c5b7a23e6442b0c820ae1c) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Interactive Graph: Fix Asymptote Drag Handle Blocked by Curve Line for Logarithm and Exponential

*   Updated dependencies [[`2f2724d244`](https://github.com/Khan/perseus/commit/2f2724d244d3d066608523598602f74012f1a0ff)]:
    -   @khanacademy/perseus-core@24.1.1
    -   @khanacademy/keypad-context@3.2.43
    -   @khanacademy/kmath@2.4.1
    -   @khanacademy/math-input@26.4.14
    -   @khanacademy/perseus-linter@4.9.4
    -   @khanacademy/perseus-score@8.6.1

## 77.2.1

### Patch Changes

-   [#3464](https://github.com/Khan/perseus/pull/3464) [`b03bd4b11b`](https://github.com/Khan/perseus/commit/b03bd4b11b58468be220ca0c4aafa09aa7a54677) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add FindWidgetsFunction type, improve typing in HintRenderer and Renderer, fix image widget ExternalProps type

*   [#3462](https://github.com/Khan/perseus/pull/3462) [`2b02d27760`](https://github.com/Khan/perseus/commit/2b02d27760c0ae959100a80fae2a9c7dc009c858) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused exports from generated documentation

-   [#3472](https://github.com/Khan/perseus/pull/3472) [`d467d38886`](https://github.com/Khan/perseus/commit/d467d38886cfc950827e02b9e81527988d50b3c0) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Fix label sizing for Graphies on mobile web behind feature flag

*   [#3454](https://github.com/Khan/perseus/pull/3454) [`ef4cf73a8e`](https://github.com/Khan/perseus/commit/ef4cf73a8e513eec1dbf8feb3003b1b58bbe295a) Thanks [@benchristel](https://github.com/benchristel)! - Document the `*PromptJSON` types.

-   [#3473](https://github.com/Khan/perseus/pull/3473) [`81dee14e58`](https://github.com/Khan/perseus/commit/81dee14e5827d6fbaa71fdafd7cc897973007e4b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Image] Fixing double scroll bug in long description modals.

*   [#3432](https://github.com/Khan/perseus/pull/3432) [`ec3f5eb80b`](https://github.com/Khan/perseus/commit/ec3f5eb80b3a91137cc317ee3f116b781e4d4f2b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Image] New pause and play functionality for image gifs.

-   [#3482](https://github.com/Khan/perseus/pull/3482) [`a33cba3baa`](https://github.com/Khan/perseus/commit/a33cba3baa8dee2c13188d1f40f74a0659d04b51) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Interactive Graph] Reverted Drag Handle Auto-Blur on Drag End for Logarithm and Exponential interactive graphs

-   Updated dependencies [[`4827549d92`](https://github.com/Khan/perseus/commit/4827549d921c6c7d44931495758c3fe2edac7b65)]:
    -   @khanacademy/perseus-linter@4.9.3

## 77.2.0

### Minor Changes

-   [#3422](https://github.com/Khan/perseus/pull/3422) [`a4eaa5a1f8`](https://github.com/Khan/perseus/commit/a4eaa5a1f8a32ce74ce38ea443419b94d53a72b4) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add logarithm graph state management and reducer for supporting Logarithm graph in Interactive Graph

*   [#3425](https://github.com/Khan/perseus/pull/3425) [`2c36b8a4c3`](https://github.com/Khan/perseus/commit/2c36b8a4c3a35b0edf432e9b69a7b73b04a75e52) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add logarithm graph option in the Interactive Graph Editor

-   [#3423](https://github.com/Khan/perseus/pull/3423) [`3cc56f60dd`](https://github.com/Khan/perseus/commit/3cc56f60dd66fb00a961d0ec6661d4e11a1aed83) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Create the logarithm graph visual component, add Storybook coverage, SR strings, and equation string for supporting Logarithm graph in Interactive Graph

*   [#3420](https://github.com/Khan/perseus/pull/3420) [`a72f7db4a3`](https://github.com/Khan/perseus/commit/a72f7db4a3ea9eb7c5fa38f67a667a77514c2f79) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add logarithm type definitions, this is the initial implementation for supporting Logarithm graph in Interactive Graph widget.

### Patch Changes

-   [#3461](https://github.com/Khan/perseus/pull/3461) [`0481b4238d`](https://github.com/Khan/perseus/commit/0481b4238d74c76ea2e2182cde3d1146da9d7a38) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Update CSS modules to kabab case

*   [#3455](https://github.com/Khan/perseus/pull/3455) [`0d6cf3c3ce`](https://github.com/Khan/perseus/commit/0d6cf3c3cef7cf160e0262d68cd9761e498189ed) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Fix messed up Graphie labels behind scale feature flag

*   Updated dependencies [[`08b1218b62`](https://github.com/Khan/perseus/commit/08b1218b62287d25149f087ee53d02c092ba15a1), [`a72f7db4a3`](https://github.com/Khan/perseus/commit/a72f7db4a3ea9eb7c5fa38f67a667a77514c2f79), [`9099a40a4e`](https://github.com/Khan/perseus/commit/9099a40a4e101f6fe3fa51771409577bbe7161de)]:
    -   @khanacademy/perseus-score@8.6.0
    -   @khanacademy/perseus-core@24.1.0
    -   @khanacademy/kmath@2.4.0
    -   @khanacademy/keypad-context@3.2.42
    -   @khanacademy/math-input@26.4.13
    -   @khanacademy/perseus-linter@4.9.2

## 77.1.0

### Minor Changes

-   [#3273](https://github.com/Khan/perseus/pull/3273) [`1f532f29c0`](https://github.com/Khan/perseus/commit/1f532f29c0a45f63e7badf3fe8da81b2855ab618) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Merge top-level widget files into one, and refactor to remove legacy code

### Patch Changes

-   [#3457](https://github.com/Khan/perseus/pull/3457) [`9578d5a1ae`](https://github.com/Khan/perseus/commit/9578d5a1ae8c85a6c9ce82a5ed818f2e44c232fc) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

*   [#3417](https://github.com/Khan/perseus/pull/3417) [`732cfab8fc`](https://github.com/Khan/perseus/commit/732cfab8fce00908d5fde297b5b8e5d52c596af9) Thanks [@jandrade](https://github.com/jandrade)! - Updates WB typography instances to use `Heading` and `BodyText`.

*   Updated dependencies [[`9578d5a1ae`](https://github.com/Khan/perseus/commit/9578d5a1ae8c85a6c9ce82a5ed818f2e44c232fc)]:
    -   @khanacademy/math-input@26.4.12

## 77.0.3

### Patch Changes

-   [#3449](https://github.com/Khan/perseus/pull/3449) [`76a38ce406`](https://github.com/Khan/perseus/commit/76a38ce406c8b445ab9265a504f4d92614a64ba1) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Remove unnecessary component stories

*   [#3450](https://github.com/Khan/perseus/pull/3450) [`fa37a1e7e5`](https://github.com/Khan/perseus/commit/fa37a1e7e5343f011e9e3987ee95efdd02021fd8) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing missing subtype for radio widget error event.

-   [#3440](https://github.com/Khan/perseus/pull/3440) [`8538fd2fec`](https://github.com/Khan/perseus/commit/8538fd2fec3e60b367d41aa2c985d7680cd741b2) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Resize Graphie labels when window is resized

## 77.0.2

### Patch Changes

-   [#3411](https://github.com/Khan/perseus/pull/3411) [`94ad54eb43`](https://github.com/Khan/perseus/commit/94ad54eb4340b2a14b1c3d6e89d65d6897722446) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Align caption to image in case where image has no size

*   [#3439](https://github.com/Khan/perseus/pull/3439) [`468910ec63`](https://github.com/Khan/perseus/commit/468910ec637c7e9ffa3611693455090498fd0c1f) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Stop large portrait images from overflowing in zoom view

-   [#3436](https://github.com/Khan/perseus/pull/3436) [`634e65efab`](https://github.com/Khan/perseus/commit/634e65efab034f638304902f9ad2f113c9e11e56) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Fix color of text in correct option choice to match specs (theme-based green)

## 77.0.1

### Patch Changes

-   [#3429](https://github.com/Khan/perseus/pull/3429) [`41bea5fd10`](https://github.com/Khan/perseus/commit/41bea5fd10c32ce5579addf9843b134d119461c6) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Stop large images from overflowing

*   [#3413](https://github.com/Khan/perseus/pull/3413) [`06ac0a160d`](https://github.com/Khan/perseus/commit/06ac0a160d507af6e5a59a86a1bc231541f2d5cb) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Don't upscale images within explore modal if size is unknown

-   [#3426](https://github.com/Khan/perseus/pull/3426) [`dae8b1d931`](https://github.com/Khan/perseus/commit/dae8b1d931035db56414c0088c69964a89aeb088) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Update zoom view SRUX

## 77.0.0

### Major Changes

-   [#3416](https://github.com/Khan/perseus/pull/3416) [`3e1e498bf5`](https://github.com/Khan/perseus/commit/3e1e498bf5e9b1e289f1ed43f75b0a087b0d3192) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove trivial function `getWidgetsMapFromItemData` - access widgets via `.question.widgets` instead.

### Patch Changes

-   [#3388](https://github.com/Khan/perseus/pull/3388) [`3f091b70cb`](https://github.com/Khan/perseus/commit/3f091b70cbeb65679e52e494fbb25bea0587811d) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Upscale Graphies within image zoom view

-   Updated dependencies [[`6267d162b4`](https://github.com/Khan/perseus/commit/6267d162b45244628df7f40cb2fa0532a8d40b7d), [`669ed4e6b1`](https://github.com/Khan/perseus/commit/669ed4e6b13729373678964b341df2427f038085), [`2d8df47440`](https://github.com/Khan/perseus/commit/2d8df474405e7d1bfe00d35affba06f17ebac9ce)]:
    -   @khanacademy/perseus-core@24.0.0
    -   @khanacademy/perseus-score@8.5.0
    -   @khanacademy/perseus-linter@4.9.1
    -   @khanacademy/keypad-context@3.2.41
    -   @khanacademy/kmath@2.3.1
    -   @khanacademy/math-input@26.4.11

## 76.1.1

### Patch Changes

-   [#3408](https://github.com/Khan/perseus/pull/3408) [`5eed3f0ed7`](https://github.com/Khan/perseus/commit/5eed3f0ed76502c9a862f7aee12e798d852ee86d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Unifying Absolute Graph string

## 76.1.0

### Minor Changes

-   [#3350](https://github.com/Khan/perseus/pull/3350) [`75f184e5a7`](https://github.com/Khan/perseus/commit/75f184e5a7780a085ec527e123603d52c2de2040) Thanks [@handeyeco](https://github.com/handeyeco)! - Implement AbsoluteValue rendering

*   [#3354](https://github.com/Khan/perseus/pull/3354) [`4b2a7c85db`](https://github.com/Khan/perseus/commit/4b2a7c85db5336a7c3f817c5ee6086b559ea135e) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Created the tangent graph visual component, add Storybook coverage, SR strings, and equation string for supporting Tangent graph in Interactive Graph

-   [#3353](https://github.com/Khan/perseus/pull/3353) [`5e1acd01f8`](https://github.com/Khan/perseus/commit/5e1acd01f8367874a0d73d91d615651612027e39) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add tangent graph state management and reducer for supporting Tangent graph in Interactive Graph

*   [#3352](https://github.com/Khan/perseus/pull/3352) [`b681e00a4f`](https://github.com/Khan/perseus/commit/b681e00a4fddf9455ceb0ad0f1f0a1a0705193b6) Thanks [@handeyeco](https://github.com/handeyeco)! - Add editor support for AbsoluteValue

-   [#3348](https://github.com/Khan/perseus/pull/3348) [`b1557c2a73`](https://github.com/Khan/perseus/commit/b1557c2a73f7e8d1910d01ba9c6b9a4dd5b04b0b) Thanks [@handeyeco](https://github.com/handeyeco)! - Add schema for AbsoluteValue graph

*   [#3345](https://github.com/Khan/perseus/pull/3345) [`dde985f3b5`](https://github.com/Khan/perseus/commit/dde985f3b56e3b8647f56006e0fe9624e8a5b7d0) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add tangent type definitions, this is the initial implementation for supporting Tangent graph in Interactive Graph

-   [#3349](https://github.com/Khan/perseus/pull/3349) [`56e7dbe9a2`](https://github.com/Khan/perseus/commit/56e7dbe9a2252be7e2e9cb9f5f9346fe0e2bde57) Thanks [@handeyeco](https://github.com/handeyeco)! - Add state management for AbsoluteValue

*   [#3377](https://github.com/Khan/perseus/pull/3377) [`85f9cd46fc`](https://github.com/Khan/perseus/commit/85f9cd46fc0866f91b1bb095fea5d3c48d1ba52d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Implementation of state management logic for new Exponential graph

-   [#3358](https://github.com/Khan/perseus/pull/3358) [`8c503171b1`](https://github.com/Khan/perseus/commit/8c503171b17f4654d08858450ec571d560eb6890) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add tangent graph option in the Interactive Graph Editor

*   [#3393](https://github.com/Khan/perseus/pull/3393) [`9f29bc7161`](https://github.com/Khan/perseus/commit/9f29bc716122cf9bf603a17915f01a8159226143) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Rendering logic for new Exponential Graph

-   [#3376](https://github.com/Khan/perseus/pull/3376) [`8aa0a77886`](https://github.com/Khan/perseus/commit/8aa0a7788611d2b55f10d5eb868735805dd07603) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of new Types, Schema, and Kmath utilities for Exponential Graph

### Patch Changes

-   [#3329](https://github.com/Khan/perseus/pull/3329) [`027a5edbda`](https://github.com/Khan/perseus/commit/027a5edbda027ae729afcb3051e0d290c36b9272) Thanks [@Myranae](https://github.com/Myranae)! - Fix image bug by batching setState calls in setupGraphie

*   [#3372](https://github.com/Khan/perseus/pull/3372) [`3cdb09813d`](https://github.com/Khan/perseus/commit/3cdb09813d71925d2978530d12f6b21356367c2c) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Upscale Graphies within Explore Image Modal

-   [#3365](https://github.com/Khan/perseus/pull/3365) [`afcff9f96f`](https://github.com/Khan/perseus/commit/afcff9f96faf1b5f02a6915bbb83965874809838) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Improve ordering of Props type for `Renderer` component

*   [#3367](https://github.com/Khan/perseus/pull/3367) [`54eee35d65`](https://github.com/Khan/perseus/commit/54eee35d65a995195a8d1c914606a3188df925d3) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Show image in explore modal even when size is undefined

-   [#3407](https://github.com/Khan/perseus/pull/3407) [`3aca3dcdf4`](https://github.com/Khan/perseus/commit/3aca3dcdf49ca5af8d69a14b8043ffe5bbc2ff6d) Thanks [@Myranae](https://github.com/Myranae)! - Improve a11y with graded group set

*   [#3385](https://github.com/Khan/perseus/pull/3385) [`003aca7612`](https://github.com/Khan/perseus/commit/003aca7612aa305b0d4e7b085d8f22729a214896) Thanks [@Myranae](https://github.com/Myranae)! - Small fix to prevent pip duplication in Graded Group Sets

*   Updated dependencies [[`f18c0d9b6f`](https://github.com/Khan/perseus/commit/f18c0d9b6fabaca207aebbee8e82053aa0251ad4), [`a022e751d6`](https://github.com/Khan/perseus/commit/a022e751d6051e436560bb15a4a4706df5b9feb0), [`35fa9133db`](https://github.com/Khan/perseus/commit/35fa9133db344d2f291b483e82744171218c570b), [`54db3fd4bd`](https://github.com/Khan/perseus/commit/54db3fd4bd1d43b3d06a7ab82c0cae8a075255fe), [`97223334ea`](https://github.com/Khan/perseus/commit/97223334ea25199bb0f7ed21ed66ed6b710c550c), [`ae0538d0a7`](https://github.com/Khan/perseus/commit/ae0538d0a7c20f854d7084e72cf95f0bf37ca438), [`005e13d784`](https://github.com/Khan/perseus/commit/005e13d784ff62573f7128febbbc38bcb39608e5), [`d99f1c0259`](https://github.com/Khan/perseus/commit/d99f1c0259ef916ea3187a3f8ef0c73d017eaed3), [`b1557c2a73`](https://github.com/Khan/perseus/commit/b1557c2a73f7e8d1910d01ba9c6b9a4dd5b04b0b), [`dde985f3b5`](https://github.com/Khan/perseus/commit/dde985f3b56e3b8647f56006e0fe9624e8a5b7d0), [`7034844845`](https://github.com/Khan/perseus/commit/703484484599609d88965030b22494d77387b712), [`8aa0a77886`](https://github.com/Khan/perseus/commit/8aa0a7788611d2b55f10d5eb868735805dd07603)]:
    -   @khanacademy/perseus-linter@4.9.0
    -   @khanacademy/perseus-score@8.4.0
    -   @khanacademy/perseus-core@23.7.0
    -   @khanacademy/kmath@2.3.0
    -   @khanacademy/keypad-context@3.2.40
    -   @khanacademy/math-input@26.4.10

## 76.0.3

### Patch Changes

-   [#3301](https://github.com/Khan/perseus/pull/3301) [`5ad8750cdf`](https://github.com/Khan/perseus/commit/5ad8750cdf591fd8cd7157019e7a1d3566071722) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Fix Graphie label scaling for scaled images

*   [#3339](https://github.com/Khan/perseus/pull/3339) [`55267b7fc8`](https://github.com/Khan/perseus/commit/55267b7fc816cc48695931f1994852198e6c8229) Thanks [@Myranae](https://github.com/Myranae)! - Upgrade pnpm from 10.22.0 to 10.32.1.

*   Updated dependencies [[`55267b7fc8`](https://github.com/Khan/perseus/commit/55267b7fc816cc48695931f1994852198e6c8229)]:
    -   @khanacademy/kas@2.2.1
    -   @khanacademy/keypad-context@3.2.39
    -   @khanacademy/kmath@2.2.39
    -   @khanacademy/math-input@26.4.9
    -   @khanacademy/perseus-core@23.6.1
    -   @khanacademy/perseus-linter@4.8.7
    -   @khanacademy/perseus-score@8.3.1
    -   @khanacademy/perseus-utils@2.1.5
    -   @khanacademy/pure-markdown@2.2.7
    -   @khanacademy/simple-markdown@2.2.2

## 76.0.2

### Patch Changes

-   [#3363](https://github.com/Khan/perseus/pull/3363) [`d901409ab3`](https://github.com/Khan/perseus/commit/d901409ab30abe8518b00770deab6ba1594f5981) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - [Interactive Graph] Ensure that we're clearing the dragEndCallbackTimer when starting a new drag

## 76.0.1

### Patch Changes

-   [#3361](https://github.com/Khan/perseus/pull/3361) [`277769c002`](https://github.com/Khan/perseus/commit/277769c00233988c782e140c63e7326c0c87ed3f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Sync deps

-   Updated dependencies [[`277769c002`](https://github.com/Khan/perseus/commit/277769c00233988c782e140c63e7326c0c87ed3f)]:
    -   @khanacademy/math-input@26.4.8

## 76.0.0

### Major Changes

-   [#3266](https://github.com/Khan/perseus/pull/3266) [`277fedd984`](https://github.com/Khan/perseus/commit/277fedd9849c097f0ec573c65e722403bb74256f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove deprecated `useNewStyles` prop from `ArticleRenderer`. This prop was deprecated already and completely unused internally. To update to this version, just remove the prop from `<ArticleRenderer>` instances.

### Patch Changes

-   [#3340](https://github.com/Khan/perseus/pull/3340) [`d0f81aedd0`](https://github.com/Khan/perseus/commit/d0f81aedd07e2c520196d70ef193e0e888e97b95) Thanks [@jonmarkprice](https://github.com/jonmarkprice)! - Fix issue where using the keyboard arrows made clicking to create a point stop working.

*   [#3344](https://github.com/Khan/perseus/pull/3344) [`3289699e70`](https://github.com/Khan/perseus/commit/3289699e70f33bb2c27c6b2f6109c678c40e157c) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add feature flags for Interactive Graph phase 2 project

-   [#3318](https://github.com/Khan/perseus/pull/3318) [`05a19ccc77`](https://github.com/Khan/perseus/commit/05a19ccc77f641e2828bd0d21ec180dda27cbbf8) Thanks [@benchristel](https://github.com/benchristel)! - Use non-readonly type for the `hints` prop of `HintsRenderer`.

-   Updated dependencies [[`21c516936a`](https://github.com/Khan/perseus/commit/21c516936a927a1fba1e29c12b54547ad7b5e85a), [`3289699e70`](https://github.com/Khan/perseus/commit/3289699e70f33bb2c27c6b2f6109c678c40e157c)]:
    -   @khanacademy/kas@2.2.0
    -   @khanacademy/perseus-core@23.6.0
    -   @khanacademy/perseus-score@8.3.0
    -   @khanacademy/perseus-linter@4.8.6
    -   @khanacademy/keypad-context@3.2.38
    -   @khanacademy/kmath@2.2.38
    -   @khanacademy/math-input@26.4.7

## 75.7.1

### Patch Changes

-   Updated dependencies [[`75d06c5a69`](https://github.com/Khan/perseus/commit/75d06c5a69d70d9783df34f26d5d5575f0068602), [`a325571174`](https://github.com/Khan/perseus/commit/a325571174c4421963a17411930d18014851dba0)]:
    -   @khanacademy/perseus-core@23.5.0
    -   @khanacademy/keypad-context@3.2.37
    -   @khanacademy/kmath@2.2.37
    -   @khanacademy/math-input@26.4.6
    -   @khanacademy/perseus-linter@4.8.5
    -   @khanacademy/perseus-score@8.2.14

## 75.7.0

### Minor Changes

-   [#3310](https://github.com/Khan/perseus/pull/3310) [`1ed915b32b`](https://github.com/Khan/perseus/commit/1ed915b32b279518d35de9517ed33b497ebc5468) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (cleanup) | Remove image-widget-upgrade-alignment feature flag

### Patch Changes

-   Updated dependencies [[`1ed915b32b`](https://github.com/Khan/perseus/commit/1ed915b32b279518d35de9517ed33b497ebc5468)]:
    -   @khanacademy/perseus-core@23.4.0
    -   @khanacademy/keypad-context@3.2.36
    -   @khanacademy/kmath@2.2.36
    -   @khanacademy/math-input@26.4.5
    -   @khanacademy/perseus-linter@4.8.4
    -   @khanacademy/perseus-score@8.2.13

## 75.6.0

### Minor Changes

-   [#3312](https://github.com/Khan/perseus/pull/3312) [`e181ce906d`](https://github.com/Khan/perseus/commit/e181ce906d54a2515efa5a7338f7e627223acffe) Thanks [@Myranae](https://github.com/Myranae)! - Fix TeX rendering in Graded Group message to user

*   [#3299](https://github.com/Khan/perseus/pull/3299) [`5159e994de`](https://github.com/Khan/perseus/commit/5159e994de7ba010f7838ae7f71ccff4c5ac9832) Thanks [@benchristel](https://github.com/benchristel)! - Deprecate unused fields of `APIOptions`: `setDrawingAreaAvailable`, `canScrollPage`, and `editorChangeDelay`.

### Patch Changes

-   [#3307](https://github.com/Khan/perseus/pull/3307) [`e108dc754d`](https://github.com/Khan/perseus/commit/e108dc754df0b78cb44763875d76fa8958564e17) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Remove redundant strings for gif controls

-   Updated dependencies [[`810a8d419c`](https://github.com/Khan/perseus/commit/810a8d419ca937a5682753f548fcbebbfa368479), [`83402a8bf5`](https://github.com/Khan/perseus/commit/83402a8bf5e89153e7681ea03adb77b50e6c8975)]:
    -   @khanacademy/perseus-linter@4.8.3
    -   @khanacademy/perseus-core@23.3.0
    -   @khanacademy/keypad-context@3.2.35
    -   @khanacademy/kmath@2.2.35
    -   @khanacademy/math-input@26.4.4
    -   @khanacademy/perseus-score@8.2.12

## 75.5.0

### Minor Changes

-   [#3255](https://github.com/Khan/perseus/pull/3255) [`77404ad02e`](https://github.com/Khan/perseus/commit/77404ad02e0647c9b1a90c3aa0b162d834f4d183) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Center align text content with radio widget's choice indictor.

## 75.4.2

### Patch Changes

-   [#3297](https://github.com/Khan/perseus/pull/3297) [`eaa98d60af`](https://github.com/Khan/perseus/commit/eaa98d60afaa6d9296fb9bee1eefa0177910c340) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Image] Fixing collapsing image when width and height are not set.

## 75.4.1

### Patch Changes

-   [#3295](https://github.com/Khan/perseus/pull/3295) [`ad9b570acc`](https://github.com/Khan/perseus/commit/ad9b570accf24e4d776c2fe9046e0e89a40b6cbe) Thanks [@fmizzell](https://github.com/fmizzell)! - Sync peerDependencies with frontend: bump wonder-blocks-tokens to 16.0.0

-   Updated dependencies [[`ad9b570acc`](https://github.com/Khan/perseus/commit/ad9b570accf24e4d776c2fe9046e0e89a40b6cbe)]:
    -   @khanacademy/math-input@26.4.3

## 75.4.0

### Minor Changes

-   [#3262](https://github.com/Khan/perseus/pull/3262) [`e15d62d0b5`](https://github.com/Khan/perseus/commit/e15d62d0b5f16492c062058c4e70807a4b4acb56) Thanks [@fmizzell](https://github.com/fmizzell)! - Thread `kaLocale` through embedded widgets for multi-locale support. Adds optional `kaLocale` to `GenerateUrlArgs` and makes video, python-program, phet-simulation, cs-program, and iframe widgets locale-aware via `PerseusI18nContext`.

*   [#3257](https://github.com/Khan/perseus/pull/3257) [`585522ca24`](https://github.com/Khan/perseus/commit/585522ca241ee4aa41556df821cfb93f0baef2af) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Add scale prop to Image widget behind feature flag

### Patch Changes

-   [#3258](https://github.com/Khan/perseus/pull/3258) [`d2a99133a2`](https://github.com/Khan/perseus/commit/d2a99133a2c049a2e6cff2bc686ac865798fbc1a) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Add scale prop to Image widget editor behind feature flag

*   [#3246](https://github.com/Khan/perseus/pull/3246) [`6a252c8786`](https://github.com/Khan/perseus/commit/6a252c8786d91ebe76beb024f377eded7d2b93ec) Thanks [@jandrade](https://github.com/jandrade)! - Updates perseus to use WB `semanticColor` tokens instead of the now deprecated `color` tokens.

-   [#3281](https://github.com/Khan/perseus/pull/3281) [`26d50e95ec`](https://github.com/Khan/perseus/commit/26d50e95ec10cea5ab67d0836162f6dc77d620b8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Delete old to-do comments and tighten up types.

*   [#3283](https://github.com/Khan/perseus/pull/3283) [`0408888728`](https://github.com/Khan/perseus/commit/04088887280c58b74ca8c961775bc9e02bac137a) Thanks [@benchristel](https://github.com/benchristel)! - Internal: deduplicate types for 2-D coordinates.

*   Updated dependencies [[`b2ffc7be66`](https://github.com/Khan/perseus/commit/b2ffc7be66e17decbea43f958dc979b9e19bbcc2), [`d2a99133a2`](https://github.com/Khan/perseus/commit/d2a99133a2c049a2e6cff2bc686ac865798fbc1a), [`54e9348cd9`](https://github.com/Khan/perseus/commit/54e9348cd9146354a97619b9009b2098c1d50237), [`3470a01283`](https://github.com/Khan/perseus/commit/3470a0128332c5e550bab2478f960f3d293bb016), [`26d50e95ec`](https://github.com/Khan/perseus/commit/26d50e95ec10cea5ab67d0836162f6dc77d620b8), [`7eb47d9613`](https://github.com/Khan/perseus/commit/7eb47d9613dbf474be38aff01667ca82ce6ab7b5), [`c054d4ccdc`](https://github.com/Khan/perseus/commit/c054d4ccdc5360e466b34e483da1ea9e73ddd279), [`368ba4d699`](https://github.com/Khan/perseus/commit/368ba4d6999924f4e47e70f603724d88f5fba3ae), [`585522ca24`](https://github.com/Khan/perseus/commit/585522ca241ee4aa41556df821cfb93f0baef2af), [`3fe7442a33`](https://github.com/Khan/perseus/commit/3fe7442a3378cf59563ab49a6c1ea4cb3aee5ff6)]:
    -   @khanacademy/perseus-linter@4.8.2
    -   @khanacademy/perseus-core@23.2.0
    -   @khanacademy/kas@2.1.8
    -   @khanacademy/kmath@2.2.34
    -   @khanacademy/math-input@26.4.2
    -   @khanacademy/keypad-context@3.2.34
    -   @khanacademy/perseus-score@8.2.11

## 75.3.0

### Minor Changes

-   [#3270](https://github.com/Khan/perseus/pull/3270) [`0ea9b7fe1c`](https://github.com/Khan/perseus/commit/0ea9b7fe1c802c1a987fcc46e872de9c9621a373) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (cleanup) | Remove image-widget-upgrade feature flag

### Patch Changes

-   [#3279](https://github.com/Khan/perseus/pull/3279) [`876dd96e74`](https://github.com/Khan/perseus/commit/876dd96e74f92a4cc895bfd79510ac7175e189fe) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Add gif control buttons to explore image modal behind feature flag

*   [#3276](https://github.com/Khan/perseus/pull/3276) [`7682804e0e`](https://github.com/Khan/perseus/commit/7682804e0eda17cb227150bcc447d6bcc7a958ad) Thanks [@benchristel](https://github.com/benchristel)! - Internal: use the getSinusoidCoefficients and getQuadraticCoefficients functions from kmath instead of redefining them in interactive-graph.tsx.

-   [#3271](https://github.com/Khan/perseus/pull/3271) [`78031be86b`](https://github.com/Khan/perseus/commit/78031be86b0b424331259ce15c0f82ad1d43bbe4) Thanks [@Myranae](https://github.com/Myranae)! - Remove background flash in mobile browsers when choice is tapped

*   [#3275](https://github.com/Khan/perseus/pull/3275) [`8cc27db79a`](https://github.com/Khan/perseus/commit/8cc27db79add9e108959f7f8872ac57b9f29edf1) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Add gif control icon buttons behind feature flag

*   Updated dependencies [[`46e100430a`](https://github.com/Khan/perseus/commit/46e100430a3f2519df7549d6c68f9f6176702d9c), [`0ea9b7fe1c`](https://github.com/Khan/perseus/commit/0ea9b7fe1c802c1a987fcc46e872de9c9621a373), [`876dd96e74`](https://github.com/Khan/perseus/commit/876dd96e74f92a4cc895bfd79510ac7175e189fe), [`7023b4dae0`](https://github.com/Khan/perseus/commit/7023b4dae02a49a146f8ef645b87c3d1008c41ee), [`8cc27db79a`](https://github.com/Khan/perseus/commit/8cc27db79add9e108959f7f8872ac57b9f29edf1)]:
    -   @khanacademy/perseus-linter@4.8.1
    -   @khanacademy/perseus-core@23.1.0
    -   @khanacademy/kmath@2.2.33
    -   @khanacademy/keypad-context@3.2.33
    -   @khanacademy/math-input@26.4.1
    -   @khanacademy/perseus-score@8.2.10

## 75.2.0

### Minor Changes

-   [#3221](https://github.com/Khan/perseus/pull/3221) [`131d5e6688`](https://github.com/Khan/perseus/commit/131d5e6688a1ba5d70f383538022a39d63afac15) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bugfix to account for frontend's application of zoom to support fontScaling on mobile.

### Patch Changes

-   [#3260](https://github.com/Khan/perseus/pull/3260) [`2d5364d93b`](https://github.com/Khan/perseus/commit/2d5364d93b4311a659d701dde9b97aec66aade99) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Stop weird shadow on zoomed view in Classroom

## 75.1.0

### Minor Changes

-   [#3247](https://github.com/Khan/perseus/pull/3247) [`0e578d70fa`](https://github.com/Khan/perseus/commit/0e578d70fa74ae11b04509ad32e184f63f550694) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove static props from radio widget

*   [#3227](https://github.com/Khan/perseus/pull/3227) [`e1f9a0d2a1`](https://github.com/Khan/perseus/commit/e1f9a0d2a1b5538650e9d6b2fac3fa219dab0577) Thanks [@Myranae](https://github.com/Myranae)! - Remove onChange from Radio

-   [#3113](https://github.com/Khan/perseus/pull/3113) [`082388a936`](https://github.com/Khan/perseus/commit/082388a9366c00e3519f9e26274e2eaca5c19644) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Break Perseus styling into its own Cascade Layers

### Patch Changes

-   [#3225](https://github.com/Khan/perseus/pull/3225) [`6d7338e5c6`](https://github.com/Khan/perseus/commit/6d7338e5c6bd6c5c85c35fff5095c7e6e7553d4c) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Fix zoomed image view in preview

*   [#3259](https://github.com/Khan/perseus/pull/3259) [`8ee65a2add`](https://github.com/Khan/perseus/commit/8ee65a2addeb26e0eb5213444e77b730f7152c96) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

-   [#3254](https://github.com/Khan/perseus/pull/3254) [`9eb52fe892`](https://github.com/Khan/perseus/commit/9eb52fe8923d8c469f00c19f23e56188e6f19f54) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Added a reusable narrowViewportDecorator that constrains the story width to 400px, forcing content overflow so scroll buttons appear and applied the decorator to all "with scroll" radio widget stories.

-   Updated dependencies [[`8ee65a2add`](https://github.com/Khan/perseus/commit/8ee65a2addeb26e0eb5213444e77b730f7152c96), [`1cd9b4d66a`](https://github.com/Khan/perseus/commit/1cd9b4d66a839acc99f377ee6081530ed920d4e9), [`082388a936`](https://github.com/Khan/perseus/commit/082388a9366c00e3519f9e26274e2eaca5c19644)]:
    -   @khanacademy/math-input@26.4.0
    -   @khanacademy/perseus-linter@4.8.0

## 75.0.1

### Patch Changes

-   Updated dependencies [[`10d2e0850e`](https://github.com/Khan/perseus/commit/10d2e0850e1e84540ddb6868c82f98092bd606e7), [`25c194b92e`](https://github.com/Khan/perseus/commit/25c194b92e75747d6f9911432a6afdacee9edfec), [`53938664e9`](https://github.com/Khan/perseus/commit/53938664e98915af4b970b3d2c07d80bc25e940e), [`3c705a11ce`](https://github.com/Khan/perseus/commit/3c705a11cea1a437f76571aef61f09982acc011a)]:
    -   @khanacademy/perseus-core@23.0.2
    -   @khanacademy/perseus-score@8.2.9
    -   @khanacademy/perseus-linter@4.7.2
    -   @khanacademy/simple-markdown@2.2.1
    -   @khanacademy/keypad-context@3.2.32
    -   @khanacademy/kmath@2.2.32
    -   @khanacademy/math-input@26.3.13
    -   @khanacademy/pure-markdown@2.2.6

## 75.0.0

### Major Changes

-   [#3229](https://github.com/Khan/perseus/pull/3229) [`35f9607947`](https://github.com/Khan/perseus/commit/35f9607947517110d0397e4a8409c46f5c0d83b1) Thanks [@benchristel](https://github.com/benchristel)! - Remove the unused `isItemRenderableByVersion` function.

### Patch Changes

-   [#3240](https://github.com/Khan/perseus/pull/3240) [`455aa78f80`](https://github.com/Khan/perseus/commit/455aa78f80d6aec620f1b5107a9ae8b30a5122fd) Thanks [@benchristel](https://github.com/benchristel)! - Synced dependencies with the frontend repo

*   [#3217](https://github.com/Khan/perseus/pull/3217) [`d7ffa5cbb6`](https://github.com/Khan/perseus/commit/d7ffa5cbb64e9befc4a014eac041c9faccc82797) Thanks [@benchristel](https://github.com/benchristel)! - Internal: simplify the logic for assigning default widget options; most defaults are now applied by the parser.

*   Updated dependencies [[`748d3bf4e8`](https://github.com/Khan/perseus/commit/748d3bf4e8c641f09479908ddf74be09de3f1e8c), [`455aa78f80`](https://github.com/Khan/perseus/commit/455aa78f80d6aec620f1b5107a9ae8b30a5122fd), [`d7ffa5cbb6`](https://github.com/Khan/perseus/commit/d7ffa5cbb64e9befc4a014eac041c9faccc82797)]:
    -   @khanacademy/perseus-core@23.0.1
    -   @khanacademy/math-input@26.3.12
    -   @khanacademy/keypad-context@3.2.31
    -   @khanacademy/kmath@2.2.31
    -   @khanacademy/perseus-linter@4.7.1
    -   @khanacademy/perseus-score@8.2.8

## 74.0.2

### Patch Changes

-   [#3201](https://github.com/Khan/perseus/pull/3201) [`e1168514df`](https://github.com/Khan/perseus/commit/e1168514dfbfe61d805fd22d9df9c8e0890e7564) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding a white background to images in long description dialogs to fix contrast issues in transparent images.

*   [#3215](https://github.com/Khan/perseus/pull/3215) [`83c280a8e1`](https://github.com/Khan/perseus/commit/83c280a8e1a67c048d98611d411c1f70c7dd851c) Thanks [@Myranae](https://github.com/Myranae)! - Remove old radio widget styles

-   [#3213](https://github.com/Khan/perseus/pull/3213) [`64e88e9fd0`](https://github.com/Khan/perseus/commit/64e88e9fd0d202894808e631a1a2d162e768a776) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Correct color token for instructions

*   [#3223](https://github.com/Khan/perseus/pull/3223) [`e330545575`](https://github.com/Khan/perseus/commit/e3305455758a4c1011c37f4156f7b51fb8a84634) Thanks [@jandrade](https://github.com/jandrade)! - Updates `semanticColor.core.foreground` references in CSS to match to the new WB mappings

-   [#3219](https://github.com/Khan/perseus/pull/3219) [`da0d22d0ee`](https://github.com/Khan/perseus/commit/da0d22d0ee614f2071f3acd8f663c461e95b7c54) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Remove "new" from file names

-   Updated dependencies [[`e330545575`](https://github.com/Khan/perseus/commit/e3305455758a4c1011c37f4156f7b51fb8a84634)]:
    -   @khanacademy/math-input@26.3.11

## 74.0.1

### Patch Changes

-   [#3206](https://github.com/Khan/perseus/pull/3206) [`3da63e556a`](https://github.com/Khan/perseus/commit/3da63e556abccd8bfb6aec901d66302e07f9406d) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused exports from misc files

*   [#3211](https://github.com/Khan/perseus/pull/3211) [`029ba6b529`](https://github.com/Khan/perseus/commit/029ba6b5292ede88575b44db1d74bc5e3552f86b) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix Radio widget missing or bad types

-   [#3199](https://github.com/Khan/perseus/pull/3199) [`70097fff07`](https://github.com/Khan/perseus/commit/70097fff073ed20c24e88e7b8442d977cc74d3b2) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Remove old widget files

*   [#3205](https://github.com/Khan/perseus/pull/3205) [`3532cdc97c`](https://github.com/Khan/perseus/commit/3532cdc97cdbb2c7dff4a87f31790ad473d44272) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused test data

-   [#3208](https://github.com/Khan/perseus/pull/3208) [`bc23d69064`](https://github.com/Khan/perseus/commit/bc23d69064bd957e35252c1e74a9edde872385c1) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused scroll-utils.ts

-   Updated dependencies [[`3fad723caf`](https://github.com/Khan/perseus/commit/3fad723caf42432d394607093c553fc6fa76b200), [`63ed9ea52e`](https://github.com/Khan/perseus/commit/63ed9ea52ef376a33ed52318bc7ca05ac7b2c394)]:
    -   @khanacademy/perseus-linter@4.7.0
    -   @khanacademy/perseus-score@8.2.7

## 74.0.0

### Major Changes

-   [#3192](https://github.com/Khan/perseus/pull/3192) [`2d57e51583`](https://github.com/Khan/perseus/commit/2d57e515833b78d95c8a53ebce7ef60ce7affd4c) Thanks [@benchristel](https://github.com/benchristel)! - Remove the deprecated `KEScore` type.

*   [#3188](https://github.com/Khan/perseus/pull/3188) [`ea593fef51`](https://github.com/Khan/perseus/commit/ea593fef511c4ed974c70b77d6b035ebcdce2d9c) Thanks [@benchristel](https://github.com/benchristel)! - Remove the deprecated `getUserInput` method from `Renderer`, and delete the `UserInputArray` type.

-   [#3189](https://github.com/Khan/perseus/pull/3189) [`3f6e33047d`](https://github.com/Khan/perseus/commit/3f6e33047d5e0e1bdd6135ab0fd383e1e493d8c6) Thanks [@benchristel](https://github.com/benchristel)! - Remove the deprecated `getUserInputLegacy()` method of `ServerItemRenderer`. Callers should use `getUserInput()` instead.

### Minor Changes

-   [#3186](https://github.com/Khan/perseus/pull/3186) [`4fc881daf8`](https://github.com/Khan/perseus/commit/4fc881daf812f93dddc6ebd75edcfb0f56c95914) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Radio] Remove getCorrectUserInput from the radio widget to hide the "Static" switch in the widget editor

*   [#3157](https://github.com/Khan/perseus/pull/3157) [`9cba5197a2`](https://github.com/Khan/perseus/commit/9cba5197a28f6ab0a783c2bb4f57c12590281048) Thanks [@Myranae](https://github.com/Myranae)! - Convert Expression to functional component and improve testing and typing

-   [#3178](https://github.com/Khan/perseus/pull/3178) [`5756410e90`](https://github.com/Khan/perseus/commit/5756410e90b0302db641a0c14f03f40d66441ca2) Thanks [@mahtabsabet](https://github.com/mahtabsabet)! - Fix JIPT localization for graphie labels

### Patch Changes

-   [#3193](https://github.com/Khan/perseus/pull/3193) [`d5b27f0aad`](https://github.com/Khan/perseus/commit/d5b27f0aadb96de3ceeb99b9e0c9176f3155fede) Thanks [@Myranae](https://github.com/Myranae)! - Fix console errors from adding and removing radio choices

-   Updated dependencies [[`2d57e51583`](https://github.com/Khan/perseus/commit/2d57e515833b78d95c8a53ebce7ef60ce7affd4c), [`e34c3db786`](https://github.com/Khan/perseus/commit/e34c3db78634019fbd06e53fc1c2681d4e8390db), [`29c3c697fb`](https://github.com/Khan/perseus/commit/29c3c697fb1e90dd16df59cf1e5a7b6adcc8c85f), [`ea593fef51`](https://github.com/Khan/perseus/commit/ea593fef511c4ed974c70b77d6b035ebcdce2d9c), [`9cba5197a2`](https://github.com/Khan/perseus/commit/9cba5197a28f6ab0a783c2bb4f57c12590281048), [`779c55b0c3`](https://github.com/Khan/perseus/commit/779c55b0c36f2bc5cbf83c0603344d831057e65b)]:
    -   @khanacademy/perseus-core@23.0.0
    -   @khanacademy/math-input@26.3.10
    -   @khanacademy/perseus-linter@4.6.12
    -   @khanacademy/keypad-context@3.2.30
    -   @khanacademy/kmath@2.2.30
    -   @khanacademy/perseus-score@8.2.6

## 73.1.0

### Minor Changes

-   [#3147](https://github.com/Khan/perseus/pull/3147) [`2500753a99`](https://github.com/Khan/perseus/commit/2500753a99198b0e3966db2b00099061c40c2032) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Deprecate passage-related widgets (passage, passage-ref, passage-ref-target)

### Patch Changes

-   [#3184](https://github.com/Khan/perseus/pull/3184) [`f27e7a5137`](https://github.com/Khan/perseus/commit/f27e7a51372bec9b2a43391a05350aaa896317bc) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - removes radio codeowners

-   Updated dependencies [[`2500753a99`](https://github.com/Khan/perseus/commit/2500753a99198b0e3966db2b00099061c40c2032), [`201c19d8ac`](https://github.com/Khan/perseus/commit/201c19d8ac0fa70177c967d211005444bb3d32ed)]:
    -   @khanacademy/perseus-core@22.1.0
    -   @khanacademy/simple-markdown@2.2.0
    -   @khanacademy/kas@2.1.7
    -   @khanacademy/keypad-context@3.2.29
    -   @khanacademy/kmath@2.2.29
    -   @khanacademy/math-input@26.3.9
    -   @khanacademy/perseus-linter@4.6.11
    -   @khanacademy/perseus-score@8.2.5
    -   @khanacademy/pure-markdown@2.2.5

## 73.0.0

### Major Changes

-   [#3174](https://github.com/Khan/perseus/pull/3174) [`800c03e92e`](https://github.com/Khan/perseus/commit/800c03e92e141d3c78486ce477946700ff9ac669) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove isRealJSONParse and some deprecated exports

*   [#3101](https://github.com/Khan/perseus/pull/3101) [`6f7054c450`](https://github.com/Khan/perseus/commit/6f7054c45096ade94b3961610c9f6b9badd560c9) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `score` prop from ServerItemRenderer

-   [#3175](https://github.com/Khan/perseus/pull/3175) [`9ed6cda37c`](https://github.com/Khan/perseus/commit/9ed6cda37c577415076414d5c22147fd8c8c2dac) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove handleStateUpdate method from Renderer

### Patch Changes

-   [#3164](https://github.com/Khan/perseus/pull/3164) [`96901f1512`](https://github.com/Khan/perseus/commit/96901f15121d3dd77f2042fa5f5c4a6a8467d12d) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [CSS] Migrate Definition styling to CSS Modules

*   [#3162](https://github.com/Khan/perseus/pull/3162) [`1062044db9`](https://github.com/Khan/perseus/commit/1062044db9c860425c4f30b2da6971fff6d64123) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [CSS] Migrate Numeric Input styling to CSS Modules

-   [#3084](https://github.com/Khan/perseus/pull/3084) [`da13cffd00`](https://github.com/Khan/perseus/commit/da13cffd00e9e9590187c417994993ee3e2a89a6) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Explanation] Bugix - Math within the widget has additional space added below it when in mobile viewport

*   [#3163](https://github.com/Khan/perseus/pull/3163) [`8a3fcc6350`](https://github.com/Khan/perseus/commit/8a3fcc6350649b86580ab328d380b315e943dad2) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [CSS] Migrate Explanation styling to CSS Modules

-   [#3161](https://github.com/Khan/perseus/pull/3161) [`c5416ff4df`](https://github.com/Khan/perseus/commit/c5416ff4df1d26faee3cd0ec1780b4f90b8c8185) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [CSS] Add tool to synchronize CSS Modules with legacy Aphrodite

-   Updated dependencies [[`47ea66e85a`](https://github.com/Khan/perseus/commit/47ea66e85a5dc4fbe66eea2b125b73008cf14faf), [`800c03e92e`](https://github.com/Khan/perseus/commit/800c03e92e141d3c78486ce477946700ff9ac669)]:
    -   @khanacademy/perseus-core@22.0.0
    -   @khanacademy/keypad-context@3.2.28
    -   @khanacademy/kmath@2.2.28
    -   @khanacademy/math-input@26.3.8
    -   @khanacademy/perseus-linter@4.6.10
    -   @khanacademy/perseus-score@8.2.4

## 72.8.0

### Minor Changes

-   [#3118](https://github.com/Khan/perseus/pull/3118) [`bcdd6c49ec`](https://github.com/Khan/perseus/commit/bcdd6c49ec003fe307b2e635909f7be1402460cf) Thanks [@Myranae](https://github.com/Myranae)! - Convert the dropdown widget to a functional component

### Patch Changes

-   [#3152](https://github.com/Khan/perseus/pull/3152) [`1c7a39281b`](https://github.com/Khan/perseus/commit/1c7a39281be6773e41115f8fd5eaf774d19b626e) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update tests referencing the passage widget in preparation for deprecating passage related widgets

*   [#3029](https://github.com/Khan/perseus/pull/3029) [`8bbf110810`](https://github.com/Khan/perseus/commit/8bbf110810468e7b3c5e72f7543d3cd662892b63) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - fix - add roles to ul and li items to make sure they are visible to screen readers

-   [#3144](https://github.com/Khan/perseus/pull/3144) [`74fda24aac`](https://github.com/Khan/perseus/commit/74fda24aac1256c1a502ee3c250c3710e91c101e) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Add transition for correctness styling changes

*   [#3168](https://github.com/Khan/perseus/pull/3168) [`85efea21c3`](https://github.com/Khan/perseus/commit/85efea21c3cf3a1faebd4f1f6add9e87b1076641) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix infinite loop in SvgImage component when loading graphie images. This fixes the "Maximum update depth exceeded" error (React error # 185) that was occurring when rendering graphie images (web+graphie:// URLs) in production.

-   [#3148](https://github.com/Khan/perseus/pull/3148) [`340d813130`](https://github.com/Khan/perseus/commit/340d813130684590eb5d7fe7ab65022f548b2069) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove usage of questionWithPassage and replaced it with question in Radio/Multiple Choice story in preparation for deprecating passage related widgets

-   Updated dependencies [[`1c7a39281b`](https://github.com/Khan/perseus/commit/1c7a39281be6773e41115f8fd5eaf774d19b626e), [`9574a1edc1`](https://github.com/Khan/perseus/commit/9574a1edc1b1d8b4e0eca803f236990932697502), [`8f740f9116`](https://github.com/Khan/perseus/commit/8f740f9116e6f62d74daeda5be57a4e2578c3999), [`85efea21c3`](https://github.com/Khan/perseus/commit/85efea21c3cf3a1faebd4f1f6add9e87b1076641)]:
    -   @khanacademy/perseus-core@21.2.1
    -   @khanacademy/perseus-linter@4.6.9
    -   @khanacademy/math-input@26.3.7
    -   @khanacademy/keypad-context@3.2.27
    -   @khanacademy/kmath@2.2.27
    -   @khanacademy/perseus-score@8.2.3

## 72.7.0

### Minor Changes

-   [#3150](https://github.com/Khan/perseus/pull/3150) [`0e833ec4b5`](https://github.com/Khan/perseus/commit/0e833ec4b5e3f8dd7fdc1e948138c7fc7e250d72) Thanks [@handeyeco](https://github.com/handeyeco)! - Modify HintsRenderer to ignore hints with new `placeholder` flag.

### Patch Changes

-   Updated dependencies [[`0e833ec4b5`](https://github.com/Khan/perseus/commit/0e833ec4b5e3f8dd7fdc1e948138c7fc7e250d72)]:
    -   @khanacademy/perseus-core@21.2.0
    -   @khanacademy/keypad-context@3.2.26
    -   @khanacademy/kmath@2.2.26
    -   @khanacademy/math-input@26.3.6
    -   @khanacademy/perseus-linter@4.6.8
    -   @khanacademy/perseus-score@8.2.2

## 72.6.7

### Patch Changes

-   [#3119](https://github.com/Khan/perseus/pull/3119) [`ad36c9195e`](https://github.com/Khan/perseus/commit/ad36c9195e68031b37e529c3cd1fe81e5c159cfd) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group] Create a graded group generator for testdata

*   [#3112](https://github.com/Khan/perseus/pull/3112) [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Create an interactive graph generator for testdata

-   [#3117](https://github.com/Khan/perseus/pull/3117) [`12ec59f0fe`](https://github.com/Khan/perseus/commit/12ec59f0fea0055ad1310d1b407994256f0c3897) Thanks [@nishasy](https://github.com/nishasy)! - [Group] Create a group generator for testdata

*   [#3112](https://github.com/Khan/perseus/pull/3112) [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] Delete radioQuestionBuilder and use radioWidgetGenerator in testdata instead

-   [#3120](https://github.com/Khan/perseus/pull/3120) [`e8247e65b4`](https://github.com/Khan/perseus/commit/e8247e65b482b24f18f85c6a5ee5fce3afadc383) Thanks [@nishasy](https://github.com/nishasy)! - [Graded Group Set] Create a graded group set generator for testdata

-   Updated dependencies [[`ad36c9195e`](https://github.com/Khan/perseus/commit/ad36c9195e68031b37e529c3cd1fe81e5c159cfd), [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6), [`12ec59f0fe`](https://github.com/Khan/perseus/commit/12ec59f0fea0055ad1310d1b407994256f0c3897), [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6), [`e8247e65b4`](https://github.com/Khan/perseus/commit/e8247e65b482b24f18f85c6a5ee5fce3afadc383), [`ef79632da5`](https://github.com/Khan/perseus/commit/ef79632da5e595672320e1cd1abeb9661362b7c5)]:
    -   @khanacademy/perseus-core@21.1.0
    -   @khanacademy/perseus-score@8.2.1
    -   @khanacademy/keypad-context@3.2.25
    -   @khanacademy/kmath@2.2.25
    -   @khanacademy/math-input@26.3.5
    -   @khanacademy/perseus-linter@4.6.7

## 72.6.6

### Patch Changes

-   Updated dependencies [[`50b7c8b5ea`](https://github.com/Khan/perseus/commit/50b7c8b5ea3b7f4bf0c3f3de20ff3312b7c477b6)]:
    -   @khanacademy/perseus-score@8.2.0

## 72.6.5

### Patch Changes

-   Updated dependencies [[`8f8bcd1c37`](https://github.com/Khan/perseus/commit/8f8bcd1c37c3119d27401ef088ca33d0b1ee7705)]:
    -   @khanacademy/perseus-core@21.0.2
    -   @khanacademy/keypad-context@3.2.24
    -   @khanacademy/kmath@2.2.24
    -   @khanacademy/math-input@26.3.4
    -   @khanacademy/perseus-linter@4.6.6
    -   @khanacademy/perseus-score@8.1.2

## 72.6.4

### Patch Changes

-   [#3128](https://github.com/Khan/perseus/pull/3128) [`86ecef3f5c`](https://github.com/Khan/perseus/commit/86ecef3f5cf2609dd3522a8b4f125bba086c34a3) Thanks [@handeyeco](https://github.com/handeyeco)! - Add EMPTY_RESPONSE_ERROR handling

-   Updated dependencies [[`86ecef3f5c`](https://github.com/Khan/perseus/commit/86ecef3f5cf2609dd3522a8b4f125bba086c34a3)]:
    -   @khanacademy/perseus-core@21.0.1
    -   @khanacademy/keypad-context@3.2.23
    -   @khanacademy/kmath@2.2.23
    -   @khanacademy/math-input@26.3.3
    -   @khanacademy/perseus-linter@4.6.5
    -   @khanacademy/perseus-score@8.1.1

## 72.6.3

### Patch Changes

-   [#3129](https://github.com/Khan/perseus/pull/3129) [`86eaa4374d`](https://github.com/Khan/perseus/commit/86eaa4374d62c4ba6da36f892e6abcec7190dab5) Thanks [@handeyeco](https://github.com/handeyeco)! - Sync deps

-   Updated dependencies [[`86eaa4374d`](https://github.com/Khan/perseus/commit/86eaa4374d62c4ba6da36f892e6abcec7190dab5)]:
    -   @khanacademy/math-input@26.3.2

## 72.6.2

### Patch Changes

-   [#3123](https://github.com/Khan/perseus/pull/3123) [`5f57176abc`](https://github.com/Khan/perseus/commit/5f57176abc170f469bb86b4224dc59bac833c883) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix infinite loop in image widget by removing circular dependency

## 72.6.1

### Patch Changes

-   [#3107](https://github.com/Khan/perseus/pull/3107) [`75eb53092c`](https://github.com/Khan/perseus/commit/75eb53092c04c85224ab6d586888a4ed0bf8300f) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] Delete radioQuestionBuilder and use radioWidgetGenerator in testdata instead

*   [#3106](https://github.com/Khan/perseus/pull/3106) [`5efb2b5f25`](https://github.com/Khan/perseus/commit/5efb2b5f259994be85af04967371638a4a91bda6) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] Create a radio widget generator for testdata

*   Updated dependencies [[`c674007016`](https://github.com/Khan/perseus/commit/c6740070169dedaac85056d6b972ad1f2145bc3c), [`75eb53092c`](https://github.com/Khan/perseus/commit/75eb53092c04c85224ab6d586888a4ed0bf8300f), [`5efb2b5f25`](https://github.com/Khan/perseus/commit/5efb2b5f259994be85af04967371638a4a91bda6)]:
    -   @khanacademy/perseus-core@21.0.0
    -   @khanacademy/perseus-score@8.1.0
    -   @khanacademy/keypad-context@3.2.22
    -   @khanacademy/kmath@2.2.22
    -   @khanacademy/math-input@26.3.1
    -   @khanacademy/perseus-linter@4.6.4

## 72.6.0

### Minor Changes

-   [#3055](https://github.com/Khan/perseus/pull/3055) [`10675c9fdb`](https://github.com/Khan/perseus/commit/10675c9fdb314304fbd3bef00fc367a1b8891022) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Use WB View instead of fake-react-native-web View

*   [#3059](https://github.com/Khan/perseus/pull/3059) [`bbf2199102`](https://github.com/Khan/perseus/commit/bbf2199102cbc54444216765083e25f11948fd54) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix Keypad uneven keys column width

### Patch Changes

-   Updated dependencies [[`545f7eab9a`](https://github.com/Khan/perseus/commit/545f7eab9a1b4da722709705561d46763155bfa8), [`10675c9fdb`](https://github.com/Khan/perseus/commit/10675c9fdb314304fbd3bef00fc367a1b8891022), [`bbf2199102`](https://github.com/Khan/perseus/commit/bbf2199102cbc54444216765083e25f11948fd54)]:
    -   @khanacademy/math-input@26.3.0

## 72.5.0

### Minor Changes

-   [#3094](https://github.com/Khan/perseus/pull/3094) [`b5ea7e8be7`](https://github.com/Khan/perseus/commit/b5ea7e8be75c1db686413b4f28c8fa117093a786) Thanks [@ealonas](https://github.com/ealonas)! - Enable dismissal of the definition widget's tooltip popover by hitting the escape key to improve accessibility.

### Patch Changes

-   [#3102](https://github.com/Khan/perseus/pull/3102) [`ca6488f385`](https://github.com/Khan/perseus/commit/ca6488f385f53f14d5387d73b685456b53845c67) Thanks [@nishasy](https://github.com/nishasy)! - Update snapshots

*   [#3111](https://github.com/Khan/perseus/pull/3111) [`bee54d9d72`](https://github.com/Khan/perseus/commit/bee54d9d72c2e3f03e3f1c68a703cc3068045817) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Sync dev deps with frontend commit 88fc96cdedca57bc7fc247e88a2886f1c3b8568b

-   [#3105](https://github.com/Khan/perseus/pull/3105) [`5027aca0ac`](https://github.com/Khan/perseus/commit/5027aca0ac9cde4a6c00cc4535b1dee819f52dea) Thanks [@nishasy](https://github.com/nishasy)! - [Definition] Create definition widget generator for testdata

*   [#3104](https://github.com/Khan/perseus/pull/3104) [`71908ba4a3`](https://github.com/Khan/perseus/commit/71908ba4a3d4377e3f8a16b537248ade13d7b753) Thanks [@nishasy](https://github.com/nishasy)! - [Explanation] Create explanation widget generator for testdata

-   [#3109](https://github.com/Khan/perseus/pull/3109) [`2d84e2094c`](https://github.com/Khan/perseus/commit/2d84e2094c2a62047779c37a39a9f03cca24071b) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Move getFigureForType into perseus-core

*   [#3110](https://github.com/Khan/perseus/pull/3110) [`bdf5819aa8`](https://github.com/Khan/perseus/commit/bdf5819aa878c3dd7f8aabffa81e76ce7c8d41d4) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix minified react #185 error related to image widget change

-   [#3096](https://github.com/Khan/perseus/pull/3096) [`5c3578f34f`](https://github.com/Khan/perseus/commit/5c3578f34f4e439c9905a7c9ab265635d9f219a3) Thanks [@nishasy](https://github.com/nishasy)! - [Dropdown] Create dropdown widget generator for testdata

*   [#3092](https://github.com/Khan/perseus/pull/3092) [`8425937fa6`](https://github.com/Khan/perseus/commit/8425937fa608a5ea163f2501391d435b5c0f735c) Thanks [@nishasy](https://github.com/nishasy)! - [Expression] Creat expression widget generator for testdata

-   [#3093](https://github.com/Khan/perseus/pull/3093) [`de07b91b0e`](https://github.com/Khan/perseus/commit/de07b91b0e36c623709d6a4f35c1869582b49a32) Thanks [@nishasy](https://github.com/nishasy)! - [Numeric Input] Create numeric input widget generator for testdata

*   [#3103](https://github.com/Khan/perseus/pull/3103) [`51e1ccdc45`](https://github.com/Khan/perseus/commit/51e1ccdc450735ca048fc4c036a853c270213cce) Thanks [@nishasy](https://github.com/nishasy)! - Update snapshots

*   Updated dependencies [[`5027aca0ac`](https://github.com/Khan/perseus/commit/5027aca0ac9cde4a6c00cc4535b1dee819f52dea), [`71908ba4a3`](https://github.com/Khan/perseus/commit/71908ba4a3d4377e3f8a16b537248ade13d7b753), [`2d84e2094c`](https://github.com/Khan/perseus/commit/2d84e2094c2a62047779c37a39a9f03cca24071b), [`5c3578f34f`](https://github.com/Khan/perseus/commit/5c3578f34f4e439c9905a7c9ab265635d9f219a3), [`8425937fa6`](https://github.com/Khan/perseus/commit/8425937fa608a5ea163f2501391d435b5c0f735c), [`de07b91b0e`](https://github.com/Khan/perseus/commit/de07b91b0e36c623709d6a4f35c1869582b49a32)]:
    -   @khanacademy/perseus-core@20.4.1
    -   @khanacademy/perseus-score@8.0.10
    -   @khanacademy/keypad-context@3.2.21
    -   @khanacademy/kmath@2.2.21
    -   @khanacademy/math-input@26.2.24
    -   @khanacademy/perseus-linter@4.6.3

## 72.4.0

### Minor Changes

-   [#3091](https://github.com/Khan/perseus/pull/3091) [`27ab0dba64`](https://github.com/Khan/perseus/commit/27ab0dba6491476adf0412126392a426a316b266) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Move the Khanmigo data functions to Perseus Core for Server Side Scoring initiative

### Patch Changes

-   [#3086](https://github.com/Khan/perseus/pull/3086) [`0d1d39b563`](https://github.com/Khan/perseus/commit/0d1d39b563eaba5549d3d732b3fefce7d6697108) Thanks [@nishasy](https://github.com/nishasy)! - Create free response widget generator for testdata

*   [#3098](https://github.com/Khan/perseus/pull/3098) [`7df7755d56`](https://github.com/Khan/perseus/commit/7df7755d56b7b72496e5a5a2cf62d047e1d88fc1) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Sync dependencies

*   Updated dependencies [[`27ab0dba64`](https://github.com/Khan/perseus/commit/27ab0dba6491476adf0412126392a426a316b266), [`0d1d39b563`](https://github.com/Khan/perseus/commit/0d1d39b563eaba5549d3d732b3fefce7d6697108), [`7df7755d56`](https://github.com/Khan/perseus/commit/7df7755d56b7b72496e5a5a2cf62d047e1d88fc1)]:
    -   @khanacademy/perseus-core@20.4.0
    -   @khanacademy/math-input@26.2.23
    -   @khanacademy/keypad-context@3.2.20
    -   @khanacademy/kmath@2.2.20
    -   @khanacademy/perseus-linter@4.6.2
    -   @khanacademy/perseus-score@8.0.9

## 72.3.0

### Minor Changes

-   [#3050](https://github.com/Khan/perseus/pull/3050) [`29cd960359`](https://github.com/Khan/perseus/commit/29cd960359660b5eacadf82f54e4a0d78ee6317f) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Do not apply custom aligment float left or right to mobile it will be display block instead.

*   [#3063](https://github.com/Khan/perseus/pull/3063) [`4bfa62cefe`](https://github.com/Khan/perseus/commit/4bfa62cefe367a351c7e3dd2c3a74edf102245f9) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix SvgImage styling so content will not overflow when displaying a preview like graphie images

### Patch Changes

-   [#3085](https://github.com/Khan/perseus/pull/3085) [`a7bc025971`](https://github.com/Khan/perseus/commit/a7bc025971f3c5548fb5dac80f82afe0c262f102) Thanks [@nishasy](https://github.com/nishasy)! - [Video] Create video widget generator for testdata

*   [#3067](https://github.com/Khan/perseus/pull/3067) [`9d7332d86d`](https://github.com/Khan/perseus/commit/9d7332d86daf62fbdda64ecf0dedfa8b5e17db86) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Chrome translate causes rendering error

-   [#3027](https://github.com/Khan/perseus/pull/3027) [`d410783087`](https://github.com/Khan/perseus/commit/d41078308789fa63a3b815a2e0cc59eece986ede) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Analytics] Updating rendering analytics events to use accurate widgetIds

*   [#3087](https://github.com/Khan/perseus/pull/3087) [`889b0b3aff`](https://github.com/Khan/perseus/commit/889b0b3affff534ca5a6d9e067290fa7c4fb684b) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

-   [#3069](https://github.com/Khan/perseus/pull/3069) [`c112928d3d`](https://github.com/Khan/perseus/commit/c112928d3d9dd51b03a7a328148ef1d625da2a66) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Upgrade to pnpm@10.22.0

*   [#3039](https://github.com/Khan/perseus/pull/3039) [`ff91465ad5`](https://github.com/Khan/perseus/commit/ff91465ad524959600cae7ea690048e4367ea161) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding rendering events to grapher, graded-group, graded-group-set, matrix, orderer, passage, and plotter

*   Updated dependencies [[`a7bc025971`](https://github.com/Khan/perseus/commit/a7bc025971f3c5548fb5dac80f82afe0c262f102), [`29cd960359`](https://github.com/Khan/perseus/commit/29cd960359660b5eacadf82f54e4a0d78ee6317f), [`889b0b3aff`](https://github.com/Khan/perseus/commit/889b0b3affff534ca5a6d9e067290fa7c4fb684b), [`c112928d3d`](https://github.com/Khan/perseus/commit/c112928d3d9dd51b03a7a328148ef1d625da2a66)]:
    -   @khanacademy/perseus-core@20.3.0
    -   @khanacademy/math-input@26.2.22
    -   @khanacademy/kas@2.1.6
    -   @khanacademy/keypad-context@3.2.19
    -   @khanacademy/kmath@2.2.19
    -   @khanacademy/perseus-linter@4.6.1
    -   @khanacademy/perseus-score@8.0.8
    -   @khanacademy/perseus-utils@2.1.4
    -   @khanacademy/pure-markdown@2.2.4
    -   @khanacademy/simple-markdown@2.1.4

## 72.2.1

### Patch Changes

-   [#3060](https://github.com/Khan/perseus/pull/3060) [`bae4cfa6f1`](https://github.com/Khan/perseus/commit/bae4cfa6f10410b2e2b5ea558a56c1231fa4e744) Thanks [@nishasy](https://github.com/nishasy)! - Add Label Image widget save warnings to perseus linter

*   [#3066](https://github.com/Khan/perseus/pull/3066) [`2baef997c0`](https://github.com/Khan/perseus/commit/2baef997c0398909fd808071ba0a1a2497720ea9) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Sync Dependencies and Hashes

-   [#3058](https://github.com/Khan/perseus/pull/3058) [`58f942cb9c`](https://github.com/Khan/perseus/commit/58f942cb9cfb04638f74c79aad444ccfb6b7ce97) Thanks [@nishasy](https://github.com/nishasy)! - Add Python Program widget save warnings to perseus linter

*   [#3061](https://github.com/Khan/perseus/pull/3061) [`022624f6f6`](https://github.com/Khan/perseus/commit/022624f6f682a18529b0c381746e3b7d8beb77f2) Thanks [@nishasy](https://github.com/nishasy)! - Add Interactive Graph widget save warnings to perseus linter

-   [#3006](https://github.com/Khan/perseus/pull/3006) [`01d273fcfb`](https://github.com/Khan/perseus/commit/01d273fcfb00f707412832138952220f66585dfb) Thanks [@Myranae](https://github.com/Myranae)! - Add catalog hash system for dependency tracking

*   [#3057](https://github.com/Khan/perseus/pull/3057) [`723d2101e7`](https://github.com/Khan/perseus/commit/723d2101e76509d7557d2a4745a9bbc7ecd55cc7) Thanks [@nishasy](https://github.com/nishasy)! - Add Phet Simulation widget save warnings to perseus linter

-   [#3038](https://github.com/Khan/perseus/pull/3038) [`d697b6439b`](https://github.com/Khan/perseus/commit/d697b6439b094739bb457022986b250bd16b27b0) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Updates css to reference new radio data widget name

-   Updated dependencies [[`c9066e6ac0`](https://github.com/Khan/perseus/commit/c9066e6ac0d30eaae47b9568766751039d734db0), [`bae4cfa6f1`](https://github.com/Khan/perseus/commit/bae4cfa6f10410b2e2b5ea558a56c1231fa4e744), [`5f01d377f4`](https://github.com/Khan/perseus/commit/5f01d377f4d91e4ec66405aef8ea8cef7f1d4200), [`2baef997c0`](https://github.com/Khan/perseus/commit/2baef997c0398909fd808071ba0a1a2497720ea9), [`58f942cb9c`](https://github.com/Khan/perseus/commit/58f942cb9cfb04638f74c79aad444ccfb6b7ce97), [`022624f6f6`](https://github.com/Khan/perseus/commit/022624f6f682a18529b0c381746e3b7d8beb77f2), [`01d273fcfb`](https://github.com/Khan/perseus/commit/01d273fcfb00f707412832138952220f66585dfb), [`723d2101e7`](https://github.com/Khan/perseus/commit/723d2101e76509d7557d2a4745a9bbc7ecd55cc7)]:
    -   @khanacademy/perseus-linter@4.6.0
    -   @khanacademy/perseus-core@20.2.1
    -   @khanacademy/math-input@26.2.21
    -   @khanacademy/kas@2.1.5
    -   @khanacademy/keypad-context@3.2.18
    -   @khanacademy/kmath@2.2.18
    -   @khanacademy/perseus-score@8.0.7
    -   @khanacademy/perseus-utils@2.1.3
    -   @khanacademy/pure-markdown@2.2.3
    -   @khanacademy/simple-markdown@2.1.3

## 72.2.0

### Minor Changes

-   [#3037](https://github.com/Khan/perseus/pull/3037) [`39c890acc5`](https://github.com/Khan/perseus/commit/39c890acc5d5dfd1d3961c2d25228eb93a86b616) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Allow zooming on Graphie images

*   [#3009](https://github.com/Khan/perseus/pull/3009) [`8d3beb2743`](https://github.com/Khan/perseus/commit/8d3beb2743e4c0c2ee264f3cf782098a5b71ce76) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Remove ZoomService in favor of WB Modal

### Patch Changes

-   [#3044](https://github.com/Khan/perseus/pull/3044) [`78e15ef4e6`](https://github.com/Khan/perseus/commit/78e15ef4e64b97338a8f05b128b1c09c8bbc31f9) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Image zoom fixes - remove scrolling for portrait images, command click on main image instead of zoomed image

*   [#3043](https://github.com/Khan/perseus/pull/3043) [`98245b0f3a`](https://github.com/Khan/perseus/commit/98245b0f3ae5fc398cce18f988ae48491ee16e59) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix bottom margin when rendering in mobile

*   Updated dependencies [[`ceb7a70bfa`](https://github.com/Khan/perseus/commit/ceb7a70bfad68e736fb670af8039bac17ae9df61), [`fc6273b10d`](https://github.com/Khan/perseus/commit/fc6273b10de94819d41880eba9848a0ff50e618a), [`18261c3294`](https://github.com/Khan/perseus/commit/18261c3294bb5f0175e6d44e0c0bb61e75212192)]:
    -   @khanacademy/math-input@26.2.20
    -   @khanacademy/perseus-linter@4.5.0

## 72.1.1

### Patch Changes

-   [#3032](https://github.com/Khan/perseus/pull/3032) [`9201e1887b`](https://github.com/Khan/perseus/commit/9201e1887bdacdcc8982a114bd903be8d1d9d015) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Error Boundary] Add stack trace to error payload to aid in troubleshooting rendering errors

*   [#3046](https://github.com/Khan/perseus/pull/3046) [`b8e0ea16ff`](https://github.com/Khan/perseus/commit/b8e0ea16ff389466a2efc7e87749a9d6ddf716cc) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

*   Updated dependencies [[`9201e1887b`](https://github.com/Khan/perseus/commit/9201e1887bdacdcc8982a114bd903be8d1d9d015), [`b8e0ea16ff`](https://github.com/Khan/perseus/commit/b8e0ea16ff389466a2efc7e87749a9d6ddf716cc), [`099aeff249`](https://github.com/Khan/perseus/commit/099aeff249a3af7b060b9c36f5a2d36488d7ee84)]:
    -   @khanacademy/perseus-core@20.2.0
    -   @khanacademy/math-input@26.2.19
    -   @khanacademy/keypad-context@3.2.17
    -   @khanacademy/kmath@2.2.17
    -   @khanacademy/perseus-linter@4.4.7
    -   @khanacademy/perseus-score@8.0.6

## 72.1.0

### Minor Changes

-   [#3020](https://github.com/Khan/perseus/pull/3020) [`ac6267009e`](https://github.com/Khan/perseus/commit/ac6267009e1308f317f306f95a39f6b56a397fc8) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove `Util.split` - was needed to patch a bug in IE8.

### Patch Changes

-   [#3030](https://github.com/Khan/perseus/pull/3030) [`9a3d65a370`](https://github.com/Khan/perseus/commit/9a3d65a3709f6db4de8f2c4ec3972ebe770a6480) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Re-publish to enable trusted publishing

*   [#3017](https://github.com/Khan/perseus/pull/3017) [`6fa388c9e7`](https://github.com/Khan/perseus/commit/6fa388c9e72a39822e1c8374857f95e7961498f1) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding rendering analytics events to perseus widgets

-   [#3026](https://github.com/Khan/perseus/pull/3026) [`13543516c2`](https://github.com/Khan/perseus/commit/13543516c2666486d65077ab055a9ac8d456e01e) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding rending metrics to more widgets.

*   [#3028](https://github.com/Khan/perseus/pull/3028) [`8859e97f01`](https://github.com/Khan/perseus/commit/8859e97f0140a18e8924d13f6b18a6d38206dbf2) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Update the axis labels to be TeX by default again

-   [#3022](https://github.com/Khan/perseus/pull/3022) [`86dfe96298`](https://github.com/Khan/perseus/commit/86dfe96298dcdb64a1ba9096241354395f30ce02) Thanks [@nishasy](https://github.com/nishasy)! - [Image] Possible fix for infinite loop rendering error

-   Updated dependencies [[`9a3d65a370`](https://github.com/Khan/perseus/commit/9a3d65a3709f6db4de8f2c4ec3972ebe770a6480), [`8859e97f01`](https://github.com/Khan/perseus/commit/8859e97f0140a18e8924d13f6b18a6d38206dbf2)]:
    -   @khanacademy/kas@2.1.4
    -   @khanacademy/keypad-context@3.2.16
    -   @khanacademy/kmath@2.2.16
    -   @khanacademy/math-input@26.2.18
    -   @khanacademy/perseus-core@20.1.4
    -   @khanacademy/perseus-linter@4.4.6
    -   @khanacademy/perseus-score@8.0.5
    -   @khanacademy/perseus-utils@2.1.2
    -   @khanacademy/pure-markdown@2.2.2
    -   @khanacademy/simple-markdown@2.1.2

## 72.0.0

### Major Changes

-   [#2978](https://github.com/Khan/perseus/pull/2978) [`2c7d4139e9`](https://github.com/Khan/perseus/commit/2c7d4139e9f8768530897ce1dccd7b3803155ad7) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove deprecated APIOption: GroupMetadataEditor

*   [#2979](https://github.com/Khan/perseus/pull/2979) [`8539c08bcf`](https://github.com/Khan/perseus/commit/8539c08bcf1b48d22745f7ab9a9d5188a1265523) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove unused/deprecated APIOption: groupAnnotator

### Patch Changes

-   [#2979](https://github.com/Khan/perseus/pull/2979) [`8539c08bcf`](https://github.com/Khan/perseus/commit/8539c08bcf1b48d22745f7ab9a9d5188a1265523) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Comment update removing reference to deleted APIOption: groupAnnotator

## 71.6.0

### Minor Changes

-   [#2958](https://github.com/Khan/perseus/pull/2958) [`f89e3f6f72`](https://github.com/Khan/perseus/commit/f89e3f6f72d781e39134ed012991f16a562036a3) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of a new editingDisabled mode for our Perseus Editors

## 71.5.0

### Minor Changes

-   [#2972](https://github.com/Khan/perseus/pull/2972) [`d0309d0b1f`](https://github.com/Khan/perseus/commit/d0309d0b1f59e88b4a59fe23fd6d737c900f1c7d) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Fix image widget semantics so that images are images rather than buttons + make all images zoomable

### Patch Changes

-   [#3011](https://github.com/Khan/perseus/pull/3011) [`79959b9d3e`](https://github.com/Khan/perseus/commit/79959b9d3e37f2a46690a4d4847ff9bbe17353e9) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Sync dependencies with Frontend

*   [#3011](https://github.com/Khan/perseus/pull/3011) [`79959b9d3e`](https://github.com/Khan/perseus/commit/79959b9d3e37f2a46690a4d4847ff9bbe17353e9) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Line breaks in rationale were not showing

-   [#3008](https://github.com/Khan/perseus/pull/3008) [`7180091927`](https://github.com/Khan/perseus/commit/7180091927b3115e33ac9b31164ae4a2545b636c) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Fix image stretching vertically in markdown tables in Safari

-   Updated dependencies [[`79959b9d3e`](https://github.com/Khan/perseus/commit/79959b9d3e37f2a46690a4d4847ff9bbe17353e9)]:
    -   @khanacademy/math-input@26.2.17

## 71.4.2

### Patch Changes

-   [#2995](https://github.com/Khan/perseus/pull/2995) [`f77253dfe4`](https://github.com/Khan/perseus/commit/f77253dfe47f5845ac0a1b3373d0ad17c8e0141b) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Interactive Graph] Bugfix - Locked functions not rendering when domain is not set

## 71.4.1

### Patch Changes

-   [#2988](https://github.com/Khan/perseus/pull/2988) [`525b33683e`](https://github.com/Khan/perseus/commit/525b33683ecd4dd2ce9182ff153e978dce41dfa3) Thanks [@Myranae](https://github.com/Myranae)! - Add visual regression tests for Dropdown

*   [#2990](https://github.com/Khan/perseus/pull/2990) [`b843ed6113`](https://github.com/Khan/perseus/commit/b843ed6113bb4feed5c5bc7ff49434eb3b546465) Thanks [@handeyeco](https://github.com/handeyeco)! - Run knip to clean up unused code and exports

-   [#2996](https://github.com/Khan/perseus/pull/2996) [`26f4f1f02b`](https://github.com/Khan/perseus/commit/26f4f1f02b1dd9dec840b3b5503e2a87f4e34555) Thanks [@Myranae](https://github.com/Myranae)! - Sync deps

-   Updated dependencies [[`b843ed6113`](https://github.com/Khan/perseus/commit/b843ed6113bb4feed5c5bc7ff49434eb3b546465), [`26f4f1f02b`](https://github.com/Khan/perseus/commit/26f4f1f02b1dd9dec840b3b5503e2a87f4e34555)]:
    -   @khanacademy/keypad-context@3.2.15
    -   @khanacademy/math-input@26.2.16
    -   @khanacademy/perseus-core@20.1.3
    -   @khanacademy/perseus-linter@4.4.5
    -   @khanacademy/perseus-score@8.0.4
    -   @khanacademy/kmath@2.2.15

## 71.4.0

### Minor Changes

-   [#2899](https://github.com/Khan/perseus/pull/2899) [`8796333c12`](https://github.com/Khan/perseus/commit/8796333c1282577c761d799f44d066c4837b04ba) Thanks [@Myranae](https://github.com/Myranae)! - Refactor Definition to use semantic colors and font styling

*   [#2911](https://github.com/Khan/perseus/pull/2911) [`96341cf42f`](https://github.com/Khan/perseus/commit/96341cf42fa253055edbf22cf28b5133e024140c) Thanks [@Myranae](https://github.com/Myranae)! - Refactor Image to use semantic colors and font styling

-   [#2909](https://github.com/Khan/perseus/pull/2909) [`7ab2de8dad`](https://github.com/Khan/perseus/commit/7ab2de8dadd2d9d9042952ba1f6fe9c0654e0824) Thanks [@Myranae](https://github.com/Myranae)! - Refactor Explanation to use semantic font size

### Patch Changes

-   [#2933](https://github.com/Khan/perseus/pull/2933) [`43001b76c1`](https://github.com/Khan/perseus/commit/43001b76c165affe34ccc098bc54f29dd8d3a2e1) Thanks [@Myranae](https://github.com/Myranae)! - Remove unneeded interactions stories

*   [#2981](https://github.com/Khan/perseus/pull/2981) [`1ddcb6b800`](https://github.com/Khan/perseus/commit/1ddcb6b800ebc19fce4665598f20817200330123) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor type fixes

-   [#2942](https://github.com/Khan/perseus/pull/2942) [`39c9590f1f`](https://github.com/Khan/perseus/commit/39c9590f1f20269c97decacbd259e513e1b44287) Thanks [@Myranae](https://github.com/Myranae)! - Definition style update based on Figma designs

*   [#2980](https://github.com/Khan/perseus/pull/2980) [`63a52f3ee1`](https://github.com/Khan/perseus/commit/63a52f3ee1e26ab0ec7b88fbcfd61e40d5b159dc) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor type fixes preparing for upgrade to TypeScript 5.9.3

*   Updated dependencies [[`1ddcb6b800`](https://github.com/Khan/perseus/commit/1ddcb6b800ebc19fce4665598f20817200330123)]:
    -   @khanacademy/perseus-core@20.1.2
    -   @khanacademy/keypad-context@3.2.14
    -   @khanacademy/kmath@2.2.14
    -   @khanacademy/math-input@26.2.15
    -   @khanacademy/perseus-linter@4.4.4
    -   @khanacademy/perseus-score@8.0.3

## 71.3.2

### Patch Changes

-   [#2982](https://github.com/Khan/perseus/pull/2982) [`24d025b7c7`](https://github.com/Khan/perseus/commit/24d025b7c7c472ba68469a761cced16315f7a374) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Include provenance information when publishing to npmjs

-   Updated dependencies [[`24d025b7c7`](https://github.com/Khan/perseus/commit/24d025b7c7c472ba68469a761cced16315f7a374), [`f5fa5d5203`](https://github.com/Khan/perseus/commit/f5fa5d520333e747ae65a0d3b5bc6bda79b3e7f1)]:
    -   @khanacademy/kas@2.1.3
    -   @khanacademy/keypad-context@3.2.13
    -   @khanacademy/kmath@2.2.13
    -   @khanacademy/math-input@26.2.14
    -   @khanacademy/perseus-core@20.1.1
    -   @khanacademy/perseus-linter@4.4.3
    -   @khanacademy/perseus-score@8.0.2
    -   @khanacademy/perseus-utils@2.1.1
    -   @khanacademy/pure-markdown@2.2.1
    -   @khanacademy/simple-markdown@2.1.1

## 71.3.1

### Patch Changes

-   [#2971](https://github.com/Khan/perseus/pull/2971) [`251f569213`](https://github.com/Khan/perseus/commit/251f56921327ea75a62ac8ba2647eba912d29e10) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix image not displaying in exercise translator

## 71.3.0

### Minor Changes

-   [#2964](https://github.com/Khan/perseus/pull/2964) [`47ba785e06`](https://github.com/Khan/perseus/commit/47ba785e06a85b7592c55da19ffa3656bea710b7) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add support for aligning the image widget to float left or float right

### Patch Changes

-   [#2965](https://github.com/Khan/perseus/pull/2965) [`3c32921888`](https://github.com/Khan/perseus/commit/3c3292188854a1ad4338c418a52ab27f3d4f2198) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Make choice indicator read math when using screen reader

-   Updated dependencies [[`3d5bb1b0b5`](https://github.com/Khan/perseus/commit/3d5bb1b0b5c5cbd2b78974ddf826d93752f5bd66), [`47ba785e06`](https://github.com/Khan/perseus/commit/47ba785e06a85b7592c55da19ffa3656bea710b7)]:
    -   @khanacademy/perseus-core@20.1.0
    -   @khanacademy/keypad-context@3.2.12
    -   @khanacademy/kmath@2.2.12
    -   @khanacademy/math-input@26.2.13
    -   @khanacademy/perseus-linter@4.4.2
    -   @khanacademy/perseus-score@8.0.1

## 71.2.3

### Patch Changes

-   [#2960](https://github.com/Khan/perseus/pull/2960) [`b328f7fa6a`](https://github.com/Khan/perseus/commit/b328f7fa6a5c11be53554b60a93d4e03e7e79d6a) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Numeric Input] Add visual regression tests

*   [#2954](https://github.com/Khan/perseus/pull/2954) [`2db4326665`](https://github.com/Khan/perseus/commit/2db43266656b058503818a6550ce9c520d1086fb) Thanks [@jaredly](https://github.com/jaredly)! - Fix numeric-input fraction approximation

*   Updated dependencies [[`b3a751707c`](https://github.com/Khan/perseus/commit/b3a751707c44437875efc16a21b505a7ec7879c6)]:
    -   @khanacademy/perseus-core@20.0.0
    -   @khanacademy/perseus-score@8.0.0
    -   @khanacademy/keypad-context@3.2.11
    -   @khanacademy/kmath@2.2.11
    -   @khanacademy/math-input@26.2.12
    -   @khanacademy/perseus-linter@4.4.1

## 71.2.2

### Patch Changes

-   [#2956](https://github.com/Khan/perseus/pull/2956) [`2274854c9b`](https://github.com/Khan/perseus/commit/2274854c9b033e502695bc28173b43e75c628301) Thanks [@jaredly](https://github.com/jaredly)! - Fix bug where user selection would be moved to the end after every input in a math-input widget

*   [#2943](https://github.com/Khan/perseus/pull/2943) [`572916984f`](https://github.com/Khan/perseus/commit/572916984fcac1248393a8e5023273043a018e4f) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Use large image size for zoom if available

## 71.2.1

### Patch Changes

-   [#2950](https://github.com/Khan/perseus/pull/2950) [`ce47e5afa4`](https://github.com/Khan/perseus/commit/ce47e5afa4f1d253e6de9d29f85b273b2a582bcd) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Selected choices don't turn blue when in articles

## 71.2.0

### Minor Changes

-   [#2941](https://github.com/Khan/perseus/pull/2941) [`ea232094e7`](https://github.com/Khan/perseus/commit/ea232094e764e77d61067509cc137c5ed53f8f0e) Thanks [@jaredly](https://github.com/jaredly)! - Add getCorrectUserInput for dropdown, expression, input-number, label-image, and numeric-input

### Patch Changes

-   [#2947](https://github.com/Khan/perseus/pull/2947) [`7e830864aa`](https://github.com/Khan/perseus/commit/7e830864aab51afd1192cd92fdebd9adc664f74b) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Additional space needed between choice text and rationale

## 71.1.1

### Patch Changes

-   [#2945](https://github.com/Khan/perseus/pull/2945) [`97271406f2`](https://github.com/Khan/perseus/commit/97271406f2e929ff00306cbfdeb6ca950512a7af) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Borders next to correct choices should not show

-   Updated dependencies [[`658b772c88`](https://github.com/Khan/perseus/commit/658b772c88f519b15006962bf5f27b91711e57c6), [`18c925f3e0`](https://github.com/Khan/perseus/commit/18c925f3e057dcb0c3f970af5e78a62591c4ce55)]:
    -   @khanacademy/perseus-core@19.5.0
    -   @khanacademy/perseus-linter@4.4.0
    -   @khanacademy/keypad-context@3.2.10
    -   @khanacademy/kmath@2.2.10
    -   @khanacademy/math-input@26.2.11
    -   @khanacademy/perseus-score@7.7.10

## 71.1.0

### Minor Changes

-   [#2820](https://github.com/Khan/perseus/pull/2820) [`51b6617d74`](https://github.com/Khan/perseus/commit/51b6617d7411fb0c099facc6fa8bde875dbba25f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Remove the isLastUsedWidget property from Perseus, as it is not used.

### Patch Changes

-   [#2928](https://github.com/Khan/perseus/pull/2928) [`94b7669578`](https://github.com/Khan/perseus/commit/94b76695781bf8c29bd40c7094aa209ab197ad33) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Ensure fade bars match the background color of container

*   [#2895](https://github.com/Khan/perseus/pull/2895) [`cf3a7b54de`](https://github.com/Khan/perseus/commit/cf3a7b54decc21fa28e05fbcbd7c847168a48b53) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing several iOS app bugs related to Interactive Graph

*   Updated dependencies [[`e8bcb1b1ef`](https://github.com/Khan/perseus/commit/e8bcb1b1efc96317fd8b55dc0ff563d704e44e0b)]:
    -   @khanacademy/math-input@26.2.10

## 71.0.0

### Major Changes

-   [#2934](https://github.com/Khan/perseus/pull/2934) [`75a9cf1143`](https://github.com/Khan/perseus/commit/75a9cf1143606b2afd2f1e5dacbbea793069e89e) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Require dependencies as a prop for HintRenderer

### Patch Changes

-   [#2919](https://github.com/Khan/perseus/pull/2919) [`413fc41cf6`](https://github.com/Khan/perseus/commit/413fc41cf658b21458e794e264d01f3e794295be) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Add screen reader announcements to help clarify state to the user

*   [#2922](https://github.com/Khan/perseus/pull/2922) [`3277e34456`](https://github.com/Khan/perseus/commit/3277e3445654903e41e145ce7d50b6016261511c) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove the internal concept of ReviewModeRubric

*   Updated dependencies [[`e62fd04eb1`](https://github.com/Khan/perseus/commit/e62fd04eb14ddb7fd7ab258ae77b8c995f5f1735)]:
    -   @khanacademy/perseus-linter@4.3.10

## 70.1.0

### Minor Changes

-   [#2918](https://github.com/Khan/perseus/pull/2918) [`42c456d99e`](https://github.com/Khan/perseus/commit/42c456d99e0002589c088c721f09cbb26ea57b2c) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add new decorative props in Image Widget

### Patch Changes

-   [#2924](https://github.com/Khan/perseus/pull/2924) [`5d2a6b07ef`](https://github.com/Khan/perseus/commit/5d2a6b07ef29fdbd6b3458b8abe4dbad480ce2b5) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add feature flag check for decorative

-   Updated dependencies [[`42c456d99e`](https://github.com/Khan/perseus/commit/42c456d99e0002589c088c721f09cbb26ea57b2c)]:
    -   @khanacademy/perseus-core@19.4.0
    -   @khanacademy/keypad-context@3.2.9
    -   @khanacademy/kmath@2.2.9
    -   @khanacademy/math-input@26.2.9
    -   @khanacademy/perseus-linter@4.3.9
    -   @khanacademy/perseus-score@7.7.9

## 70.0.0

### Major Changes

-   [#2873](https://github.com/Khan/perseus/pull/2873) [`427cec2376`](https://github.com/Khan/perseus/commit/427cec23769249686ae9744804dc30b4264bffb9) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Add generateUrl dependency function which will replace staticUrl and toAbsoluteUrl

### Patch Changes

-   [#2913](https://github.com/Khan/perseus/pull/2913) [`37eeac9784`](https://github.com/Khan/perseus/commit/37eeac97844467b249910e1f9b0c87c3404f3053) Thanks [@beaesguerra](https://github.com/beaesguerra)! - Update WB Banner usage to remove use of the deprecated `layout` prop

## 69.3.0

### Minor Changes

-   [#2908](https://github.com/Khan/perseus/pull/2908) [`d60a719785`](https://github.com/Khan/perseus/commit/d60a7197855d8c05c45ba272d89b7057cf9e3503) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) (a11y) | Add long description field to Image widget editor

*   [#2910](https://github.com/Khan/perseus/pull/2910) [`55769ff4da`](https://github.com/Khan/perseus/commit/55769ff4da8020e8a9a8bdbbd11d09dc03fc97f8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing several issues related to User Input in our Explanation and Number Line Widgets

### Patch Changes

-   [#2887](https://github.com/Khan/perseus/pull/2887) [`1ec4595857`](https://github.com/Khan/perseus/commit/1ec4595857d2ca28ab9f011c6e2fcdb29a3d7140) Thanks [@handeyeco](https://github.com/handeyeco)! - Add regression test for answerless-to-answerful transition

*   [#2862](https://github.com/Khan/perseus/pull/2862) [`4e9b6f012d`](https://github.com/Khan/perseus/commit/4e9b6f012d18bb00a6077c077f49063b11f24cd3) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add support for colon division symbol according to users locale

-   [#2903](https://github.com/Khan/perseus/pull/2903) [`79a6fc682b`](https://github.com/Khan/perseus/commit/79a6fc682b5a6674383b3e609f34c5efa8ffe4ec) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix rendering error in InputWithExamples, changing replaceAll to replace to be old browser compatible

-   Updated dependencies [[`4e9b6f012d`](https://github.com/Khan/perseus/commit/4e9b6f012d18bb00a6077c077f49063b11f24cd3), [`55769ff4da`](https://github.com/Khan/perseus/commit/55769ff4da8020e8a9a8bdbbd11d09dc03fc97f8), [`4733bbb3a8`](https://github.com/Khan/perseus/commit/4733bbb3a8ed2f7e20ef879a271198f7b2f6deb0)]:
    -   @khanacademy/kas@2.1.2
    -   @khanacademy/math-input@26.2.8
    -   @khanacademy/perseus-core@19.3.0
    -   @khanacademy/perseus-score@7.7.8
    -   @khanacademy/keypad-context@3.2.8
    -   @khanacademy/kmath@2.2.8
    -   @khanacademy/perseus-linter@4.3.8

## 69.2.0

### Minor Changes

-   [#2883](https://github.com/Khan/perseus/pull/2883) [`d0eff84625`](https://github.com/Khan/perseus/commit/d0eff846251ca73a881950d88c9ff08ed54ba726) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Add `longDescription` to Image widget ("Explore image" button + modal) for mobile

### Patch Changes

-   [#2896](https://github.com/Khan/perseus/pull/2896) [`952312b7e9`](https://github.com/Khan/perseus/commit/952312b7e96948f59a675a095f94b2ea32d4d717) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Cleanup unused underscore imports

*   [#2897](https://github.com/Khan/perseus/pull/2897) [`9a9d4f9369`](https://github.com/Khan/perseus/commit/9a9d4f9369ef93158a3f3c7d106d337b67745e24) Thanks [@nishasy](https://github.com/nishasy)! - Fix image sizing within grouped questions

*   Updated dependencies [[`d0eff84625`](https://github.com/Khan/perseus/commit/d0eff846251ca73a881950d88c9ff08ed54ba726)]:
    -   @khanacademy/perseus-core@19.2.0
    -   @khanacademy/keypad-context@3.2.7
    -   @khanacademy/kmath@2.2.7
    -   @khanacademy/math-input@26.2.7
    -   @khanacademy/perseus-linter@4.3.7
    -   @khanacademy/perseus-score@7.7.7

## 69.1.0

### Minor Changes

-   [#2863](https://github.com/Khan/perseus/pull/2863) [`8775764175`](https://github.com/Khan/perseus/commit/877576417507a011d3e6a975f0101b3afafc78a6) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Add `longDescription` to Image widget ("Explore image" button + modal)

### Patch Changes

-   [#2893](https://github.com/Khan/perseus/pull/2893) [`bd30f2828c`](https://github.com/Khan/perseus/commit/bd30f2828c8ae0ef4d401fc516ec49fe2b8270c5) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove onChange from UniversalWidgetProps

*   [#2889](https://github.com/Khan/perseus/pull/2889) [`1e3888f76c`](https://github.com/Khan/perseus/commit/1e3888f76c731e9dae46b8b15c322493eb96d9ad) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Removes remnants of crossed out prop in new radio

*   Updated dependencies [[`8775764175`](https://github.com/Khan/perseus/commit/877576417507a011d3e6a975f0101b3afafc78a6), [`46b71965bb`](https://github.com/Khan/perseus/commit/46b71965bb0c098b874b12ac6ccdb859f5979624), [`abd72b25fa`](https://github.com/Khan/perseus/commit/abd72b25fae24a2233c9da8de1541fbe86280419)]:
    -   @khanacademy/perseus-core@19.1.0
    -   @khanacademy/kas@2.1.1
    -   @khanacademy/keypad-context@3.2.6
    -   @khanacademy/kmath@2.2.6
    -   @khanacademy/math-input@26.2.6
    -   @khanacademy/perseus-linter@4.3.6
    -   @khanacademy/perseus-score@7.7.6

## 69.0.1

### Patch Changes

-   [#2875](https://github.com/Khan/perseus/pull/2875) [`510d8353a8`](https://github.com/Khan/perseus/commit/510d8353a8a9ac516db726eda984a51b9f50db9a) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Revert fix for iOS mobile hover issue when use is dragging the screen left or right

*   [#2879](https://github.com/Khan/perseus/pull/2879) [`ec311052a5`](https://github.com/Khan/perseus/commit/ec311052a5d5a1070c4b97ab3997e2a6742da898) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive graph] Fix polygon angles' shape and size

-   [#2888](https://github.com/Khan/perseus/pull/2888) [`681b844932`](https://github.com/Khan/perseus/commit/681b844932f65776970c7ebdcad187309072c05e) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: editing number of division threw an error due to onChange

*   [#2880](https://github.com/Khan/perseus/pull/2880) [`b9d7626ebf`](https://github.com/Khan/perseus/commit/b9d7626ebf9b919cfe849e71c0a133a80ffdc779) Thanks [@nishasy](https://github.com/nishasy)! - Add a dependency to @khanacademy/wonder-blocks-modal

-   [#2882](https://github.com/Khan/perseus/pull/2882) [`09fe1009ec`](https://github.com/Khan/perseus/commit/09fe1009ec8dfb9c9df59ef47e68d2e008d78675) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix ScrollableView when in RTL the scroll buttons are not working properly

-   Updated dependencies [[`e1ab9b541d`](https://github.com/Khan/perseus/commit/e1ab9b541d2558e1c7e95650a06d50035aadc1b7), [`a31ee79a46`](https://github.com/Khan/perseus/commit/a31ee79a46a82ee487d88c145b65f7de60af1059)]:
    -   @khanacademy/perseus-core@19.0.3
    -   @khanacademy/keypad-context@3.2.5
    -   @khanacademy/kmath@2.2.5
    -   @khanacademy/math-input@26.2.5
    -   @khanacademy/perseus-linter@4.3.5
    -   @khanacademy/perseus-score@7.7.5

## 69.0.0

### Major Changes

-   [#2864](https://github.com/Khan/perseus/pull/2864) [`416d53ddc4`](https://github.com/Khan/perseus/commit/416d53ddc4bdcf771188b73347d271b66404a8f7) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove RenderProps, transform, and staticTransform

## 68.0.2

### Patch Changes

-   [#2869](https://github.com/Khan/perseus/pull/2869) [`2cede5b4f8`](https://github.com/Khan/perseus/commit/2cede5b4f883f1be0a160e46476fbdea826b6166) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Fix extra spacing that got released with image redesign

*   [#2859](https://github.com/Khan/perseus/pull/2859) [`73311983b6`](https://github.com/Khan/perseus/commit/73311983b6b6d343c73c5778992e53a49f4d6e43) Thanks [@ivyolamit](https://github.com/ivyolamit)! - [Radio] Fix iOS mobile hover issue when use is dragging the screen left or right

*   Updated dependencies [[`876be8cde6`](https://github.com/Khan/perseus/commit/876be8cde6aa2936612b2e9a60bf20626440b16c)]:
    -   @khanacademy/perseus-core@19.0.2
    -   @khanacademy/keypad-context@3.2.4
    -   @khanacademy/kmath@2.2.4
    -   @khanacademy/math-input@26.2.4
    -   @khanacademy/perseus-linter@4.3.4
    -   @khanacademy/perseus-score@7.7.4

## 68.0.1

### Patch Changes

-   [#2865](https://github.com/Khan/perseus/pull/2865) [`57fcddf928`](https://github.com/Khan/perseus/commit/57fcddf928d5d3fe9d00c3833eb58d3eb6b2c556) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix for getPromptJSON in new Radio

*   [#2848](https://github.com/Khan/perseus/pull/2848) [`1de909808d`](https://github.com/Khan/perseus/commit/1de909808dfcd08717c6246a6225081fae50e3a1) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (UX) | Update Image widget to match new designs

-   [#2833](https://github.com/Khan/perseus/pull/2833) [`f096f77bd6`](https://github.com/Khan/perseus/commit/f096f77bd63be867df16e3065025b5f35ebb6a6b) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Fixes orderer css so that it no longer wraps and allows learners to place cards at the end of the row

-   Updated dependencies [[`655f8994b8`](https://github.com/Khan/perseus/commit/655f8994b869a9eb34c4f9436cfc32bd59916d37)]:
    -   @khanacademy/perseus-core@19.0.1
    -   @khanacademy/keypad-context@3.2.3
    -   @khanacademy/kmath@2.2.3
    -   @khanacademy/math-input@26.2.3
    -   @khanacademy/perseus-linter@4.3.3
    -   @khanacademy/perseus-score@7.7.3

## 68.0.0

### Major Changes

-   [#2841](https://github.com/Khan/perseus/pull/2841) [`b4aef654c1`](https://github.com/Khan/perseus/commit/b4aef654c1844f2d322a37229a209edeff545035) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove serializeState prop from Renderer and restoreSerializedState API (both already deprecated)

*   [#2857](https://github.com/Khan/perseus/pull/2857) [`59cbb43106`](https://github.com/Khan/perseus/commit/59cbb431069caf66f63672f223da34cf063e7932) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove Radio transform/staticTransform. Replace randomness with deterministic shuffling for Radio.

### Minor Changes

-   [#2832](https://github.com/Khan/perseus/pull/2832) [`ccb28990d2`](https://github.com/Khan/perseus/commit/ccb28990d267339cacbe2055c0ac60b01d1f8678) Thanks [@Myranae](https://github.com/Myranae)! - Export a function that provides a list of widget IDs extracted from renderer

### Patch Changes

-   Updated dependencies [[`b4aef654c1`](https://github.com/Khan/perseus/commit/b4aef654c1844f2d322a37229a209edeff545035), [`59cbb43106`](https://github.com/Khan/perseus/commit/59cbb431069caf66f63672f223da34cf063e7932)]:
    -   @khanacademy/perseus-core@19.0.0
    -   @khanacademy/keypad-context@3.2.2
    -   @khanacademy/kmath@2.2.2
    -   @khanacademy/math-input@26.2.2
    -   @khanacademy/perseus-linter@4.3.2
    -   @khanacademy/perseus-score@7.7.2

## 67.2.0

### Minor Changes

-   [#2854](https://github.com/Khan/perseus/pull/2854) [`c601e1c410`](https://github.com/Khan/perseus/commit/c601e1c4109cb6d719c75795c4cbb9601bd11a2b) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Adds choice ids to radio ai options

## 67.1.2

### Patch Changes

-   [#2845](https://github.com/Khan/perseus/pull/2845) [`9a3f88df9a`](https://github.com/Khan/perseus/commit/9a3f88df9affeaca3c26d50208867c913ccae725) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Fix regression stories by adding width and height to images

## 67.1.1

### Patch Changes

-   [#2849](https://github.com/Khan/perseus/pull/2849) [`47ec59ae27`](https://github.com/Khan/perseus/commit/47ec59ae2783d770fecaa6d5b403b365dc37094e) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Updating packages to sync with wonderblocks

*   [#2836](https://github.com/Khan/perseus/pull/2836) [`671c5e4a56`](https://github.com/Khan/perseus/commit/671c5e4a5615580348fff6776fe1e9d2e3a475a6) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add documentation warning for using Graphie component

-   [#2798](https://github.com/Khan/perseus/pull/2798) [`245de4eba5`](https://github.com/Khan/perseus/commit/245de4eba5b1d8e055cf0d8793c3ad18d55aea8f) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove NumberLine transforms

-   Updated dependencies [[`47ec59ae27`](https://github.com/Khan/perseus/commit/47ec59ae2783d770fecaa6d5b403b365dc37094e), [`245de4eba5`](https://github.com/Khan/perseus/commit/245de4eba5b1d8e055cf0d8793c3ad18d55aea8f)]:
    -   @khanacademy/math-input@26.2.1
    -   @khanacademy/perseus-core@18.9.1
    -   @khanacademy/keypad-context@3.2.1
    -   @khanacademy/kmath@2.2.1
    -   @khanacademy/perseus-linter@4.3.1
    -   @khanacademy/perseus-score@7.7.1

## 67.1.0

### Minor Changes

-   [#2799](https://github.com/Khan/perseus/pull/2799) [`8b18b38b31`](https://github.com/Khan/perseus/commit/8b18b38b31866582cb101d29ea3dbfd2dbe756bf) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Changes the output of radio score from boolean array to string array that represent the user's selected choice ids

*   [#2834](https://github.com/Khan/perseus/pull/2834) [`81951db1ba`](https://github.com/Khan/perseus/commit/81951db1ba9c474c108c5ff253b7d0168fd3f23a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Converted the Radio Widget (New) to be a fully functional component.

### Patch Changes

-   [#2826](https://github.com/Khan/perseus/pull/2826) [`9db2c5a4a1`](https://github.com/Khan/perseus/commit/9db2c5a4a1d2b83d18c9605cf87b7ebabb832ad0) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Fix how Graphie text is placed when inside a choice

*   [#2838](https://github.com/Khan/perseus/pull/2838) [`32553c5330`](https://github.com/Khan/perseus/commit/32553c5330fd353b08680415fdbd9842d5cca13a) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Correctness indicator was missing in static widget

-   [#2822](https://github.com/Khan/perseus/pull/2822) [`4b5a15745e`](https://github.com/Khan/perseus/commit/4b5a15745e22a0a45a8d86d2a87b4eb138a2c47c) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Fix missing styling when showing solution in graded group

*   [#2821](https://github.com/Khan/perseus/pull/2821) [`3fb39e4a2f`](https://github.com/Khan/perseus/commit/3fb39e4a2fda3890c99d3551f403cfe31884547c) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix mobile new radio widget scroll styling removing extra spaces.

-   [#2824](https://github.com/Khan/perseus/pull/2824) [`27304a4c22`](https://github.com/Khan/perseus/commit/27304a4c229967853d05b09bf8ff0849544fa8e3) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Modernize the Image widget code

*   [#2825](https://github.com/Khan/perseus/pull/2825) [`ae8f7b2d0d`](https://github.com/Khan/perseus/commit/ae8f7b2d0d98d0bc11654fc086ace74c96384eff) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Modernize the Image widget edtior code

-   [#2831](https://github.com/Khan/perseus/pull/2831) [`e8eb1b3843`](https://github.com/Khan/perseus/commit/e8eb1b384327afe6ed0f221e025175c54b53bdd5) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix to allow users to still scroll the scrollable content when the fieldset is disabled and staticOverlayStyles is applied after the user checked the answer

*   [#2837](https://github.com/Khan/perseus/pull/2837) [`1eba32de16`](https://github.com/Khan/perseus/commit/1eba32de16478ded4bbe751e32727e562e5f820e) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Bugfix - Choice text not changing color when selected

-   [#2835](https://github.com/Khan/perseus/pull/2835) [`6901229b75`](https://github.com/Khan/perseus/commit/6901229b758c411356b77b3b044a1d178038460c) Thanks [@beaesguerra](https://github.com/beaesguerra)! - Update WB semantic color surface and foreground/border inverse token usage

-   Updated dependencies [[`8b18b38b31`](https://github.com/Khan/perseus/commit/8b18b38b31866582cb101d29ea3dbfd2dbe756bf)]:
    -   @khanacademy/keypad-context@3.2.0
    -   @khanacademy/kmath@2.2.0
    -   @khanacademy/math-input@26.2.0
    -   @khanacademy/perseus-core@18.9.0
    -   @khanacademy/perseus-linter@4.3.0
    -   @khanacademy/perseus-score@7.7.0

## 67.0.0

### Major Changes

-   [#2805](https://github.com/Khan/perseus/pull/2805) [`527f20f156`](https://github.com/Khan/perseus/commit/527f20f1565aa8cd1a69db92ed4698043f96e9df) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove deprecated onWidgetStartProps API from APIOptions

### Minor Changes

-   [#2829](https://github.com/Khan/perseus/pull/2829) [`1970e9b660`](https://github.com/Khan/perseus/commit/1970e9b6606e4367718fafb86e98d86c2024c884) Thanks [@handeyeco](https://github.com/handeyeco)! - Export deriveUserInputFromSerializedState from perseus

### Patch Changes

-   [#2809](https://github.com/Khan/perseus/pull/2809) [`aab0bf4b8b`](https://github.com/Khan/perseus/commit/aab0bf4b8bcb10347f24854403ee27581212df5c) Thanks [@nishasy](https://github.com/nishasy)! - [Image](DX) Add an image generator + use it in testdata

*   [#2819](https://github.com/Khan/perseus/pull/2819) [`38f92737fb`](https://github.com/Khan/perseus/commit/38f92737fbc63447a07e1308a65d97cfbc14fad3) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Add regression stories for Image widget

-   [#2815](https://github.com/Khan/perseus/pull/2815) [`8f3b0dce93`](https://github.com/Khan/perseus/commit/8f3b0dce93efd620be5d7c580fa1a3920ae689eb) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Adjust the transition time of the indicator so that it doesn't appear out of sync with the "Check" button

*   [#2823](https://github.com/Khan/perseus/pull/2823) [`a95e65d7e0`](https://github.com/Khan/perseus/commit/a95e65d7e06a3aa7b970f4b1586843df3f0c7f55) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (DX) | Update the Storybook experience for Image Widget

-   [#2816](https://github.com/Khan/perseus/pull/2816) [`e0471ecdfa`](https://github.com/Khan/perseus/commit/e0471ecdfabaecc2e154362eb99382f4974efc8b) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Adjust horizontal scroll fade bar color to use background color of container

*   [#2812](https://github.com/Khan/perseus/pull/2812) [`1379e394f5`](https://github.com/Khan/perseus/commit/1379e394f5ea47dd12d7950854cf5f073359a256) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - New Storybook Docs for Radio Widget (New)

*   Updated dependencies [[`aab0bf4b8b`](https://github.com/Khan/perseus/commit/aab0bf4b8bcb10347f24854403ee27581212df5c), [`9a5605b82c`](https://github.com/Khan/perseus/commit/9a5605b82ca6038f326bf70c6d0959bb2227b754)]:
    -   @khanacademy/perseus-core@18.8.0
    -   @khanacademy/keypad-context@3.1.5
    -   @khanacademy/kmath@2.1.5
    -   @khanacademy/math-input@26.1.6
    -   @khanacademy/perseus-linter@4.2.5
    -   @khanacademy/perseus-score@7.6.2

## 66.5.0

### Minor Changes

-   [#2786](https://github.com/Khan/perseus/pull/2786) [`52b2b3ae54`](https://github.com/Khan/perseus/commit/52b2b3ae54953ff6969e8962858d46d025661be8) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Add `showAxisArrows` field to Interactive Graph editor

### Patch Changes

-   [#2803](https://github.com/Khan/perseus/pull/2803) [`99aafcf6db`](https://github.com/Khan/perseus/commit/99aafcf6db38d78bc56abe7ffae16d851ab41c54) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Enhance content for screen reader access

*   [#2810](https://github.com/Khan/perseus/pull/2810) [`afd017396a`](https://github.com/Khan/perseus/commit/afd017396a96ce39e88b23533d7feb04a8d0bc78) Thanks [@nishasy](https://github.com/nishasy)! - [Image](UX) Remove the custom mobile styling for title and caption

-   [#2797](https://github.com/Khan/perseus/pull/2797) [`3f7a9e5185`](https://github.com/Khan/perseus/commit/3f7a9e5185a5a8fc93a32215379d7a434ecf0523) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove transform from NumericInput

*   [#2801](https://github.com/Khan/perseus/pull/2801) [`58e2534199`](https://github.com/Khan/perseus/commit/58e2534199d0c6243362f3ea557cfa362ab9906a) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Adds the allow="autoplay" property to the video widget iframe

-   [#2811](https://github.com/Khan/perseus/pull/2811) [`201519eb80`](https://github.com/Khan/perseus/commit/201519eb808b4c1b812f776d9cbbcd6402de0d88) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Add comments explaining accessibility coding, add attributes to aid in accessibility

*   [#2807](https://github.com/Khan/perseus/pull/2807) [`62029ee700`](https://github.com/Khan/perseus/commit/62029ee700db45a646a0addf0e90ff4df73aef3a) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Updates radio's index.ts file to include default values for content and choice ids

*   Updated dependencies [[`52b2b3ae54`](https://github.com/Khan/perseus/commit/52b2b3ae54953ff6969e8962858d46d025661be8), [`62029ee700`](https://github.com/Khan/perseus/commit/62029ee700db45a646a0addf0e90ff4df73aef3a)]:
    -   @khanacademy/perseus-core@18.7.0
    -   @khanacademy/keypad-context@3.1.4
    -   @khanacademy/kmath@2.1.4
    -   @khanacademy/math-input@26.1.5
    -   @khanacademy/perseus-linter@4.2.4
    -   @khanacademy/perseus-score@7.6.1

## 66.4.0

### Minor Changes

-   [#2777](https://github.com/Khan/perseus/pull/2777) [`78f7c512a4`](https://github.com/Khan/perseus/commit/78f7c512a4cd35e2416952fccb480e1821fcef8a) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Add `showAxisArrows` field to Interactive Graph widget

*   [#2775](https://github.com/Khan/perseus/pull/2775) [`a9ff068196`](https://github.com/Khan/perseus/commit/a9ff0681963836fbc70c606eb880e3464e60c03e) Thanks [@Myranae](https://github.com/Myranae)! - Fix parsing error by updating matrix user input to an array of string arrays instead of number

### Patch Changes

-   [#2789](https://github.com/Khan/perseus/pull/2789) [`17eb0d1b07`](https://github.com/Khan/perseus/commit/17eb0d1b075d9edf368d4a7da085f1176362d4fc) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove simple transforms (default to identity) for specific widgets

*   [#2792](https://github.com/Khan/perseus/pull/2792) [`3b9c412e2f`](https://github.com/Khan/perseus/commit/3b9c412e2f29be13a4276b9737b7a42f4371e570) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove transform from Expression

-   [#2794](https://github.com/Khan/perseus/pull/2794) [`28d3082eda`](https://github.com/Khan/perseus/commit/28d3082eda0eefc3791fd9e87e3a23adc5c9d140) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove transform from Matrix

*   [#2787](https://github.com/Khan/perseus/pull/2787) [`daf70ab1e1`](https://github.com/Khan/perseus/commit/daf70ab1e14715ebe96319d3ba2872aa6d7b1318) Thanks [@aag](https://github.com/aag)! - Remove forced bolding from Free Response Widget question text

-   [#2791](https://github.com/Khan/perseus/pull/2791) [`665613fa2c`](https://github.com/Khan/perseus/commit/665613fa2c58dbf880ccfc2f846fe83620db31d9) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove transform from Dropdown

*   [#2793](https://github.com/Khan/perseus/pull/2793) [`0830c46d33`](https://github.com/Khan/perseus/commit/0830c46d33f5db4b07cff456c4e57b4b2d1eb60d) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove transform from InputNumber

-   [#2795](https://github.com/Khan/perseus/pull/2795) [`8da2dfaf2d`](https://github.com/Khan/perseus/commit/8da2dfaf2dbba78d275f9f425e79fe90358355d0) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove Plotter and InteractiveGraph identity transforms

*   [#2796](https://github.com/Khan/perseus/pull/2796) [`3767a24628`](https://github.com/Khan/perseus/commit/3767a24628f278042c43a5bad8c085d87c8fc494) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove Grapher transforms

*   Updated dependencies [[`78f7c512a4`](https://github.com/Khan/perseus/commit/78f7c512a4cd35e2416952fccb480e1821fcef8a), [`a9ff068196`](https://github.com/Khan/perseus/commit/a9ff0681963836fbc70c606eb880e3464e60c03e)]:
    -   @khanacademy/perseus-core@18.6.0
    -   @khanacademy/perseus-score@7.6.0
    -   @khanacademy/keypad-context@3.1.3
    -   @khanacademy/kmath@2.1.3
    -   @khanacademy/math-input@26.1.4
    -   @khanacademy/perseus-linter@4.2.3

## 66.3.0

### Minor Changes

-   [#2763](https://github.com/Khan/perseus/pull/2763) [`3c16fc2a18`](https://github.com/Khan/perseus/commit/3c16fc2a1853edb193fa456cc43eafef528705dc) Thanks [@handeyeco](https://github.com/handeyeco)! - Export UserInputManager from Perseus and use it in PerseusEditor for Storybook preview.

*   [#2762](https://github.com/Khan/perseus/pull/2762) [`1bc1464852`](https://github.com/Khan/perseus/commit/1bc14648527864d17640e0818ef6ec38a13f90ab) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - adds choice id as a required field to Radio Widget

-   [#2745](https://github.com/Khan/perseus/pull/2745) [`97a586aa3a`](https://github.com/Khan/perseus/commit/97a586aa3ad131da4fcba4fbd9036f0e9bf663b0) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Refactor multiple choice component (logic and UI updates)

*   [#2780](https://github.com/Khan/perseus/pull/2780) [`78419c1f8a`](https://github.com/Khan/perseus/commit/78419c1f8a4e62c3423ca4c348213cf1e84d1c00) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Consumes choice Ids in radio widget

### Patch Changes

-   [#2767](https://github.com/Khan/perseus/pull/2767) [`178c7181e8`](https://github.com/Khan/perseus/commit/178c7181e807497b5767614853c52b716d715355) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add Perseus logo in Storybook

*   [#2753](https://github.com/Khan/perseus/pull/2753) [`3a53e7357d`](https://github.com/Khan/perseus/commit/3a53e7357d090b3c70cef2a5cb4f9312af3ca45b) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Removes the width override for the cs-program widget

-   [#2760](https://github.com/Khan/perseus/pull/2760) [`294ac6cf5d`](https://github.com/Khan/perseus/commit/294ac6cf5d30331f3b54b34476d645101d0254d9) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug in Orderer that allowed learners to add cards with null content.

*   [#2770](https://github.com/Khan/perseus/pull/2770) [`c1f5dabafe`](https://github.com/Khan/perseus/commit/c1f5dabafecaac3bb26c349728d9a022fd3836ea) Thanks [@handeyeco](https://github.com/handeyeco)! - Fix some test data with malformed PerseusItems

-   [#2779](https://github.com/Khan/perseus/pull/2779) [`a27cf15161`](https://github.com/Khan/perseus/commit/a27cf15161ced0a0ad37c01fd724e0e793d18aaf) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Remove ScrollableView left and right fade

*   [#2761](https://github.com/Khan/perseus/pull/2761) [`48b26d97d2`](https://github.com/Khan/perseus/commit/48b26d97d2ca023fa5bea29049dbe7a8eefa96d5) Thanks [@handeyeco](https://github.com/handeyeco)! - Sync dependencies

-   [#2758](https://github.com/Khan/perseus/pull/2758) [`962f89a95f`](https://github.com/Khan/perseus/commit/962f89a95f238b48586da2b566c7b0ad6f40e3de) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: Categorizer user input parser needs to handle undefined and null, not just numbers

*   [#2772](https://github.com/Khan/perseus/pull/2772) [`4ab552d631`](https://github.com/Khan/perseus/commit/4ab552d631147015e78e05b88baae3540815f246) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix storybook theme, change use of WB colors

*   Updated dependencies [[`dde65d357c`](https://github.com/Khan/perseus/commit/dde65d357c5553d3e384079f9b9459302aab8216), [`e269c7a060`](https://github.com/Khan/perseus/commit/e269c7a060648a07b1ed58247d66b23b30f16c6e), [`1bc1464852`](https://github.com/Khan/perseus/commit/1bc14648527864d17640e0818ef6ec38a13f90ab), [`962f89a95f`](https://github.com/Khan/perseus/commit/962f89a95f238b48586da2b566c7b0ad6f40e3de)]:
    -   @khanacademy/perseus-core@18.5.0
    -   @khanacademy/perseus-score@7.5.0
    -   @khanacademy/keypad-context@3.1.2
    -   @khanacademy/kmath@2.1.2
    -   @khanacademy/math-input@26.1.3
    -   @khanacademy/perseus-linter@4.2.2

## 66.2.2

### Patch Changes

-   [#2751](https://github.com/Khan/perseus/pull/2751) [`c8f892ebe`](https://github.com/Khan/perseus/commit/c8f892ebee9b5d27ee4b593b7fd615e510fe04d6) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Name all React components (including "temporary" ones used in `React.forwardRef()` situations)

*   [#2750](https://github.com/Khan/perseus/pull/2750) [`3879432b8`](https://github.com/Khan/perseus/commit/3879432b83f5a1416178f248b5b9e2e27009594c) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Fix to allow articles to show answer bar when user selects an answer

-   [#2755](https://github.com/Khan/perseus/pull/2755) [`165475698`](https://github.com/Khan/perseus/commit/165475698a280bc826504e4673a402879a002194) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: null check for Radio's getPromptJSON

*   [#2748](https://github.com/Khan/perseus/pull/2748) [`ff9ba87fd`](https://github.com/Khan/perseus/commit/ff9ba87fd241f1de83385e1d8f2a55637eaaefb0) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add essential information for AI assistants in CLAUDE.md and cursor rules

-   [#2747](https://github.com/Khan/perseus/pull/2747) [`2c8873a49`](https://github.com/Khan/perseus/commit/2c8873a4904f99a0b948d8381178c157e1254802) Thanks [@mahtabsabet](https://github.com/mahtabsabet)! - Force Keypad, Tabbar, and NumericInput to always be LTR, even when direction is RTL

*   [#2756](https://github.com/Khan/perseus/pull/2756) [`7e0b8002b`](https://github.com/Khan/perseus/commit/7e0b8002b59447252685dcd6438b77b4c3516eff) Thanks [@handeyeco](https://github.com/handeyeco)! - Change some text in README to trigger Version Packages

-   [#2432](https://github.com/Khan/perseus/pull/2432) [`07354e6e9`](https://github.com/Khan/perseus/commit/07354e6e9ba93b352efee2a2263bb5938821ebba) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Give a name to the InputWithExamples functional component so that it is named in React stack traces

-   Updated dependencies [[`2c8873a49`](https://github.com/Khan/perseus/commit/2c8873a4904f99a0b948d8381178c157e1254802)]:
    -   @khanacademy/math-input@26.1.2

## 66.2.1

### Patch Changes

-   [#2741](https://github.com/Khan/perseus/pull/2741) [`856d59821`](https://github.com/Khan/perseus/commit/856d598214eccd505da0b62f423b295c18753662) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Additional Perseus documentation improvement

*   [#2742](https://github.com/Khan/perseus/pull/2742) [`fbbd1c915`](https://github.com/Khan/perseus/commit/fbbd1c9157a65c5b5438e8bfa64276d682fc8ad0) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] | (DX) | Add null check in radio.ff.tsx

*   Updated dependencies [[`38cda3ba3`](https://github.com/Khan/perseus/commit/38cda3ba366985579335ac28001c4c5cff8071ce)]:
    -   @khanacademy/perseus-score@7.4.0

## 66.2.0

### Minor Changes

-   [#2719](https://github.com/Khan/perseus/pull/2719) [`17f57db9c`](https://github.com/Khan/perseus/commit/17f57db9c9cbf3fdaf735c87853d2156de253bd2) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Export public widget options so they can be used in Perseus

*   [#2718](https://github.com/Khan/perseus/pull/2718) [`bfe4e50e9`](https://github.com/Khan/perseus/commit/bfe4e50e968e1b34dec685ec81c05d252cd07e49) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Creates new randomization logic for radio

### Patch Changes

-   Updated dependencies [[`17f57db9c`](https://github.com/Khan/perseus/commit/17f57db9c9cbf3fdaf735c87853d2156de253bd2), [`bfe4e50e9`](https://github.com/Khan/perseus/commit/bfe4e50e968e1b34dec685ec81c05d252cd07e49), [`17f57db9c`](https://github.com/Khan/perseus/commit/17f57db9c9cbf3fdaf735c87853d2156de253bd2)]:
    -   @khanacademy/perseus-score@7.3.0
    -   @khanacademy/perseus-core@18.4.0
    -   @khanacademy/keypad-context@3.1.1
    -   @khanacademy/kmath@2.1.1
    -   @khanacademy/math-input@26.1.1
    -   @khanacademy/perseus-linter@4.2.1

## 66.1.0

### Minor Changes

-   [#2737](https://github.com/Khan/perseus/pull/2737) [`77e095f86`](https://github.com/Khan/perseus/commit/77e095f8660618b9476a50094872821c7a9184e8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updating all packages to newest version of wonderblocks

### Patch Changes

-   Updated dependencies [[`77e095f86`](https://github.com/Khan/perseus/commit/77e095f8660618b9476a50094872821c7a9184e8)]:
    -   @khanacademy/kas@2.1.0
    -   @khanacademy/keypad-context@3.1.0
    -   @khanacademy/kmath@2.1.0
    -   @khanacademy/math-input@26.1.0
    -   @khanacademy/perseus-core@18.3.0
    -   @khanacademy/perseus-linter@4.2.0
    -   @khanacademy/perseus-score@7.2.0
    -   @khanacademy/perseus-utils@2.1.0
    -   @khanacademy/pure-markdown@2.2.0
    -   @khanacademy/simple-markdown@2.1.0

## 66.0.2

### Patch Changes

-   [#2730](https://github.com/Khan/perseus/pull/2730) [`8720ca1e2`](https://github.com/Khan/perseus/commit/8720ca1e2a780ecdf658971ec993a8adb7066c55) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Show min tick when axis doesn't go through it

*   [#2733](https://github.com/Khan/perseus/pull/2733) [`a7c14bf18`](https://github.com/Khan/perseus/commit/a7c14bf183f3e47ec887c695c7fc9ee83d21da46) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bugfix for regression that causes keypad to no longer work in graded groups.

-   [#2699](https://github.com/Khan/perseus/pull/2699) [`cfc072417`](https://github.com/Khan/perseus/commit/cfc072417d1b66c1c87b0a0200c37c376434920f) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Improve Perseus documentation

## 66.0.1

### Patch Changes

-   [#2728](https://github.com/Khan/perseus/pull/2728) [`825fccfbd`](https://github.com/Khan/perseus/commit/825fccfbd2a301d4d810b7d000d1c61895359959) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bugfix to ensure Interactive Graph tooltips display points with the same granularity as the snapStep

*   [#2731](https://github.com/Khan/perseus/pull/2731) [`16f0eefe0`](https://github.com/Khan/perseus/commit/16f0eefe0d07429528491a671984b47ef7f32715) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: undefined widget property in hint

*   Updated dependencies [[`0cae7aed9`](https://github.com/Khan/perseus/commit/0cae7aed9ea7dfc3e101f99ae7670aa4b244e436), [`8b8bf69d0`](https://github.com/Khan/perseus/commit/8b8bf69d094838fd88a541f5a590347f38151d86)]:
    -   @khanacademy/perseus-core@18.2.2
    -   @khanacademy/perseus-score@7.1.16
    -   @khanacademy/keypad-context@3.0.29
    -   @khanacademy/kmath@2.0.29
    -   @khanacademy/math-input@26.0.18
    -   @khanacademy/perseus-linter@4.1.2

## 66.0.0

### Major Changes

-   [#2678](https://github.com/Khan/perseus/pull/2678) [`def76890e`](https://github.com/Khan/perseus/commit/def76890e07460cdc00ac089fa3e5d267b2437d2) Thanks [@handeyeco](https://github.com/handeyeco)! - Add UserInputManager as a wrapper around Renderer for user input

### Patch Changes

-   [#2710](https://github.com/Khan/perseus/pull/2710) [`a5e736009`](https://github.com/Khan/perseus/commit/a5e73600938894eca58cb7a236c391ba82f2ed7f) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Stop alongEdge labels from overflowing out of graph container

*   [#2716](https://github.com/Khan/perseus/pull/2716) [`4e12526af`](https://github.com/Khan/perseus/commit/4e12526af77890835f11235385e96e582a985e05) Thanks [@handeyeco](https://github.com/handeyeco)! - Fix the way we import OrdererPublicWidgetOptions

-   [#2714](https://github.com/Khan/perseus/pull/2714) [`9d6c85c58`](https://github.com/Khan/perseus/commit/9d6c85c58d33f8b5dff06a7b177e0e4e05153894) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][point] Allow points on Point graphs to sit on edge of graph

*   [#2715](https://github.com/Khan/perseus/pull/2715) [`08df03da9`](https://github.com/Khan/perseus/commit/08df03da9b0a870635b24aeafb6082d0df4dcd45) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Removing deprecated analytics event: `perseus:interactive-graph-widget:rendered`

*   Updated dependencies [[`4e12526af`](https://github.com/Khan/perseus/commit/4e12526af77890835f11235385e96e582a985e05), [`def76890e`](https://github.com/Khan/perseus/commit/def76890e07460cdc00ac089fa3e5d267b2437d2), [`08df03da9`](https://github.com/Khan/perseus/commit/08df03da9b0a870635b24aeafb6082d0df4dcd45)]:
    -   @khanacademy/perseus-core@18.2.1
    -   @khanacademy/math-input@26.0.17
    -   @khanacademy/perseus-score@7.1.15
    -   @khanacademy/keypad-context@3.0.28
    -   @khanacademy/kmath@2.0.28
    -   @khanacademy/perseus-linter@4.1.1

## 65.8.0

### Minor Changes

-   [#2697](https://github.com/Khan/perseus/pull/2697) [`e539e6d30`](https://github.com/Khan/perseus/commit/e539e6d305d4ef7c7439cf9fbf27603e1f0ff1b1) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Radio] Refactor multiple choice option (logic and UI updates)

*   [#2701](https://github.com/Khan/perseus/pull/2701) [`2be43a8fb`](https://github.com/Khan/perseus/commit/2be43a8fb92cd360af4ddd3b180b339dfe226323) Thanks [@jeanettehead](https://github.com/jeanettehead)! - remove the tooltip invalid error from the expression widget

### Patch Changes

-   [#2713](https://github.com/Khan/perseus/pull/2713) [`d0ae6d162`](https://github.com/Khan/perseus/commit/d0ae6d16226ce6d39e3e47a1bf4fa91a8b3020d1) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: Radio in editor crashing when removing an option

*   [#2694](https://github.com/Khan/perseus/pull/2694) [`0431a161f`](https://github.com/Khan/perseus/commit/0431a161f2652fffd785e71cd8dac395119c5ff0) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Internal re-organization related to `PerseusMarkdown.traverseContent`. No external API/functional changes.

-   [#2709](https://github.com/Khan/perseus/pull/2709) [`ee7e8463d`](https://github.com/Khan/perseus/commit/ee7e8463db10ad141a4282b7f7ea98a8246f6550) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: support Grapher in static mode

-   Updated dependencies [[`d0d03f8f2`](https://github.com/Khan/perseus/commit/d0d03f8f2ff73384c6f71215e2f6baf20c4fc522), [`0431a161f`](https://github.com/Khan/perseus/commit/0431a161f2652fffd785e71cd8dac395119c5ff0), [`0431a161f`](https://github.com/Khan/perseus/commit/0431a161f2652fffd785e71cd8dac395119c5ff0), [`6801516e8`](https://github.com/Khan/perseus/commit/6801516e8e6a77b7c65cd759950325d9cdab4438)]:
    -   @khanacademy/perseus-linter@4.1.0
    -   @khanacademy/pure-markdown@2.1.0
    -   @khanacademy/perseus-core@18.2.0
    -   @khanacademy/keypad-context@3.0.27
    -   @khanacademy/kmath@2.0.27
    -   @khanacademy/math-input@26.0.16
    -   @khanacademy/perseus-score@7.1.14

## 65.7.0

### Minor Changes

-   [#2629](https://github.com/Khan/perseus/pull/2629) [`1d7c057cd`](https://github.com/Khan/perseus/commit/1d7c057cda4f8a56830f49dcd3cbd9ae3ab6094b) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Restructuring of New Radio Widget files behind the feature flag.

### Patch Changes

-   [#2691](https://github.com/Khan/perseus/pull/2691) [`f3b0fc304`](https://github.com/Khan/perseus/commit/f3b0fc30410b076adf4f81c02986347e21fc8b37) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove method on PythonProgram that was just used to address weak typing in TS

*   [#2681](https://github.com/Khan/perseus/pull/2681) [`46bc47e2d`](https://github.com/Khan/perseus/commit/46bc47e2d842c0802393248355dfc1796e10545e) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][polygon] Fix concave polygon vertex labels jumping between interior and exterior angles

*   Updated dependencies [[`efd57ac72`](https://github.com/Khan/perseus/commit/efd57ac723cb6a6a700422098366d052d6fd887a), [`fbc14c3f1`](https://github.com/Khan/perseus/commit/fbc14c3f1b8fa24dd294d3220780f31a2b094660)]:
    -   @khanacademy/perseus-core@18.1.0
    -   @khanacademy/keypad-context@3.0.26
    -   @khanacademy/kmath@2.0.26
    -   @khanacademy/math-input@26.0.15
    -   @khanacademy/perseus-linter@4.0.13
    -   @khanacademy/perseus-score@7.1.13

## 65.6.0

### Minor Changes

-   [#2670](https://github.com/Khan/perseus/pull/2670) [`a4d94900c`](https://github.com/Khan/perseus/commit/a4d94900c360aedfdf3899b866d94aaa8be852b8) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][locked figures] Add weight option to locked function and locked function settings

### Patch Changes

-   [#2650](https://github.com/Khan/perseus/pull/2650) [`e67eca0d3`](https://github.com/Khan/perseus/commit/e67eca0d36687bcc5ffa3cd2f67caf169321f184) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][locked figures] Add `weight` option to locked line and locked line settings

*   [#2668](https://github.com/Khan/perseus/pull/2668) [`891363ccb`](https://github.com/Khan/perseus/commit/891363ccbde8a645587f6ff3213b33c34ed40764) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][locked figures] Add `weight` option to locked vector and locked vector settings

-   [#2669](https://github.com/Khan/perseus/pull/2669) [`8952a578a`](https://github.com/Khan/perseus/commit/8952a578a4826c35238afb30e64f78584a4f267b) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][locked figures] Add weight option to locked ellipse and locked ellipse settings

-   Updated dependencies [[`a4d94900c`](https://github.com/Khan/perseus/commit/a4d94900c360aedfdf3899b866d94aaa8be852b8), [`e67eca0d3`](https://github.com/Khan/perseus/commit/e67eca0d36687bcc5ffa3cd2f67caf169321f184), [`891363ccb`](https://github.com/Khan/perseus/commit/891363ccbde8a645587f6ff3213b33c34ed40764), [`8952a578a`](https://github.com/Khan/perseus/commit/8952a578a4826c35238afb30e64f78584a4f267b)]:
    -   @khanacademy/perseus-core@18.0.0
    -   @khanacademy/keypad-context@3.0.25
    -   @khanacademy/kmath@2.0.25
    -   @khanacademy/math-input@26.0.14
    -   @khanacademy/perseus-linter@4.0.12
    -   @khanacademy/perseus-score@7.1.12

## 65.5.0

### Minor Changes

-   [#2676](https://github.com/Khan/perseus/pull/2676) [`3aa2b8e85`](https://github.com/Khan/perseus/commit/3aa2b8e850113be50d7da99b5ded55979b2de006) Thanks [@handeyeco](https://github.com/handeyeco)! - Radio: use userInput/handleUserInput

*   [#2635](https://github.com/Khan/perseus/pull/2635) [`a20333281`](https://github.com/Khan/perseus/commit/a2033328147c6787d33612bd0dc48c83a783b4a5) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Interactive Graph code cleaup and bug fix for edge-based label positioning.

### Patch Changes

-   [#2672](https://github.com/Khan/perseus/pull/2672) [`c44219a98`](https://github.com/Khan/perseus/commit/c44219a98fdbb8128c614419439c83b6cf33f79e) Thanks [@benchristel](https://github.com/benchristel)! - Update peer dependency versions

*   [#2666](https://github.com/Khan/perseus/pull/2666) [`d738f44d5`](https://github.com/Khan/perseus/commit/d738f44d5108831e53045652c04584bad07c19c0) Thanks [@benchristel](https://github.com/benchristel)! - Remove `"chi2Table"`, `"tTable"`, and `"zTable"` from the `ItemExtras` type exported from `@khanacademy/perseus-core`. These properties weren't used. This is a breaking change because consumers might see type errors if they set chi2Table, tTable, or zTable properties on the `answerArea` object of a `PerseusItem`. The fix is to avoid setting those properties.

*   Updated dependencies [[`3aa2b8e85`](https://github.com/Khan/perseus/commit/3aa2b8e850113be50d7da99b5ded55979b2de006), [`c44219a98`](https://github.com/Khan/perseus/commit/c44219a98fdbb8128c614419439c83b6cf33f79e), [`d738f44d5`](https://github.com/Khan/perseus/commit/d738f44d5108831e53045652c04584bad07c19c0), [`2a38ef534`](https://github.com/Khan/perseus/commit/2a38ef534a352b13a3bba1b92b353cf9e0d45be6), [`da170e42a`](https://github.com/Khan/perseus/commit/da170e42a512c5e071b7af2bb707b6c75778bfdc)]:
    -   @khanacademy/perseus-core@17.0.0
    -   @khanacademy/kmath@2.0.24
    -   @khanacademy/math-input@26.0.13
    -   @khanacademy/perseus-linter@4.0.11
    -   @khanacademy/pure-markdown@2.0.10
    -   @khanacademy/simple-markdown@2.0.10
    -   @khanacademy/perseus-score@7.1.11
    -   @khanacademy/keypad-context@3.0.24

## 65.4.0

### Minor Changes

-   [#2566](https://github.com/Khan/perseus/pull/2566) [`21f79b664`](https://github.com/Khan/perseus/commit/21f79b664a411c60c62043db25b6493619ba3dbd) Thanks [@handeyeco](https://github.com/handeyeco)! - Add support for `userInput` state in Renderer, new user input APIs for WidgetExport

### Patch Changes

-   [#2596](https://github.com/Khan/perseus/pull/2596) [`f15a4cc56`](https://github.com/Khan/perseus/commit/f15a4cc56465ada5d8eb5e5f042064421afaa356) Thanks [@handeyeco](https://github.com/handeyeco)! - Grapher: use userInput/handleUserInput

*   [#2571](https://github.com/Khan/perseus/pull/2571) [`de05305b2`](https://github.com/Khan/perseus/commit/de05305b286be71f8c8bcdbeecc511b01b42e765) Thanks [@handeyeco](https://github.com/handeyeco)! - NumericInput: use userInput/handleUserInput

-   [#2572](https://github.com/Khan/perseus/pull/2572) [`ff2cd2916`](https://github.com/Khan/perseus/commit/ff2cd2916ba069f3347458d0d680eb787a244183) Thanks [@handeyeco](https://github.com/handeyeco)! - Categorizer: use userInput/handleUserInput

*   [#2575](https://github.com/Khan/perseus/pull/2575) [`f84722b44`](https://github.com/Khan/perseus/commit/f84722b44e45b7e3894b62332525051f930adae9) Thanks [@handeyeco](https://github.com/handeyeco)! - Matcher: use userInput/handleUserInput

-   [#2661](https://github.com/Khan/perseus/pull/2661) [`4573c0476`](https://github.com/Khan/perseus/commit/4573c0476ad58e255a1a8ac4c3c140cc2af07884) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: restore support for static in IG and Plotter

*   [#2588](https://github.com/Khan/perseus/pull/2588) [`380720116`](https://github.com/Khan/perseus/commit/3807201167c9cac1491a272da816232522bbabe5) Thanks [@handeyeco](https://github.com/handeyeco)! - Plotter: use userInput/handleUserInput

-   [#2589](https://github.com/Khan/perseus/pull/2589) [`e7353c696`](https://github.com/Khan/perseus/commit/e7353c69673d3e22699fa497ef1e946e03cc74b3) Thanks [@handeyeco](https://github.com/handeyeco)! - InputNumber: use userInput/handleUserInput

*   [#2577](https://github.com/Khan/perseus/pull/2577) [`e2ed14e58`](https://github.com/Khan/perseus/commit/e2ed14e587b85afd72b9f25635060f5f3cf3abc5) Thanks [@handeyeco](https://github.com/handeyeco)! - LabelImage: use userInput/handleUserInput

-   [#2578](https://github.com/Khan/perseus/pull/2578) [`bcf4fd541`](https://github.com/Khan/perseus/commit/bcf4fd5411c7aa8950c775c2a0275575b8731abc) Thanks [@handeyeco](https://github.com/handeyeco)! - Sorter: use userInput/handleUserInput

*   [#2569](https://github.com/Khan/perseus/pull/2569) [`1eadde57b`](https://github.com/Khan/perseus/commit/1eadde57b6a4ecdf5bb79ed2ec606c9cdc66104f) Thanks [@handeyeco](https://github.com/handeyeco)! - Expression: use userInput/handleUserInput

-   [#2586](https://github.com/Khan/perseus/pull/2586) [`8b63ac0ed`](https://github.com/Khan/perseus/commit/8b63ac0ed9464982257b5d4d71925bbdd3f8ce3a) Thanks [@handeyeco](https://github.com/handeyeco)! - MockWidget: use userInput/handleUserInput

*   [#2584](https://github.com/Khan/perseus/pull/2584) [`e175b8bc7`](https://github.com/Khan/perseus/commit/e175b8bc7931ba283cd5aea989fca62d8c6a3a85) Thanks [@handeyeco](https://github.com/handeyeco)! - CSProgram: use userInput/handleUserInput

-   [#2651](https://github.com/Khan/perseus/pull/2651) [`516aea734`](https://github.com/Khan/perseus/commit/516aea734e751c11f844f8f4b191cde41e838eb4) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: Plotter dot graph crashing after user input refactor

*   [#2644](https://github.com/Khan/perseus/pull/2644) [`f51181adc`](https://github.com/Khan/perseus/commit/f51181adcd9bbe2160c6ccd7d00ed40b53ed9a95) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleanup some ChangeHandler and Changeable use

-   [#2573](https://github.com/Khan/perseus/pull/2573) [`3a3f5233b`](https://github.com/Khan/perseus/commit/3a3f5233bf00da47dce9944936eb94b1841a56ed) Thanks [@handeyeco](https://github.com/handeyeco)! - NumberLine: use userInput/handleUserInput

*   [#2585](https://github.com/Khan/perseus/pull/2585) [`4af4b1f23`](https://github.com/Khan/perseus/commit/4af4b1f23bf406fa609805f1209860ca8ed3058e) Thanks [@handeyeco](https://github.com/handeyeco)! - FreeResponse: use userInput/handleUserInput

-   [#2592](https://github.com/Khan/perseus/pull/2592) [`091c25ee6`](https://github.com/Khan/perseus/commit/091c25ee6ce4cd593e13917412d783b9e079d733) Thanks [@handeyeco](https://github.com/handeyeco)! - Orderer: use userInput/handleUserInput

*   [#2568](https://github.com/Khan/perseus/pull/2568) [`02af17299`](https://github.com/Khan/perseus/commit/02af172998b303584010fff8094b2bf5dd0ec7c9) Thanks [@handeyeco](https://github.com/handeyeco)! - Dropdown: use userInput/handleUserInput

-   [#2652](https://github.com/Khan/perseus/pull/2652) [`508f4e5b1`](https://github.com/Khan/perseus/commit/508f4e5b11cdf8aef4619a943f95a78132b4c6b5) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: static switch not working in editor

*   [#2582](https://github.com/Khan/perseus/pull/2582) [`41fb2b215`](https://github.com/Khan/perseus/commit/41fb2b215c5b9ffc1ac4e16a439db3e3b410e8ba) Thanks [@handeyeco](https://github.com/handeyeco)! - IFrame: use userInput/handleUserInput

-   [#2654](https://github.com/Khan/perseus/pull/2654) [`3fcbddb71`](https://github.com/Khan/perseus/commit/3fcbddb71c4a59a03ea53739c133fa559161b98b) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: IG regression related to user input and `getGradableGraph`

*   [#2581](https://github.com/Khan/perseus/pull/2581) [`52960e3b0`](https://github.com/Khan/perseus/commit/52960e3b0fd891abcd3e228d925693b380e58549) Thanks [@handeyeco](https://github.com/handeyeco)! - Matrix: use userInput/handleUserInput

-   [#2587](https://github.com/Khan/perseus/pull/2587) [`88a4f683d`](https://github.com/Khan/perseus/commit/88a4f683db4f74bcad5c06070ef85be3f3b30982) Thanks [@handeyeco](https://github.com/handeyeco)! - Table: use userInput/handleUserInput

*   [#2645](https://github.com/Khan/perseus/pull/2645) [`e3a636a73`](https://github.com/Khan/perseus/commit/e3a636a73f84bd7f762967875624c2276cc2317e) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: NumberLine inequality buttons didn't change inequality

-   [#2598](https://github.com/Khan/perseus/pull/2598) [`c58f12c72`](https://github.com/Khan/perseus/commit/c58f12c721544f8d3a21643997612996195eb77f) Thanks [@handeyeco](https://github.com/handeyeco)! - InteractiveGraph: use userInput/handleUserInput

-   Updated dependencies [[`f15a4cc56`](https://github.com/Khan/perseus/commit/f15a4cc56465ada5d8eb5e5f042064421afaa356), [`f84722b44`](https://github.com/Khan/perseus/commit/f84722b44e45b7e3894b62332525051f930adae9), [`e2ed14e58`](https://github.com/Khan/perseus/commit/e2ed14e587b85afd72b9f25635060f5f3cf3abc5), [`bcf4fd541`](https://github.com/Khan/perseus/commit/bcf4fd5411c7aa8950c775c2a0275575b8731abc), [`f51181adc`](https://github.com/Khan/perseus/commit/f51181adcd9bbe2160c6ccd7d00ed40b53ed9a95), [`21f79b664`](https://github.com/Khan/perseus/commit/21f79b664a411c60c62043db25b6493619ba3dbd), [`3a3f5233b`](https://github.com/Khan/perseus/commit/3a3f5233bf00da47dce9944936eb94b1841a56ed)]:
    -   @khanacademy/perseus-core@16.1.1
    -   @khanacademy/perseus-score@7.1.10
    -   @khanacademy/keypad-context@3.0.23
    -   @khanacademy/kmath@2.0.23
    -   @khanacademy/math-input@26.0.12
    -   @khanacademy/perseus-linter@4.0.10

## 65.3.7

### Patch Changes

-   [#2663](https://github.com/Khan/perseus/pull/2663) [`d1299f6f7`](https://github.com/Khan/perseus/commit/d1299f6f7e5e427c442d39e6cadfa78b5326d4b1) Thanks [@benchristel](https://github.com/benchristel)! - Enable `parseAndMigratePerseusItem` to parse answerless data, i.e. the return value of `splitPerseusItem`.

*   [#2649](https://github.com/Khan/perseus/pull/2649) [`01cb73bef`](https://github.com/Khan/perseus/commit/01cb73bef9934e36163fa28f315b64b23bd48637) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][locked figures] Add `weight` option to locked polygon and locked polygon settings

-   [#2613](https://github.com/Khan/perseus/pull/2613) [`d02d6f9fe`](https://github.com/Khan/perseus/commit/d02d6f9fe8be4228d0143f9487a69183317c61e7) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Convert Aphrodite to CSS Modules in scrollable-view component

-   Updated dependencies [[`d1299f6f7`](https://github.com/Khan/perseus/commit/d1299f6f7e5e427c442d39e6cadfa78b5326d4b1), [`01cb73bef`](https://github.com/Khan/perseus/commit/01cb73bef9934e36163fa28f315b64b23bd48637)]:
    -   @khanacademy/perseus-core@16.1.0
    -   @khanacademy/keypad-context@3.0.22
    -   @khanacademy/kmath@2.0.22
    -   @khanacademy/math-input@26.0.11
    -   @khanacademy/perseus-linter@4.0.9
    -   @khanacademy/perseus-score@7.1.9

## 65.3.6

### Patch Changes

-   [#2660](https://github.com/Khan/perseus/pull/2660) [`ed51d32db`](https://github.com/Khan/perseus/commit/ed51d32db694ce7c766a0af15934778c3026c7dd) Thanks [@benchristel](https://github.com/benchristel)! - Remove old CSS hack for IE7 and earlier browsers (no longer supported)

## 65.3.5

### Patch Changes

-   [#2639](https://github.com/Khan/perseus/pull/2639) [`7b37ac7ea`](https://github.com/Khan/perseus/commit/7b37ac7ea5df5ea4a4b70a6e325df3f44cb0308b) Thanks [@benchristel](https://github.com/benchristel)! - Update Wonder Blocks peer dependencies

*   [#2640](https://github.com/Khan/perseus/pull/2640) [`fd30e9518`](https://github.com/Khan/perseus/commit/fd30e9518cc88004955fcc3bb8d77b41c18342b8) Thanks [@benchristel](https://github.com/benchristel)! - Remove deprecated fields from Radio widget (`onePerLine`, `displayCount`, `noneOfTheAbove`, and `widgets`) and rename `clue` to `rationale` in Radio widget options. Clients may need to update their test data with the new field names. As always, data in the old format can be safely migrated to the latest by calling `parseAndMigratePerseusItem` or `parseAndMigratePerseusArticle`.

*   Updated dependencies [[`7b37ac7ea`](https://github.com/Khan/perseus/commit/7b37ac7ea5df5ea4a4b70a6e325df3f44cb0308b), [`fd30e9518`](https://github.com/Khan/perseus/commit/fd30e9518cc88004955fcc3bb8d77b41c18342b8)]:
    -   @khanacademy/math-input@26.0.10
    -   @khanacademy/perseus-core@16.0.0
    -   @khanacademy/keypad-context@3.0.21
    -   @khanacademy/kmath@2.0.21
    -   @khanacademy/perseus-linter@4.0.8
    -   @khanacademy/perseus-score@7.1.8

## 65.3.4

### Patch Changes

-   [#2627](https://github.com/Khan/perseus/pull/2627) [`4788af376`](https://github.com/Khan/perseus/commit/4788af3762553fe67f99c54fe703994db8693a63) Thanks [@jandrade](https://github.com/jandrade)! - Updates styles to use `semanticColor.core` WB tokens instead of the now deprecated sc.text and sc.border tokens

## 65.3.3

### Patch Changes

-   [#2616](https://github.com/Khan/perseus/pull/2616) [`04da9f04b`](https://github.com/Khan/perseus/commit/04da9f04bb8ce5e8ffa34e753a28d378dc5e64c7) Thanks [@aag](https://github.com/aag)! - Include "(Assessments only)" in the display name of the Free Response widget

-   Updated dependencies []:
    -   @khanacademy/kas@2.0.9
    -   @khanacademy/keypad-context@3.0.20
    -   @khanacademy/kmath@2.0.20
    -   @khanacademy/math-input@26.0.9
    -   @khanacademy/perseus-core@15.0.1
    -   @khanacademy/perseus-linter@4.0.7
    -   @khanacademy/perseus-score@7.1.7
    -   @khanacademy/perseus-utils@2.0.5
    -   @khanacademy/pure-markdown@2.0.9
    -   @khanacademy/simple-markdown@2.0.9

## 65.3.2

### Patch Changes

-   [#2563](https://github.com/Khan/perseus/pull/2563) [`0e535feb7`](https://github.com/Khan/perseus/commit/0e535feb76f753db3f7cda1c753d79ca067ca372) Thanks [@benchristel](https://github.com/benchristel)! - Remove `registerCoreWidgets` function from `@khanacademy/perseus-core`. This function is not needed anymore and clients can safely delete their calls to it.

*   [#2602](https://github.com/Khan/perseus/pull/2602) [`04503796f`](https://github.com/Khan/perseus/commit/04503796f209504e65e26bbcc955ee0be958e7e4) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove dead code in Group widget

*   Updated dependencies [[`0e535feb7`](https://github.com/Khan/perseus/commit/0e535feb76f753db3f7cda1c753d79ca067ca372), [`8be4625c9`](https://github.com/Khan/perseus/commit/8be4625c950e73482aec055e2aed8b102283c950)]:
    -   @khanacademy/perseus-core@15.0.0
    -   @khanacademy/keypad-context@3.0.19
    -   @khanacademy/kmath@2.0.19
    -   @khanacademy/math-input@26.0.8
    -   @khanacademy/perseus-linter@4.0.6
    -   @khanacademy/perseus-score@7.1.6

## 65.3.1

### Patch Changes

-   [#2624](https://github.com/Khan/perseus/pull/2624) [`7de17a3b1`](https://github.com/Khan/perseus/commit/7de17a3b18698700b4ff2c809e5d39c8625795d6) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Sync dev dependencies with frontend

-   Updated dependencies [[`7de17a3b1`](https://github.com/Khan/perseus/commit/7de17a3b18698700b4ff2c809e5d39c8625795d6)]:
    -   @khanacademy/kas@2.0.8
    -   @khanacademy/keypad-context@3.0.18
    -   @khanacademy/kmath@2.0.18
    -   @khanacademy/math-input@26.0.7
    -   @khanacademy/perseus-core@14.1.1
    -   @khanacademy/perseus-linter@4.0.5
    -   @khanacademy/perseus-score@7.1.5
    -   @khanacademy/perseus-utils@2.0.5
    -   @khanacademy/pure-markdown@2.0.8
    -   @khanacademy/simple-markdown@2.0.8

## 65.3.0

### Minor Changes

-   [#2621](https://github.com/Khan/perseus/pull/2621) [`401ab009b`](https://github.com/Khan/perseus/commit/401ab009b1650b5752b4bad77d874eec16ebcec3) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Reverts changes introduced by LEMS-3061: deprecate options in radio, update clue to be rationale

### Patch Changes

-   [#2609](https://github.com/Khan/perseus/pull/2609) [`43bc193aa`](https://github.com/Khan/perseus/commit/43bc193aaccae07a6ebfd9b981f0c6f3e13fe4df) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] | (DX) | Create a question builder for the Radio widget

*   [#2611](https://github.com/Khan/perseus/pull/2611) [`0432b74d7`](https://github.com/Khan/perseus/commit/0432b74d70a30821d8faa0a274b8e773b23925a1) Thanks [@nishasy](https://github.com/nishasy)! - [Radio] | (DX) | Use the new question builder in testdata file

*   Updated dependencies [[`401ab009b`](https://github.com/Khan/perseus/commit/401ab009b1650b5752b4bad77d874eec16ebcec3), [`48fc42775`](https://github.com/Khan/perseus/commit/48fc427750810566f05586550fdc5596e1c79762)]:
    -   @khanacademy/perseus-core@14.1.0
    -   @khanacademy/keypad-context@3.0.17
    -   @khanacademy/kmath@2.0.17
    -   @khanacademy/math-input@26.0.6
    -   @khanacademy/perseus-linter@4.0.4
    -   @khanacademy/perseus-score@7.1.4

## 65.2.0

### Minor Changes

-   [#2540](https://github.com/Khan/perseus/pull/2540) [`8875779b2`](https://github.com/Khan/perseus/commit/8875779b20b7177e8c7603bd589e42fe02e60643) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removal of the showRationalesForCurrentlySelectedChoices option from Perseus

## 65.1.3

### Patch Changes

-   [#2601](https://github.com/Khan/perseus/pull/2601) [`bb34a5f28`](https://github.com/Khan/perseus/commit/bb34a5f287970f694e30b0d5bb6d0a4db2234e8b) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add test for protecting against edgecase regressions regarding undefined correct value in Radio Widget.

## 65.1.2

### Patch Changes

-   [#2431](https://github.com/Khan/perseus/pull/2431) [`218eb4cb1`](https://github.com/Khan/perseus/commit/218eb4cb1b0dc29094919b6d0867fc48fab99d83) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Add CSS Modules for styling, and a converter for Aphrodite code

*   [#2603](https://github.com/Khan/perseus/pull/2603) [`c2a31923c`](https://github.com/Khan/perseus/commit/c2a31923c8e535f28d17d87216e88cf25ac8792e) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Remove findDomNode from Radio Widget as it is deprecated.

*   Updated dependencies []:
    -   @khanacademy/kas@2.0.7
    -   @khanacademy/keypad-context@3.0.16
    -   @khanacademy/kmath@2.0.16
    -   @khanacademy/math-input@26.0.5
    -   @khanacademy/perseus-core@14.0.3
    -   @khanacademy/perseus-linter@4.0.3
    -   @khanacademy/perseus-score@7.1.3
    -   @khanacademy/perseus-utils@2.0.4
    -   @khanacademy/pure-markdown@2.0.7
    -   @khanacademy/simple-markdown@2.0.7

## 65.1.1

### Patch Changes

-   [#2435](https://github.com/Khan/perseus/pull/2435) [`a512f3a07`](https://github.com/Khan/perseus/commit/a512f3a0716e1aeaf835c67dcacc5bcb131339a7) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Removes deprecated options using perseus parser

-   Updated dependencies [[`a512f3a07`](https://github.com/Khan/perseus/commit/a512f3a0716e1aeaf835c67dcacc5bcb131339a7)]:
    -   @khanacademy/perseus-core@14.0.2
    -   @khanacademy/keypad-context@3.0.15
    -   @khanacademy/kmath@2.0.15
    -   @khanacademy/math-input@26.0.4
    -   @khanacademy/perseus-linter@4.0.2
    -   @khanacademy/perseus-score@7.1.2

## 65.1.0

### Minor Changes

-   [#2557](https://github.com/Khan/perseus/pull/2557) [`b2647ed0a`](https://github.com/Khan/perseus/commit/b2647ed0a74da2a81af1a682aa1444b885b7a8fc) Thanks [@marekweb](https://github.com/marekweb)! - Add rationales to the getPromptJSON output of Radio widget and Label Image widget

### Patch Changes

-   [#2489](https://github.com/Khan/perseus/pull/2489) [`d8c99f629`](https://github.com/Khan/perseus/commit/d8c99f629c9439cdf56e96f6a53f6bb28f278e07) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Convert LESS files to pre-built CSS files to simplify our styling framework

*   [#2554](https://github.com/Khan/perseus/pull/2554) [`b83bdf3ef`](https://github.com/Khan/perseus/commit/b83bdf3ef47e235b67dc16254fb66843efde6ea2) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update new radio types to interface

-   [#2579](https://github.com/Khan/perseus/pull/2579) [`2fcb3b03a`](https://github.com/Khan/perseus/commit/2fcb3b03ab63c39d86787150fb3029c38f4ca039) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix a bug where the ServerItemRenderer and LoadingContext did not fire the `onRendered` prop callback when the PerseusItem being rendered did not have any assets.

*   [#2576](https://github.com/Khan/perseus/pull/2576) [`4862aa4ad`](https://github.com/Khan/perseus/commit/4862aa4ad756f58ea6a98d3b994207ab184905e6) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Temporary remove RTL display in New Radio Widget to unblock Perseus from displaying the stories in RTL

-   [#2570](https://github.com/Khan/perseus/pull/2570) [`69d7ff811`](https://github.com/Khan/perseus/commit/69d7ff811503164a50257a6fba2bf83cacd04efb) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Update comments to refer to khan/frontend instead of webapp. Khan Academy's frontend code has moved.

-   Updated dependencies [[`d8c99f629`](https://github.com/Khan/perseus/commit/d8c99f629c9439cdf56e96f6a53f6bb28f278e07), [`69d7ff811`](https://github.com/Khan/perseus/commit/69d7ff811503164a50257a6fba2bf83cacd04efb)]:
    -   @khanacademy/math-input@26.0.3
    -   @khanacademy/perseus-core@14.0.1
    -   @khanacademy/kas@2.0.6
    -   @khanacademy/keypad-context@3.0.14
    -   @khanacademy/kmath@2.0.14
    -   @khanacademy/perseus-linter@4.0.1
    -   @khanacademy/perseus-score@7.1.1
    -   @khanacademy/perseus-utils@2.0.4
    -   @khanacademy/pure-markdown@2.0.6
    -   @khanacademy/simple-markdown@2.0.6

## 65.0.0

### Major Changes

-   [#2485](https://github.com/Khan/perseus/pull/2485) [`cea05d9e6`](https://github.com/Khan/perseus/commit/cea05d9e6c629db6c14ed43dba085e215d006a1e) Thanks [@tatianasnook](https://github.com/tatianasnook)! - Migrate accessibility logic from perseus to perseus-core

### Minor Changes

-   [#2553](https://github.com/Khan/perseus/pull/2553) [`f5d08b79a`](https://github.com/Khan/perseus/commit/f5d08b79aca6d56ba7bdc3d47429c449645f75f9) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding partically accessible widget function to interactive graph and label image.

*   [#2518](https://github.com/Khan/perseus/pull/2518) [`0eba51c67`](https://github.com/Khan/perseus/commit/0eba51c67e1e67a11e425cb772194a44857eae0f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updates to Radio Scoring to ensure non-specific multiselect questions are marked correctly.

### Patch Changes

-   [#2517](https://github.com/Khan/perseus/pull/2517) [`6da29d18b`](https://github.com/Khan/perseus/commit/6da29d18b8c1041b0db6e70d008706640349e819) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Removed unnecessary logic.

-   Updated dependencies [[`f5d08b79a`](https://github.com/Khan/perseus/commit/f5d08b79aca6d56ba7bdc3d47429c449645f75f9), [`cea05d9e6`](https://github.com/Khan/perseus/commit/cea05d9e6c629db6c14ed43dba085e215d006a1e), [`e60f6ac50`](https://github.com/Khan/perseus/commit/e60f6ac50a28d0664bfc211c9c655651719e3309), [`75f1d1f53`](https://github.com/Khan/perseus/commit/75f1d1f53fe173f9275a213376c2497b5762ce0a), [`0eba51c67`](https://github.com/Khan/perseus/commit/0eba51c67e1e67a11e425cb772194a44857eae0f), [`59a2e87a8`](https://github.com/Khan/perseus/commit/59a2e87a83ef08a151552c7922bddfcbf1c73cf2), [`ab2861d83`](https://github.com/Khan/perseus/commit/ab2861d8335e7ef1800dd5c6754616192b53073b), [`cec57bbc6`](https://github.com/Khan/perseus/commit/cec57bbc6cf32cdce5a6b764b7399f69f87b4a89)]:
    -   @khanacademy/perseus-core@14.0.0
    -   @khanacademy/perseus-linter@4.0.0
    -   @khanacademy/perseus-score@7.1.0
    -   @khanacademy/keypad-context@3.0.13
    -   @khanacademy/kmath@2.0.13
    -   @khanacademy/math-input@26.0.2

## 64.0.0

### Major Changes

-   [#2419](https://github.com/Khan/perseus/pull/2419) [`843d66257`](https://github.com/Khan/perseus/commit/843d66257ceb32b7c3d3eea4dea47dfda58e7945) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove the `propUpgrades` API from widgets as they're considered obsolete with the new parser

### Patch Changes

-   [#2551](https://github.com/Khan/perseus/pull/2551) [`414abda7a`](https://github.com/Khan/perseus/commit/414abda7a80fc482e93ab064ff34ef540cd9eae7) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - 🛠️ Upgrade all packages to use Storybook v9 for development

*   [#2479](https://github.com/Khan/perseus/pull/2479) [`074775b1f`](https://github.com/Khan/perseus/commit/074775b1ff0dc830a3d66030a14b776b0f631003) Thanks [@handeyeco](https://github.com/handeyeco)! - LEMS-2948: tweak how we determine when to wipe widget state clean (answerless/answerful)

*   Updated dependencies [[`404bde44d`](https://github.com/Khan/perseus/commit/404bde44dc6f8b6d5cbc8593c10b47f5f65d7eeb), [`d4720c470`](https://github.com/Khan/perseus/commit/d4720c4706888c922e3111c11f121a730d592aaf), [`414abda7a`](https://github.com/Khan/perseus/commit/414abda7a80fc482e93ab064ff34ef540cd9eae7), [`35e4d13d9`](https://github.com/Khan/perseus/commit/35e4d13d9f6e49996e149950024a87f1601c2e43), [`6bc9cc667`](https://github.com/Khan/perseus/commit/6bc9cc667c5bf2e48bfc5d036f11ba2285730839), [`843d66257`](https://github.com/Khan/perseus/commit/843d66257ceb32b7c3d3eea4dea47dfda58e7945), [`074775b1f`](https://github.com/Khan/perseus/commit/074775b1ff0dc830a3d66030a14b776b0f631003)]:
    -   @khanacademy/perseus-core@13.0.0
    -   @khanacademy/math-input@26.0.1
    -   @khanacademy/perseus-score@7.0.2
    -   @khanacademy/keypad-context@3.0.12
    -   @khanacademy/kmath@2.0.12
    -   @khanacademy/perseus-linter@3.0.12

## 63.1.0

### Minor Changes

-   [#2531](https://github.com/Khan/perseus/pull/2531) [`7ce293138`](https://github.com/Khan/perseus/commit/7ce29313858dd85570a9888eb32f504fc6a8b03a) Thanks [@aag](https://github.com/aag)! - Fix getSaveWarnings in Free Response widget and unhide it

*   [#2495](https://github.com/Khan/perseus/pull/2495) [`86ac76f79`](https://github.com/Khan/perseus/commit/86ac76f79c2fd4ee8b822393f89a064af92c0339) Thanks [@Myranae](https://github.com/Myranae)! - Update label image widget to handle answerless data and do some cleanup

### Patch Changes

-   [#2510](https://github.com/Khan/perseus/pull/2510) [`41fcaa918`](https://github.com/Khan/perseus/commit/41fcaa91845753a87aa0c9c686e6fa5bc2d149b0) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add tab navigation to new radio widget

*   [#2527](https://github.com/Khan/perseus/pull/2527) [`555d89762`](https://github.com/Khan/perseus/commit/555d897621df124f423bf95bc4c2b8511e4bda6d) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Support RTL in new radio widget

-   [#2443](https://github.com/Khan/perseus/pull/2443) [`64c89cb15`](https://github.com/Khan/perseus/commit/64c89cb155045bf48248f96891e006a6f48610e5) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Remove deprecated cross out functionality for Radio Choices

*   [#2519](https://github.com/Khan/perseus/pull/2519) [`cf71982e0`](https://github.com/Khan/perseus/commit/cf71982e0fe9f831456d760fc4e98b1e93748c4f) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updating wonderblock dependencies.

-   [#2515](https://github.com/Khan/perseus/pull/2515) [`9c651172d`](https://github.com/Khan/perseus/commit/9c651172dffd7ca9f621e777069f361be05ce049) Thanks [@aag](https://github.com/aag)! - Add validation for inputs that are too long to the Free Response widget

*   [#2509](https://github.com/Khan/perseus/pull/2509) [`0d46a8599`](https://github.com/Khan/perseus/commit/0d46a85999557ca17daad67cb1663fe88a33a3ae) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure that Interactive Graph's labelLocation property can be parsed properly

*   Updated dependencies [[`03669d385`](https://github.com/Khan/perseus/commit/03669d385548e1d7ffde28c2210f637cf2b2d16f), [`52ec0bfcb`](https://github.com/Khan/perseus/commit/52ec0bfcbb71242c7a0a0ab34c7da0e9db77ed21), [`d1b6d9a3c`](https://github.com/Khan/perseus/commit/d1b6d9a3cab145267256e3d4acc373361957ffe0), [`86ac76f79`](https://github.com/Khan/perseus/commit/86ac76f79c2fd4ee8b822393f89a064af92c0339), [`ff2f1664d`](https://github.com/Khan/perseus/commit/ff2f1664db934d862570fd9b840f799a2f23bbf7), [`6b747d140`](https://github.com/Khan/perseus/commit/6b747d1402cd62d9c59b2fc6f2371ec0a453a63d), [`efb99e901`](https://github.com/Khan/perseus/commit/efb99e9016418875a3b3713c8077a9465a5b41c6), [`3ec658e38`](https://github.com/Khan/perseus/commit/3ec658e387d2f2193f8151a9d4cb285e85f13202), [`3e162e616`](https://github.com/Khan/perseus/commit/3e162e6168960ff1a1c63ec0e982422a113cbe31), [`0913e9397`](https://github.com/Khan/perseus/commit/0913e93973394270a474388f4c1e7c795027b015), [`dc864aca8`](https://github.com/Khan/perseus/commit/dc864aca8ebf3bb442b1519f67d1a095d9f89243), [`8ece223ef`](https://github.com/Khan/perseus/commit/8ece223ef58ce23ccd244b6fb717193019e2c5d0), [`cf71982e0`](https://github.com/Khan/perseus/commit/cf71982e0fe9f831456d760fc4e98b1e93748c4f), [`9c651172d`](https://github.com/Khan/perseus/commit/9c651172dffd7ca9f621e777069f361be05ce049), [`239be3f6c`](https://github.com/Khan/perseus/commit/239be3f6ccbbb89f52acf313bb4afbe359c1cee5), [`0d46a8599`](https://github.com/Khan/perseus/commit/0d46a85999557ca17daad67cb1663fe88a33a3ae), [`1c49ad243`](https://github.com/Khan/perseus/commit/1c49ad243756b4519c57603c9d098cbfe18baa15)]:
    -   @khanacademy/perseus-core@12.1.0
    -   @khanacademy/math-input@26.0.0
    -   @khanacademy/kas@2.0.5
    -   @khanacademy/keypad-context@3.0.11
    -   @khanacademy/kmath@2.0.11
    -   @khanacademy/perseus-linter@3.0.11
    -   @khanacademy/perseus-score@7.0.1
    -   @khanacademy/perseus-utils@2.0.4
    -   @khanacademy/pure-markdown@2.0.5
    -   @khanacademy/simple-markdown@2.0.5

## 63.0.1

### Patch Changes

-   [#2494](https://github.com/Khan/perseus/pull/2494) [`670b695e4`](https://github.com/Khan/perseus/commit/670b695e4dac6b7d795e8e3502032caa50d36b29) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add story for radio widget single select with images and scroll

*   [#2455](https://github.com/Khan/perseus/pull/2455) [`998d12113`](https://github.com/Khan/perseus/commit/998d121139c4017e557c0bd33a63fa9154119d6f) Thanks [@marcysutton](https://github.com/marcysutton)! - Update to latest WB typography and tokens packages, using REM font sizing

-   [#2491](https://github.com/Khan/perseus/pull/2491) [`69c12a0fa`](https://github.com/Khan/perseus/commit/69c12a0fa0c5a9454f88f6b61ebb48dc0a217bc7) Thanks [@jandrade](https://github.com/jandrade)! - Updates WB Button instances to match new API (color -> actionType)

-   Updated dependencies [[`998d12113`](https://github.com/Khan/perseus/commit/998d121139c4017e557c0bd33a63fa9154119d6f)]:
    -   @khanacademy/math-input@25.1.6

## 63.0.0

### Major Changes

-   [#2501](https://github.com/Khan/perseus/pull/2501) [`8f3a7c5b4`](https://github.com/Khan/perseus/commit/8f3a7c5b4a2c57f5b0e55f2804980e77418e37e8) Thanks [@aag](https://github.com/aag)! - Release the new Free Response Widget

### Minor Changes

-   [#2332](https://github.com/Khan/perseus/pull/2332) [`2f6d2d042`](https://github.com/Khan/perseus/commit/2f6d2d0424940fd54e6ba4970f6f70bee38935f8) Thanks [@rgpass](https://github.com/rgpass)! - Add optional character limit support

*   [#2297](https://github.com/Khan/perseus/pull/2297) [`fc4e00e75`](https://github.com/Khan/perseus/commit/fc4e00e75e7633f396245dd08126023f255676ed) Thanks [@rgpass](https://github.com/rgpass)! - Add ability to customize the placeholder text in a Free Response widget

-   [#2273](https://github.com/Khan/perseus/pull/2273) [`15025d441`](https://github.com/Khan/perseus/commit/15025d4412617a83c4cdf553be7e6aff9f3101ab) Thanks [@aag](https://github.com/aag)! - Add a basic version of the new FreeResponse widget

### Patch Changes

-   [#2498](https://github.com/Khan/perseus/pull/2498) [`25b24e04c`](https://github.com/Khan/perseus/commit/25b24e04c992b3993315a7af6b330b3aef2e8698) Thanks [@aag](https://github.com/aag)! - Add scoring and validation functions for the Free Response Widget

*   [#2492](https://github.com/Khan/perseus/pull/2492) [`dd6916b31`](https://github.com/Khan/perseus/commit/dd6916b3133d325602b8ce31a01f3de3a5eeca14) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Standardization of New Radio Widget functional component declarations and utility functions.

-   [#2286](https://github.com/Khan/perseus/pull/2286) [`6b3bc5c51`](https://github.com/Khan/perseus/commit/6b3bc5c51f6024442469753a68f36d2b8b8885bd) Thanks [@aag](https://github.com/aag)! - Add scoring criteria to the Free Response Widget

*   [#2453](https://github.com/Khan/perseus/pull/2453) [`89d7c5a2f`](https://github.com/Khan/perseus/commit/89d7c5a2ff3bfc30a9fbaf5b470330952dac0702) Thanks [@aag](https://github.com/aag)! - Add LaTeX rendering to Free Response Widget questions

-   [#2481](https://github.com/Khan/perseus/pull/2481) [`4d6debc84`](https://github.com/Khan/perseus/commit/4d6debc84d539578b883ef8b89658d2aa33f6445) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add Horizontal Scrollbar for New Radio Widget to allow users to visually scroll a long radio option content

*   [#2486](https://github.com/Khan/perseus/pull/2486) [`68de23d36`](https://github.com/Khan/perseus/commit/68de23d361b369a9b437f2908f06013e46c07fd7) Thanks [@aag](https://github.com/aag)! - Update visual styling and a11y features

-   [#2493](https://github.com/Khan/perseus/pull/2493) [`3cb963b9f`](https://github.com/Khan/perseus/commit/3cb963b9f786f97ace092318fd14fd677ceb9f2f) Thanks [@aag](https://github.com/aag)! - Refactor rendering of FreeResponseEditor

-   Updated dependencies [[`25b24e04c`](https://github.com/Khan/perseus/commit/25b24e04c992b3993315a7af6b330b3aef2e8698), [`2f6d2d042`](https://github.com/Khan/perseus/commit/2f6d2d0424940fd54e6ba4970f6f70bee38935f8), [`fc4e00e75`](https://github.com/Khan/perseus/commit/fc4e00e75e7633f396245dd08126023f255676ed), [`15025d441`](https://github.com/Khan/perseus/commit/15025d4412617a83c4cdf553be7e6aff9f3101ab), [`8f3a7c5b4`](https://github.com/Khan/perseus/commit/8f3a7c5b4a2c57f5b0e55f2804980e77418e37e8), [`6b3bc5c51`](https://github.com/Khan/perseus/commit/6b3bc5c51f6024442469753a68f36d2b8b8885bd), [`89d7c5a2f`](https://github.com/Khan/perseus/commit/89d7c5a2ff3bfc30a9fbaf5b470330952dac0702), [`68de23d36`](https://github.com/Khan/perseus/commit/68de23d361b369a9b437f2908f06013e46c07fd7), [`3cb963b9f`](https://github.com/Khan/perseus/commit/3cb963b9f786f97ace092318fd14fd677ceb9f2f)]:
    -   @khanacademy/perseus-core@12.0.0
    -   @khanacademy/perseus-score@7.0.0
    -   @khanacademy/keypad-context@3.0.10
    -   @khanacademy/kmath@2.0.10
    -   @khanacademy/math-input@25.1.5
    -   @khanacademy/perseus-linter@3.0.10

## 62.0.0

### Major Changes

-   [#2483](https://github.com/Khan/perseus/pull/2483) [`6e3991082`](https://github.com/Khan/perseus/commit/6e3991082cf41d6dcf397adcc288a966091a9569) Thanks [@handeyeco](https://github.com/handeyeco)! - Prevent use of widget registries before any widget is registered

### Minor Changes

-   [#2440](https://github.com/Khan/perseus/pull/2440) [`3c0c4e72f`](https://github.com/Khan/perseus/commit/3c0c4e72f75462b0c9133f6e1af4cf70f9cac1ca) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - New feature for PhET Widget to provide an option for full screen on mobile devices.

### Patch Changes

-   [#2473](https://github.com/Khan/perseus/pull/2473) [`536de9b97`](https://github.com/Khan/perseus/commit/536de9b973a72841c1e7db9398510781bf2deea4) Thanks [@benchristel](https://github.com/benchristel)! - Add types and stories to ensure Matcher widgets work with answerless data.

*   [#2484](https://github.com/Khan/perseus/pull/2484) [`b5f1af8fc`](https://github.com/Khan/perseus/commit/b5f1af8fc66ae0be2b2aa89ffe4f47c87b050309) Thanks [@benchristel](https://github.com/benchristel)! - Remove answer information from the public widget options of Sorter by sorting the cards in `getSorterPublicWidgetOptions`.

-   [#2469](https://github.com/Khan/perseus/pull/2469) [`4fae24098`](https://github.com/Khan/perseus/commit/4fae24098a0aa73f1ad6b3f0545381c199c9df25) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bumping wonder-blocks versions

*   [#2478](https://github.com/Khan/perseus/pull/2478) [`a7ee94c42`](https://github.com/Khan/perseus/commit/a7ee94c42201b2bd39a0e885b9654e19a0af3cee) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure new radio project files are properly linked to the new files.

-   [#2472](https://github.com/Khan/perseus/pull/2472) [`3389e0611`](https://github.com/Khan/perseus/commit/3389e06111b2c801fba6c34ed4e5bdc747ef1ed1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove eslint-plugin-functional linter

*   [#2420](https://github.com/Khan/perseus/pull/2420) [`12d72deb4`](https://github.com/Khan/perseus/commit/12d72deb4d1f8c1ce4768fd19b9a15c2b2911706) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Update new radio component to functional, while also removing focus method

-   [#2468](https://github.com/Khan/perseus/pull/2468) [`077d2d60e`](https://github.com/Khan/perseus/commit/077d2d60e96ef77e7cae87cf0244b5c5f073e534) Thanks [@benchristel](https://github.com/benchristel)! - Make `getMatcherPublicWidgetOptions` deterministic, and ensure the correct answer is not shown to the learner in the initial widget state

*   [#2465](https://github.com/Khan/perseus/pull/2465) [`e03eddf49`](https://github.com/Khan/perseus/commit/e03eddf4976752f31701319e1193efbcb0f74a37) Thanks [@handeyeco](https://github.com/handeyeco)! - Grapher: add type assertions, clean some dead code

*   Updated dependencies [[`536de9b97`](https://github.com/Khan/perseus/commit/536de9b973a72841c1e7db9398510781bf2deea4), [`b5f1af8fc`](https://github.com/Khan/perseus/commit/b5f1af8fc66ae0be2b2aa89ffe4f47c87b050309), [`4fae24098`](https://github.com/Khan/perseus/commit/4fae24098a0aa73f1ad6b3f0545381c199c9df25), [`6e3991082`](https://github.com/Khan/perseus/commit/6e3991082cf41d6dcf397adcc288a966091a9569), [`3389e0611`](https://github.com/Khan/perseus/commit/3389e06111b2c801fba6c34ed4e5bdc747ef1ed1), [`7611266b8`](https://github.com/Khan/perseus/commit/7611266b853b68fee3e13a4ea28c2dcfb97b3d1e), [`077d2d60e`](https://github.com/Khan/perseus/commit/077d2d60e96ef77e7cae87cf0244b5c5f073e534)]:
    -   @khanacademy/perseus-core@11.0.0
    -   @khanacademy/perseus-score@6.0.0
    -   @khanacademy/kas@2.0.4
    -   @khanacademy/kmath@2.0.9
    -   @khanacademy/math-input@25.1.4
    -   @khanacademy/perseus-linter@3.0.9
    -   @khanacademy/perseus-utils@2.0.3
    -   @khanacademy/keypad-context@3.0.9
    -   @khanacademy/pure-markdown@2.0.4
    -   @khanacademy/simple-markdown@2.0.4

## 61.2.1

### Patch Changes

-   [#2458](https://github.com/Khan/perseus/pull/2458) [`a87ba4e37`](https://github.com/Khan/perseus/commit/a87ba4e3762bd8b5d670a6320f3d8190f2e0da29) Thanks [@handeyeco](https://github.com/handeyeco)! - Add tests and stories for Answerless Grapher with minor refactoring

-   Updated dependencies [[`a87ba4e37`](https://github.com/Khan/perseus/commit/a87ba4e3762bd8b5d670a6320f3d8190f2e0da29)]:
    -   @khanacademy/perseus-core@10.1.0
    -   @khanacademy/keypad-context@3.0.8
    -   @khanacademy/kmath@2.0.8
    -   @khanacademy/math-input@25.1.3
    -   @khanacademy/perseus-linter@3.0.8
    -   @khanacademy/perseus-score@5.0.5

## 61.2.0

### Minor Changes

-   [#2454](https://github.com/Khan/perseus/pull/2454) [`8f49aac1f`](https://github.com/Khan/perseus/commit/8f49aac1f58d577f037bc03cb24d59894524e66b) Thanks [@Myranae](https://github.com/Myranae)! - Clean up the iFrame widget types and library usage, plus add tests to prepare for answerless rendering

### Patch Changes

-   Updated dependencies [[`4c8030081`](https://github.com/Khan/perseus/commit/4c803008155f7c20c88949c9caf4f9c9a2fd399e)]:
    -   @khanacademy/math-input@25.1.2

## 61.1.0

### Minor Changes

-   [#2423](https://github.com/Khan/perseus/pull/2423) [`22e7de307`](https://github.com/Khan/perseus/commit/22e7de307d3662181890abed0723e463b15fcd5a) Thanks [@Myranae](https://github.com/Myranae)! - Update Plotter widget to render with answerless data. Adds test and stories for answerless rendering.

*   [#2449](https://github.com/Khan/perseus/pull/2449) [`2243316be`](https://github.com/Khan/perseus/commit/2243316be4f54777935cb25cf5d34f44b7537700) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add option to ButtonGroup component to allow selected button to be styled

-   [#2441](https://github.com/Khan/perseus/pull/2441) [`f1662239e`](https://github.com/Khan/perseus/commit/f1662239e40b0db4fd75823746a7fc37662f7494) Thanks [@Myranae](https://github.com/Myranae)! - Update Orderer widget to render with answerless data. Adds tests and stories for answerless rendering.

*   [#2387](https://github.com/Khan/perseus/pull/2387) [`aa7b1b621`](https://github.com/Khan/perseus/commit/aa7b1b621efd75b54419b21bc998caa2e241097f) Thanks [@Myranae](https://github.com/Myranae)! - Update Matrix widget to render with answerless data. Adds tests and stories for answerless rendering.

### Patch Changes

-   [#2426](https://github.com/Khan/perseus/pull/2426) [`a2701f002`](https://github.com/Khan/perseus/commit/a2701f00214499cc7ab7730407f70e957d1adf7b) Thanks [@handeyeco](https://github.com/handeyeco)! - Add tests/stories to prove InputNumber is interactive with answerless data

*   [#2447](https://github.com/Khan/perseus/pull/2447) [`39ca81d0f`](https://github.com/Khan/perseus/commit/39ca81d0f4b5a58b70db5ef14fb17d720abd28d7) Thanks [@handeyeco](https://github.com/handeyeco)! - Clean up a ServerItemRenderer test to make it more focused

-   [#2436](https://github.com/Khan/perseus/pull/2436) [`79a84d31b`](https://github.com/Khan/perseus/commit/79a84d31b54289ea69454db7f857896330c1c5d8) Thanks [@benchristel](https://github.com/benchristel)! - Change the type of `PerseusNumberLineWidgetOptions.correctRel` to `"eq" | "lt" | "gt" | "le" | "ge"`, to better reflect our data and the semantics of this field.

*   [#2425](https://github.com/Khan/perseus/pull/2425) [`4282de2b2`](https://github.com/Khan/perseus/commit/4282de2b214e15a7043ee3786c1df11b346c2e97) Thanks [@benchristel](https://github.com/benchristel)! - Add `isInequality` to the `PerseusNumberLineWidgetOptions` type. The NumberLine component was using this field, but it wasn't represented in the types.

-   [#2452](https://github.com/Khan/perseus/pull/2452) [`4b25852db`](https://github.com/Khan/perseus/commit/4b25852db90f0b1884595c8b443a87f66a9fe64f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix types used for forwardref in `expression` widget

*   [#2414](https://github.com/Khan/perseus/pull/2414) [`e7807485e`](https://github.com/Khan/perseus/commit/e7807485e0d33621efa4468933e6c77ce9a53def) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix dependencies so that the package correctly depends on all of the packages it uses

-   [#2417](https://github.com/Khan/perseus/pull/2417) [`4184314fe`](https://github.com/Khan/perseus/commit/4184314fe3e1e48ea81429ff78184530d90d31ee) Thanks [@handeyeco](https://github.com/handeyeco)! - Enable Group to be rendered/answered with answerless item data

*   [#2380](https://github.com/Khan/perseus/pull/2380) [`1f88cc191`](https://github.com/Khan/perseus/commit/1f88cc1912d9b33b899512ee9052bec10227a4c1) Thanks [@benchristel](https://github.com/benchristel)! - Removes `undefined` from the types of
    `PerseusInteractiveGraphWidgetOptions.lockedFigures` and
    the `labels` property of locked figures. Removes the `coords`
    property from interactive graph widget options types, for graphs that do not
    use it (all but the `point` graph type).

    This is a breaking change because assigning `undefined` to `lockedFigures` or
    `labels`, or setting `coord` in an object literal, will now give a type error.
    Callers should use an empty array instead of `undefined` for `lockedFigures` and
    `labels`. Avoid setting `coord` for graph types other than `point`.

-   [#2416](https://github.com/Khan/perseus/pull/2416) [`a90ebca08`](https://github.com/Khan/perseus/commit/a90ebca08b44174a6d94b9cc3835e9114b584183) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update Radio Widget docs to include rationales in the test data

*   [#2434](https://github.com/Khan/perseus/pull/2434) [`28c395f8e`](https://github.com/Khan/perseus/commit/28c395f8e0a7f9c11b85fd42ce854fcb931a3b89) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add tests verifying that NumberLine widgets work with answerless data

-   [#2438](https://github.com/Khan/perseus/pull/2438) [`3f32593c9`](https://github.com/Khan/perseus/commit/3f32593c9dd46140b4d8891d50e34f97e751783f) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add a linter to prevent accidental mutation of object and array values

-   Updated dependencies [[`a2701f002`](https://github.com/Khan/perseus/commit/a2701f00214499cc7ab7730407f70e957d1adf7b), [`558cc1cc6`](https://github.com/Khan/perseus/commit/558cc1cc6ad468ba6538648c57d47df5704e6858), [`79a84d31b`](https://github.com/Khan/perseus/commit/79a84d31b54289ea69454db7f857896330c1c5d8), [`ca4df1cf8`](https://github.com/Khan/perseus/commit/ca4df1cf8c6c28cfb1d45dc94ec7eee61dfef777), [`4282de2b2`](https://github.com/Khan/perseus/commit/4282de2b214e15a7043ee3786c1df11b346c2e97), [`e7807485e`](https://github.com/Khan/perseus/commit/e7807485e0d33621efa4468933e6c77ce9a53def), [`4184314fe`](https://github.com/Khan/perseus/commit/4184314fe3e1e48ea81429ff78184530d90d31ee), [`1f88cc191`](https://github.com/Khan/perseus/commit/1f88cc1912d9b33b899512ee9052bec10227a4c1), [`22e7de307`](https://github.com/Khan/perseus/commit/22e7de307d3662181890abed0723e463b15fcd5a), [`c27162249`](https://github.com/Khan/perseus/commit/c271622490d64f359b8ff8e2fcafc35229c60832), [`28c395f8e`](https://github.com/Khan/perseus/commit/28c395f8e0a7f9c11b85fd42ce854fcb931a3b89), [`bfa5ce68a`](https://github.com/Khan/perseus/commit/bfa5ce68a2c7854261f3f49822fdc159fca07993), [`b7d3b9eaf`](https://github.com/Khan/perseus/commit/b7d3b9eafd9cfddc46931c4591de36c9097ec6be), [`f1662239e`](https://github.com/Khan/perseus/commit/f1662239e40b0db4fd75823746a7fc37662f7494), [`aa7b1b621`](https://github.com/Khan/perseus/commit/aa7b1b621efd75b54419b21bc998caa2e241097f), [`1b773e2a0`](https://github.com/Khan/perseus/commit/1b773e2a0bff73072515649027066d498d33a931), [`3f32593c9`](https://github.com/Khan/perseus/commit/3f32593c9dd46140b4d8891d50e34f97e751783f)]:
    -   @khanacademy/perseus-core@10.0.0
    -   @khanacademy/kas@2.0.3
    -   @khanacademy/keypad-context@3.0.7
    -   @khanacademy/kmath@2.0.7
    -   @khanacademy/math-input@25.1.1
    -   @khanacademy/perseus-linter@3.0.7
    -   @khanacademy/perseus-score@5.0.4
    -   @khanacademy/perseus-utils@2.0.2
    -   @khanacademy/pure-markdown@2.0.3
    -   @khanacademy/simple-markdown@2.0.3

## 61.0.3

### Patch Changes

-   [#2410](https://github.com/Khan/perseus/pull/2410) [`3078f4c59`](https://github.com/Khan/perseus/commit/3078f4c59aa0c3b407cbcf3db8c43c69734d01f9) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix - Redundant reset.css styling was causing font display issues

## 61.0.2

### Patch Changes

-   [#2407](https://github.com/Khan/perseus/pull/2407) [`016357a5b`](https://github.com/Khan/perseus/commit/016357a5bef1e2b8896a2cb17dd7eedbd6e51f77) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Prepare strings for translation - Add context to interactive graph strings

## 61.0.1

### Patch Changes

-   [#2404](https://github.com/Khan/perseus/pull/2404) [`457c9b818`](https://github.com/Khan/perseus/commit/457c9b8188f60c901e2c64a43e68871a61857697) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add codeowners for radio widget

-   Updated dependencies [[`45635f7ef`](https://github.com/Khan/perseus/commit/45635f7ef91cf8f7a98149b05198c7e628c8ef2d), [`a7f293aab`](https://github.com/Khan/perseus/commit/a7f293aab18fcba056d61f740dd5cdfa8e796c08)]:
    -   @khanacademy/perseus-core@9.0.0
    -   @khanacademy/math-input@25.1.0
    -   @khanacademy/keypad-context@3.0.6
    -   @khanacademy/kmath@2.0.6
    -   @khanacademy/perseus-linter@3.0.6
    -   @khanacademy/perseus-score@5.0.3

## 61.0.0

### Major Changes

-   [#2389](https://github.com/Khan/perseus/pull/2389) [`c922913b6`](https://github.com/Khan/perseus/commit/c922913b6289d34bf0fecb7bef96c0a6be45d8e7) Thanks [@handeyeco](https://github.com/handeyeco)! - make splitPerseusItem take/return PerseusItems instead of PerseusRenderers (also moves generateTestPerseusItem helper)

### Patch Changes

-   [#2382](https://github.com/Khan/perseus/pull/2382) [`d6f3c50bd`](https://github.com/Khan/perseus/commit/d6f3c50bd21bf46f6e28f5949dfb1b16037cc688) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove useless Rubric type uses

*   [#2400](https://github.com/Khan/perseus/pull/2400) [`e47a2229b`](https://github.com/Khan/perseus/commit/e47a2229b5bdd103145a165cd76b261375adac31) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: fix broken Storybook import

-   [#2383](https://github.com/Khan/perseus/pull/2383) [`f938449f9`](https://github.com/Khan/perseus/commit/f938449f94fd7f4b1ed54cf187bdd7dd8d18cff5) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Removing dependency on hubble.js

*   [#2399](https://github.com/Khan/perseus/pull/2399) [`87558715e`](https://github.com/Khan/perseus/commit/87558715e33f9e45436bd48fb1b3401aa7fb26b6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - [Radio] Implement the "new-radio-widget" feature flag to isolate the forthcoming Radio Widget project work

-   [#2396](https://github.com/Khan/perseus/pull/2396) [`154ee9999`](https://github.com/Khan/perseus/commit/154ee999955cb1033072c7ae558810d4cc09e9c5) Thanks [@handeyeco](https://github.com/handeyeco)! - Update the Table widget to allow for rendering answerless data

*   [#2401](https://github.com/Khan/perseus/pull/2401) [`9c9861eda`](https://github.com/Khan/perseus/commit/9c9861edaf6cf954796537d7662cf68d583962d6) Thanks [@nishasy](https://github.com/nishasy)! - [SR][pi ticks] Add a coefficient before pi-based values that start with negative pi

*   Updated dependencies [[`8d63aedb1`](https://github.com/Khan/perseus/commit/8d63aedb1f40dd3afa5213ab4498e9a26592bacf), [`c922913b6`](https://github.com/Khan/perseus/commit/c922913b6289d34bf0fecb7bef96c0a6be45d8e7), [`44eea76df`](https://github.com/Khan/perseus/commit/44eea76df58f89d3e0fa9f101ca1bc4ea93b6188)]:
    -   @khanacademy/perseus-core@8.0.0
    -   @khanacademy/perseus-score@5.0.2
    -   @khanacademy/kas@2.0.2
    -   @khanacademy/keypad-context@3.0.5
    -   @khanacademy/kmath@2.0.5
    -   @khanacademy/math-input@25.0.5
    -   @khanacademy/perseus-linter@3.0.5
    -   @khanacademy/perseus-utils@2.0.1
    -   @khanacademy/pure-markdown@2.0.2
    -   @khanacademy/simple-markdown@2.0.2

## 60.0.2

### Patch Changes

-   [#2392](https://github.com/Khan/perseus/pull/2392) [`ea8398c3e`](https://github.com/Khan/perseus/commit/ea8398c3ea726318b2076643c2a9ee31d43f1e0f) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update APIOptions flags type to make it more explicit to Perseus

## 60.0.1

### Patch Changes

-   [#2386](https://github.com/Khan/perseus/pull/2386) [`1ee46bdef`](https://github.com/Khan/perseus/commit/1ee46bdef3347198d2d2b2ce548708816aa7705f) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Add flags in APIOption, this will be used for feature flags that can be passed from consuming application.

-   Updated dependencies [[`1ee46bdef`](https://github.com/Khan/perseus/commit/1ee46bdef3347198d2d2b2ce548708816aa7705f)]:
    -   @khanacademy/perseus-core@7.1.1
    -   @khanacademy/keypad-context@3.0.4
    -   @khanacademy/kmath@2.0.4
    -   @khanacademy/math-input@25.0.4
    -   @khanacademy/perseus-linter@3.0.4
    -   @khanacademy/perseus-score@5.0.1

## 60.0.0

### Major Changes

-   [#2373](https://github.com/Khan/perseus/pull/2373) [`86ea32b0c`](https://github.com/Khan/perseus/commit/86ea32b0c4ad32a921f1c81661cc218cfd41d77a) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - No longer export 'mediaQueries' object (it is internal-only)

### Minor Changes

-   [#2366](https://github.com/Khan/perseus/pull/2366) [`5ac42d16c`](https://github.com/Khan/perseus/commit/5ac42d16c86fe062630cdec518a3dbdc109e0f17) Thanks [@Myranae](https://github.com/Myranae)! - Update Categorizer widget to render with answerless data. Adds tests and stories for answerless rendering.

### Patch Changes

-   Updated dependencies [[`99c215ae4`](https://github.com/Khan/perseus/commit/99c215ae46e2995b6727a4e8f2083bfbb1ef59b3), [`4ac22bdad`](https://github.com/Khan/perseus/commit/4ac22bdadcdad844ed9964485ef727de53c6dfa7), [`ab80b4b12`](https://github.com/Khan/perseus/commit/ab80b4b12ad5107ac75f9b6f6c6ab125b2d65735), [`5ac42d16c`](https://github.com/Khan/perseus/commit/5ac42d16c86fe062630cdec518a3dbdc109e0f17), [`ccce206f2`](https://github.com/Khan/perseus/commit/ccce206f212451579be047f801d2ccb6a198c207)]:
    -   @khanacademy/perseus-core@7.1.0
    -   @khanacademy/perseus-score@5.0.0
    -   @khanacademy/math-input@25.0.3
    -   @khanacademy/keypad-context@3.0.3
    -   @khanacademy/kmath@2.0.3
    -   @khanacademy/perseus-linter@3.0.3

## 59.1.1

### Patch Changes

-   Updated dependencies [[`91ac603f9`](https://github.com/Khan/perseus/commit/91ac603f98289b11458f51eeb77af515daab5dbb), [`3cdf61b09`](https://github.com/Khan/perseus/commit/3cdf61b091393f6728dfdb8a460c6dd2f4909daa)]:
    -   @khanacademy/perseus-score@4.1.0
    -   @khanacademy/perseus-core@7.0.2
    -   @khanacademy/keypad-context@3.0.2
    -   @khanacademy/kmath@2.0.2
    -   @khanacademy/math-input@25.0.2
    -   @khanacademy/perseus-linter@3.0.2

## 59.1.0

### Minor Changes

-   [#2329](https://github.com/Khan/perseus/pull/2329) [`e03cfbbdd`](https://github.com/Khan/perseus/commit/e03cfbbddf33922959c0a984d13b5e304fa66375) Thanks [@Myranae](https://github.com/Myranae)! - Update and add stories where Dropdown, Interactive Graph, Numeric Input, Expression, and Radio widgets render using answerless data

### Patch Changes

-   [#2299](https://github.com/Khan/perseus/pull/2299) [`865844cf8`](https://github.com/Khan/perseus/commit/865844cf86f20babe8f4425c366811992d7ab0c6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure Interactive Graph Axis Labels are clamped by graph dimensions

*   [#2337](https://github.com/Khan/perseus/pull/2337) [`fd3a520c9`](https://github.com/Khan/perseus/commit/fd3a520c93410ae9b2af801714a289f1722e8e8e) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix MathInput bottom padding to make it consistent with our styling

-   [#2344](https://github.com/Khan/perseus/pull/2344) [`140fe6563`](https://github.com/Khan/perseus/commit/140fe6563dd885c92a424b9bae81acb6a8a39582) Thanks [@marcysutton](https://github.com/marcysutton)! - Remove unnecessary bolted-on role=combobox from Dropdown widget that is already part of WB Dropdown

*   [#2357](https://github.com/Khan/perseus/pull/2357) [`01746d3f3`](https://github.com/Khan/perseus/commit/01746d3f3e29a48af69c3f01505c61cd10706be0) Thanks [@jandrade](https://github.com/jandrade)! - Update IconButton instances to match new WB changes (IconButton styles, actionType)

-   [#2334](https://github.com/Khan/perseus/pull/2334) [`6c5a0121d`](https://github.com/Khan/perseus/commit/6c5a0121dae2f0452baccc30401888379b5def95) Thanks [@handeyeco](https://github.com/handeyeco)! - Add Eslint rule "@typescript-eslint/no-restricted-imports" to help prevent circular dependencies

-   Updated dependencies [[`fd3a520c9`](https://github.com/Khan/perseus/commit/fd3a520c93410ae9b2af801714a289f1722e8e8e), [`6c5a0121d`](https://github.com/Khan/perseus/commit/6c5a0121dae2f0452baccc30401888379b5def95)]:
    -   @khanacademy/math-input@25.0.1
    -   @khanacademy/kas@2.0.1
    -   @khanacademy/keypad-context@3.0.1
    -   @khanacademy/kmath@2.0.1
    -   @khanacademy/perseus-core@7.0.1
    -   @khanacademy/perseus-linter@3.0.1
    -   @khanacademy/perseus-score@4.0.2
    -   @khanacademy/perseus-utils@2.0.1
    -   @khanacademy/pure-markdown@2.0.1
    -   @khanacademy/simple-markdown@2.0.1

## 59.0.1

### Patch Changes

-   [#2341](https://github.com/Khan/perseus/pull/2341) [`05d3c998d`](https://github.com/Khan/perseus/commit/05d3c998d3f01b1f33ea6213bda8dd02cf5c25a6) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: each vs forEach in answer-types causing issues with fractions in the editor

-   Updated dependencies [[`05d3c998d`](https://github.com/Khan/perseus/commit/05d3c998d3f01b1f33ea6213bda8dd02cf5c25a6)]:
    -   @khanacademy/perseus-score@4.0.1

## 59.0.0

### Major Changes

-   [#2339](https://github.com/Khan/perseus/pull/2339) [`ef5fea555`](https://github.com/Khan/perseus/commit/ef5fea5551230f49af5b31705e84b23493f76883) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Revert move to ESM-only packages (package again ships with CJS and ESM builds)

### Patch Changes

-   Updated dependencies [[`ef5fea555`](https://github.com/Khan/perseus/commit/ef5fea5551230f49af5b31705e84b23493f76883)]:
    -   @khanacademy/kas@2.0.0
    -   @khanacademy/keypad-context@3.0.0
    -   @khanacademy/kmath@2.0.0
    -   @khanacademy/math-input@25.0.0
    -   @khanacademy/perseus-core@7.0.0
    -   @khanacademy/perseus-linter@3.0.0
    -   @khanacademy/perseus-score@4.0.0
    -   @khanacademy/perseus-utils@2.0.0
    -   @khanacademy/pure-markdown@2.0.0
    -   @khanacademy/simple-markdown@2.0.0

## 58.0.0

### Major Changes

-   [#2331](https://github.com/Khan/perseus/pull/2331) [`c2e33e522`](https://github.com/Khan/perseus/commit/c2e33e52291d6379799754e27c5d33b02ff4b1fa) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove CJS output from package (package is now ESM only)

### Patch Changes

-   [#2306](https://github.com/Khan/perseus/pull/2306) [`87b129dbf`](https://github.com/Khan/perseus/commit/87b129dbf47c807b2be1fab7a18fa2e4a7984529) Thanks [@tatianasnook](https://github.com/tatianasnook)! - Added the @typescript-eslint/strict-boolean-expressions rule to enforce explicit boolean expressions for numbers. Disabled strict-boolean-expressions errors using inline eslint-disable comments where the rule was triggered.

*   [#2323](https://github.com/Khan/perseus/pull/2323) [`745b6337c`](https://github.com/Khan/perseus/commit/745b6337cad2aa6bbc16efaf2b66e6aef227e6db) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Hide axis labels from screen readers

-   [#2336](https://github.com/Khan/perseus/pull/2336) [`3bfa609b9`](https://github.com/Khan/perseus/commit/3bfa609b9131c477b16fdd00f32f52b638357e7b) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix Grapher Widget so that static graphs without asymptotes load correctly.

-   Updated dependencies [[`c2e33e522`](https://github.com/Khan/perseus/commit/c2e33e52291d6379799754e27c5d33b02ff4b1fa)]:
    -   @khanacademy/kas@1.0.0
    -   @khanacademy/keypad-context@2.0.0
    -   @khanacademy/kmath@1.0.0
    -   @khanacademy/math-input@24.0.0
    -   @khanacademy/perseus-core@6.0.0
    -   @khanacademy/perseus-linter@2.0.0
    -   @khanacademy/perseus-score@3.0.0
    -   @khanacademy/perseus-utils@1.0.0
    -   @khanacademy/pure-markdown@1.0.0
    -   @khanacademy/simple-markdown@1.0.0

## 57.2.2

### Patch Changes

-   [#2296](https://github.com/Khan/perseus/pull/2296) [`7b76274f0`](https://github.com/Khan/perseus/commit/7b76274f0bd362d0f2df3e45f47ecc3545ecfdd0) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix expression widget styling issues. Close button focus outline is now visible, backspace button styling is now consistent with other buttons, and adjusted the popover padding.

*   [#2301](https://github.com/Khan/perseus/pull/2301) [`11a3b8b24`](https://github.com/Khan/perseus/commit/11a3b8b24aa05fa9774bbb8ef1c73a249f368a9e) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix number line input outline to meet accessible contrast standards

-   [#2328](https://github.com/Khan/perseus/pull/2328) [`5b6e9df5b`](https://github.com/Khan/perseus/commit/5b6e9df5b6bcacf7646475ff7884415b815f68c5) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix import of internal items to use relative paths instead of the package name

*   [#2326](https://github.com/Khan/perseus/pull/2326) [`2e26c0872`](https://github.com/Khan/perseus/commit/2e26c087224d620c3a8babcbfe4832e75b5e0269) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Remove instructions for static graphs, mark interactive elements as disabled

-   [#2324](https://github.com/Khan/perseus/pull/2324) [`7a60db8e8`](https://github.com/Khan/perseus/commit/7a60db8e8d61119930dda0a80118c4b99b183a60) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Adding roles to the Image Widget to help improve A11Y.

*   [#2322](https://github.com/Khan/perseus/pull/2322) [`4bd882b43`](https://github.com/Khan/perseus/commit/4bd882b43b15d9d3d5ca850f5148eba57c7dca59) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change how version injection code is shared/bundled

*   Updated dependencies [[`7b76274f0`](https://github.com/Khan/perseus/commit/7b76274f0bd362d0f2df3e45f47ecc3545ecfdd0), [`5b6e9df5b`](https://github.com/Khan/perseus/commit/5b6e9df5b6bcacf7646475ff7884415b815f68c5), [`ca06cb806`](https://github.com/Khan/perseus/commit/ca06cb80686b8b414766d9b1d91a48fa4b71994c), [`4bd882b43`](https://github.com/Khan/perseus/commit/4bd882b43b15d9d3d5ca850f5148eba57c7dca59)]:
    -   @khanacademy/math-input@23.0.6
    -   @khanacademy/kmath@0.4.7
    -   @khanacademy/perseus-core@5.4.2
    -   @khanacademy/perseus-score@2.3.7
    -   @khanacademy/kas@0.5.1
    -   @khanacademy/keypad-context@1.1.7
    -   @khanacademy/perseus-linter@1.3.7
    -   @khanacademy/perseus-utils@0.0.2
    -   @khanacademy/pure-markdown@0.4.1
    -   @khanacademy/simple-markdown@0.14.1

## 57.2.1

### Patch Changes

-   [#2289](https://github.com/Khan/perseus/pull/2289) [`87420d7d3`](https://github.com/Khan/perseus/commit/87420d7d3aa1285a29c9f0c94fcead9ec4ae657d) Thanks [@handeyeco](https://github.com/handeyeco)! - Update ServerItemRendererWithDebugUI to optionally use answerless data for rendering

*   [#2313](https://github.com/Khan/perseus/pull/2313) [`3b0b1c700`](https://github.com/Khan/perseus/commit/3b0b1c70006d2574004141bffbafbbfcd528e76f) Thanks [@nishasy](https://github.com/nishasy)! - [LX] Stop locked functions from memory leaking

*   Updated dependencies [[`1b5f51415`](https://github.com/Khan/perseus/commit/1b5f514159c25fd0eb760cb6d20cab62a813cca4), [`c170c1d3c`](https://github.com/Khan/perseus/commit/c170c1d3c59e67e382d132aa7058260f876121fc), [`4c0b317c3`](https://github.com/Khan/perseus/commit/4c0b317c357ac06277a58e5d6ae83dc4dfa04189), [`335940746`](https://github.com/Khan/perseus/commit/3359407467fe5d36b4c5600da29c4ce623a2ef28)]:
    -   @khanacademy/perseus-core@5.4.1
    -   @khanacademy/perseus-score@2.3.6
    -   @khanacademy/keypad-context@1.1.6
    -   @khanacademy/kmath@0.4.6
    -   @khanacademy/math-input@23.0.5
    -   @khanacademy/perseus-linter@1.3.6

## 57.2.0

### Minor Changes

-   [#2316](https://github.com/Khan/perseus/pull/2316) [`3c8ff9936`](https://github.com/Khan/perseus/commit/3c8ff993615a7224a18250f4a7e96a55ab5c724d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add new labelLocation value for Interactive Graphs

### Patch Changes

-   Updated dependencies [[`3c8ff9936`](https://github.com/Khan/perseus/commit/3c8ff993615a7224a18250f4a7e96a55ab5c724d)]:
    -   @khanacademy/perseus-core@5.4.0
    -   @khanacademy/keypad-context@1.1.5
    -   @khanacademy/kmath@0.4.5
    -   @khanacademy/math-input@23.0.4
    -   @khanacademy/perseus-linter@1.3.5
    -   @khanacademy/perseus-score@2.3.5

## 57.1.0

### Minor Changes

-   [#2314](https://github.com/Khan/perseus/pull/2314) [`48bc498f8`](https://github.com/Khan/perseus/commit/48bc498f88f98e817ea426924cbc0b016e5802b9) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Revert labelLocation

### Patch Changes

-   Updated dependencies [[`48bc498f8`](https://github.com/Khan/perseus/commit/48bc498f88f98e817ea426924cbc0b016e5802b9)]:
    -   @khanacademy/perseus-core@5.3.0
    -   @khanacademy/keypad-context@1.1.4
    -   @khanacademy/kmath@0.4.4
    -   @khanacademy/math-input@23.0.3
    -   @khanacademy/perseus-linter@1.3.4
    -   @khanacademy/perseus-score@2.3.4

## 57.0.1

### Patch Changes

-   [#2309](https://github.com/Khan/perseus/pull/2309) [`7be7a42d6`](https://github.com/Khan/perseus/commit/7be7a42d6c86c5aa45e0419162c2a6f2c0426fc8) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Update graph elements so their aria-describedby is read in non-Chrome browsers

*   [#2257](https://github.com/Khan/perseus/pull/2257) [`1e67022c9`](https://github.com/Khan/perseus/commit/1e67022c9782c78b5beb59bb750014b52741d337) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Allow using control + shift + arrow keys for NVDA

## 57.0.0

### Major Changes

-   [#2303](https://github.com/Khan/perseus/pull/2303) [`5e7a6084c`](https://github.com/Khan/perseus/commit/5e7a6084ca141db5c908da2c4b2ffd959e7c5683) Thanks [@benchristel](https://github.com/benchristel)! - Drop support for using KaTeX as a math renderer. You may encounter styling issues or TeX syntax errors if you try to implement `PerseusDependencies.TeX` using KaTeX.

### Minor Changes

-   [#2284](https://github.com/Khan/perseus/pull/2284) [`0d5ab0b2e`](https://github.com/Khan/perseus/commit/0d5ab0b2e5d079b8ac805077a2abad6bc5b2132d) Thanks [@nishasy](https://github.com/nishasy)! - Add new labelLocation value for Interactive Graphs

*   [#875](https://github.com/Khan/perseus/pull/875) [`9737eb497`](https://github.com/Khan/perseus/commit/9737eb497861dd2283eb24e39eb9771a07391aa5) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove deprecated khan-exercise.css

-   [#2305](https://github.com/Khan/perseus/pull/2305) [`af6d89007`](https://github.com/Khan/perseus/commit/af6d890076adb186c6ba237a2d766b99e3eb75ff) Thanks [@Myranae](https://github.com/Myranae)! - Add a story for Dropdown that uses answerless data

### Patch Changes

-   [#2307](https://github.com/Khan/perseus/pull/2307) [`dd7b13a78`](https://github.com/Khan/perseus/commit/dd7b13a7881738e2a85d253f25b04243caf2b9a4) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Revert SSS temporarily for Radio to ensure Multiselect + Random answer correctness is accurate

-   Updated dependencies [[`0d5ab0b2e`](https://github.com/Khan/perseus/commit/0d5ab0b2e5d079b8ac805077a2abad6bc5b2132d), [`fea65eaf1`](https://github.com/Khan/perseus/commit/fea65eaf12918e7e1b1e893bea80549e69313ce2)]:
    -   @khanacademy/perseus-core@5.2.0
    -   @khanacademy/keypad-context@1.1.3
    -   @khanacademy/kmath@0.4.3
    -   @khanacademy/math-input@23.0.2
    -   @khanacademy/perseus-linter@1.3.3
    -   @khanacademy/perseus-score@2.3.3

## 56.2.0

### Minor Changes

-   [#2293](https://github.com/Khan/perseus/pull/2293) [`91e30c02c`](https://github.com/Khan/perseus/commit/91e30c02c15ddc7c811b658bdb052172739a690a) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Deprecate usage of PerseusErrorOccurred event logging in favor of PerseusErrorOccurredTI events.

### Patch Changes

-   [#2294](https://github.com/Khan/perseus/pull/2294) [`254fa3605`](https://github.com/Khan/perseus/commit/254fa360518ffd78cd26a0fb47fec2d53d9db948) Thanks [@nishasy](https://github.com/nishasy)! - [Polygon] Show right angle markers when showAngles is on

-   Updated dependencies [[`91e30c02c`](https://github.com/Khan/perseus/commit/91e30c02c15ddc7c811b658bdb052172739a690a), [`59b932619`](https://github.com/Khan/perseus/commit/59b93261916bb3583ee84396693d84fe796aa5d4)]:
    -   @khanacademy/perseus-core@5.1.0
    -   @khanacademy/math-input@23.0.1
    -   @khanacademy/keypad-context@1.1.2
    -   @khanacademy/kmath@0.4.2
    -   @khanacademy/perseus-linter@1.3.2
    -   @khanacademy/perseus-score@2.3.2

## 56.1.0

### Minor Changes

-   [#2288](https://github.com/Khan/perseus/pull/2288) [`7ef0dae77`](https://github.com/Khan/perseus/commit/7ef0dae779e5c8aaed6b21e86cba5baee8c0be86) Thanks [@nishasy](https://github.com/nishasy)! - Mark Interactive Graph Widget as accessible. (Content authors are no longer blocked from checking/unchecking the "Requires screen or mouse?" checkbox.)

### Patch Changes

-   [#2291](https://github.com/Khan/perseus/pull/2291) [`e87914dcd`](https://github.com/Khan/perseus/commit/e87914dcd2fc83b30053adbe064945d46ddb11e4) Thanks [@handeyeco](https://github.com/handeyeco)! - Update snapshots as a result of bumping Wonder Blocks

*   [#2283](https://github.com/Khan/perseus/pull/2283) [`0438f6331`](https://github.com/Khan/perseus/commit/0438f6331c06e026f815d4087f76fe77acafa312) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bugfix to ensure that the Interactive Graph Editor updates the Polygon start coords if the number of sides change.

-   [#2287](https://github.com/Khan/perseus/pull/2287) [`9b4c1942e`](https://github.com/Khan/perseus/commit/9b4c1942eeaadf6d3a201f516574c4597dfcbb3c) Thanks [@nishasy](https://github.com/nishasy)! - [LX] Make static graphs' interactive elements visually disabled

*   [#2282](https://github.com/Khan/perseus/pull/2282) [`5226f43a9`](https://github.com/Khan/perseus/commit/5226f43a9785e2c7acb52b76e15f58384d313a34) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure that dragging a point also moves the focus for Interactive Graph

-   [#2281](https://github.com/Khan/perseus/pull/2281) [`015aace83`](https://github.com/Khan/perseus/commit/015aace83f6b125b8d02fa7f01dde47f071c44e9) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Improving the angle snapping behavior for keyboard users in polygon examples.

*   [#2277](https://github.com/Khan/perseus/pull/2277) [`88e4e905d`](https://github.com/Khan/perseus/commit/88e4e905d2a94134fd2390a55360281a29229fb5) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Hide individual visual components of interactive graph elements

## 56.0.0

### Major Changes

-   [#2233](https://github.com/Khan/perseus/pull/2233) [`a0aee41b6`](https://github.com/Khan/perseus/commit/a0aee41b69d4288ef165416cea293100d037ce5f) Thanks [@handeyeco](https://github.com/handeyeco)! - RadioWidget v2 in support of answerless Radio

### Patch Changes

-   [#2279](https://github.com/Khan/perseus/pull/2279) [`e02cc4109`](https://github.com/Khan/perseus/commit/e02cc4109a98d8d04054d7f4aae7931089facdda) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Tweak strings for Segment and Angle graphs

*   [#2270](https://github.com/Khan/perseus/pull/2270) [`941343ee3`](https://github.com/Khan/perseus/commit/941343ee3e3e88c2c4babb3040bfb2a73c64bf66) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing side snapping within polygons to be keyboard accessible.

-   [#2226](https://github.com/Khan/perseus/pull/2226) [`909148cdc`](https://github.com/Khan/perseus/commit/909148cdccabb3f0a2156587ea1e870bae910f8d) Thanks [@handeyeco](https://github.com/handeyeco)! - Answerless Expression: Expression can render and is interactive with answerless data

-   Updated dependencies [[`a0aee41b6`](https://github.com/Khan/perseus/commit/a0aee41b69d4288ef165416cea293100d037ce5f), [`909148cdc`](https://github.com/Khan/perseus/commit/909148cdccabb3f0a2156587ea1e870bae910f8d)]:
    -   @khanacademy/perseus-core@5.0.0
    -   @khanacademy/math-input@23.0.0
    -   @khanacademy/keypad-context@1.1.1
    -   @khanacademy/kmath@0.4.1
    -   @khanacademy/perseus-linter@1.3.1
    -   @khanacademy/perseus-score@2.3.1

## 55.0.1

### Patch Changes

-   [#2275](https://github.com/Khan/perseus/pull/2275) [`ad8681004`](https://github.com/Khan/perseus/commit/ad8681004338004a8204983a4192f2c141e691d8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure we can still identify numeric inputs

## 55.0.0

### Major Changes

-   [#2261](https://github.com/Khan/perseus/pull/2261) [`5de2e740b`](https://github.com/Khan/perseus/commit/5de2e740b35d69fc0059af5dbb74bd894986e124) Thanks [@handeyeco](https://github.com/handeyeco)! - Make NumericInput interactive without answer data

### Minor Changes

-   [#2202](https://github.com/Khan/perseus/pull/2202) [`c7f6f63c8`](https://github.com/Khan/perseus/commit/c7f6f63c845566d99dae6df604426e5fb14a7e85) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Tooling:

    -   Switching to `pnpm`.

*   [#2209](https://github.com/Khan/perseus/pull/2209) [`bd8a3b9d5`](https://github.com/Khan/perseus/commit/bd8a3b9d59ddbe71417d4c6b821503ab79c20830) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Update Input with Examples to use Wonderblocks Tooltip

-   [#2209](https://github.com/Khan/perseus/pull/2209) [`d1d5a8247`](https://github.com/Khan/perseus/commit/d1d5a824766c6924249b00549128e8c57a960e77) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Modernization and Migration of InputWithExamples to NumericInput folder

*   [#2209](https://github.com/Khan/perseus/pull/2209) [`c0149a1b9`](https://github.com/Khan/perseus/commit/c0149a1b9f9d917f0f9b98dd6d61414e9bb7d895) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Refactoring Numeric Input helper functions to remove underscore, improve documentation, and add tests.

-   [#2264](https://github.com/Khan/perseus/pull/2264) [`4eb9fe04a`](https://github.com/Khan/perseus/commit/4eb9fe04ab490799225569c9c64b84a1da92a5df) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure that keyboard users can move points across invalid locations for all graphs.

*   [#2209](https://github.com/Khan/perseus/pull/2209) [`d1b655095`](https://github.com/Khan/perseus/commit/d1b65509552a64d95766dc6252215842e758d7f8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Refactoring Numeric Input to move UI-logic to functional component.

### Patch Changes

-   [#2263](https://github.com/Khan/perseus/pull/2263) [`4dde99856`](https://github.com/Khan/perseus/commit/4dde998569bceb6931619777fb6f8ba6e7d17cea) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Update protractor to new SVG

*   [#2209](https://github.com/Khan/perseus/pull/2209) [`4a75e6d42`](https://github.com/Khan/perseus/commit/4a75e6d42eeb4a819c6b52b5c9d5ad6f04e04c2a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing changes that did not migrate automatically while rebasing feature branch.

-   [#2209](https://github.com/Khan/perseus/pull/2209) [`e797a6a25`](https://github.com/Khan/perseus/commit/e797a6a2509326920ba28b14f128a54fcdd065b9) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Update aria label for whe ncontent creators do not provide one

*   [#2252](https://github.com/Khan/perseus/pull/2252) [`e7ad604af`](https://github.com/Khan/perseus/commit/e7ad604afce45feab7d268582ec6db41d6ab5e06) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Update Linear System strings

-   [#2209](https://github.com/Khan/perseus/pull/2209) [`913551712`](https://github.com/Khan/perseus/commit/913551712b2ee90ace89ac2df8ed6b60c135fe28) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure Numeric Input Tooltips display under the input.

*   [#2251](https://github.com/Khan/perseus/pull/2251) [`e5d17bbf2`](https://github.com/Khan/perseus/commit/e5d17bbf2bb14441dcfd5f412d0826e3a78078f2) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Update Linear strings

-   [#2259](https://github.com/Khan/perseus/pull/2259) [`a90cf7901`](https://github.com/Khan/perseus/commit/a90cf790159fefbee41437f20ac9a403a06f148f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor change to how each package embeds it's package version in itself (slightly larger bundle size)

*   [#2268](https://github.com/Khan/perseus/pull/2268) [`9d01457fc`](https://github.com/Khan/perseus/commit/9d01457fcb882ce3df555e3c7f733f94b02d0b6c) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Minor dev improvements for Numeric Input after Refactor changes.

-   [#2254](https://github.com/Khan/perseus/pull/2254) [`56b4ee61b`](https://github.com/Khan/perseus/commit/56b4ee61b064603fdbeb4577851fe142d881e245) Thanks [@benchristel](https://github.com/benchristel)! - Internal: test that Interactive Graph widgets can render with answerless data

*   [#2253](https://github.com/Khan/perseus/pull/2253) [`24e2b4e45`](https://github.com/Khan/perseus/commit/24e2b4e45af4a7ef7657f99be5d1b07516d2ee0f) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Update sinusoid strings

-   [#2209](https://github.com/Khan/perseus/pull/2209) [`926d42c99`](https://github.com/Khan/perseus/commit/926d42c990903583b36c4e9c5a72a2c80c85ac16) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fix to ensure that Numeric Examples only show for correct answers.

*   [#2231](https://github.com/Khan/perseus/pull/2231) [`08409c6c9`](https://github.com/Khan/perseus/commit/08409c6c9eea1d19212d332acb056c5ef4971419) Thanks [@handeyeco](https://github.com/handeyeco)! - Add tests for answerless Dropdown support

-   [#2209](https://github.com/Khan/perseus/pull/2209) [`b9f5f97a8`](https://github.com/Khan/perseus/commit/b9f5f97a8a1bf9c0509c84e829dce7a8c7a9d2da) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Cleanup of Numeric Input stories

*   [#2250](https://github.com/Khan/perseus/pull/2250) [`f6795c2e4`](https://github.com/Khan/perseus/commit/f6795c2e4b7fd639bb2df3fb9f123adb65659fb8) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Update Circle strings

-   [#2241](https://github.com/Khan/perseus/pull/2241) [`a0c897d74`](https://github.com/Khan/perseus/commit/a0c897d7406318e5492466a244b8d436b62d354d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Update tests and fix snapshots from feature branch rebase

-   Updated dependencies [[`90034a875`](https://github.com/Khan/perseus/commit/90034a8754ab735ec84d959916b62a69d39efc2a), [`dcf9017d9`](https://github.com/Khan/perseus/commit/dcf9017d9917e0f877677b010a905e477081b15f), [`e7ad604af`](https://github.com/Khan/perseus/commit/e7ad604afce45feab7d268582ec6db41d6ab5e06), [`c7f6f63c8`](https://github.com/Khan/perseus/commit/c7f6f63c845566d99dae6df604426e5fb14a7e85), [`b71154170`](https://github.com/Khan/perseus/commit/b711541701ec10ccb506d0f9cbafac4a1c7c4cc1), [`a90cf7901`](https://github.com/Khan/perseus/commit/a90cf790159fefbee41437f20ac9a403a06f148f), [`e797a6a25`](https://github.com/Khan/perseus/commit/e797a6a2509326920ba28b14f128a54fcdd065b9), [`9d01457fc`](https://github.com/Khan/perseus/commit/9d01457fcb882ce3df555e3c7f733f94b02d0b6c), [`56b4ee61b`](https://github.com/Khan/perseus/commit/56b4ee61b064603fdbeb4577851fe142d881e245), [`da01542f2`](https://github.com/Khan/perseus/commit/da01542f2f9676f6d99fa930244ab6b21830a2f2), [`5de2e740b`](https://github.com/Khan/perseus/commit/5de2e740b35d69fc0059af5dbb74bd894986e124), [`458d3ed60`](https://github.com/Khan/perseus/commit/458d3ed600be91dd75a30a80bfac1fbd87c60bcd), [`ee91b7063`](https://github.com/Khan/perseus/commit/ee91b7063982530274e3cc736b3e78ad9fae43cf), [`20a08315b`](https://github.com/Khan/perseus/commit/20a08315b288244357b8a2526f87c2c5014f2fa6), [`d1d5a8247`](https://github.com/Khan/perseus/commit/d1d5a824766c6924249b00549128e8c57a960e77), [`381842745`](https://github.com/Khan/perseus/commit/3818427456a2ffca56481adbdafa01fee40e83c0), [`c0149a1b9`](https://github.com/Khan/perseus/commit/c0149a1b9f9d917f0f9b98dd6d61414e9bb7d895), [`08409c6c9`](https://github.com/Khan/perseus/commit/08409c6c9eea1d19212d332acb056c5ef4971419), [`d1b655095`](https://github.com/Khan/perseus/commit/d1b65509552a64d95766dc6252215842e758d7f8)]:
    -   @khanacademy/perseus-core@4.0.0
    -   @khanacademy/perseus-score@2.3.0
    -   @khanacademy/kmath@0.4.0
    -   @khanacademy/kas@0.5.0
    -   @khanacademy/keypad-context@1.1.0
    -   @khanacademy/math-input@22.3.0
    -   @khanacademy/perseus-linter@1.3.0
    -   @khanacademy/pure-markdown@0.4.0
    -   @khanacademy/simple-markdown@0.14.0

## 54.1.0

### Minor Changes

-   [#2242](https://github.com/Khan/perseus/pull/2242) [`e187c6b67`](https://github.com/Khan/perseus/commit/e187c6b67cb4d83e42907527acfe6562346e92d8) Thanks [@benchristel](https://github.com/benchristel)! - Deprecate the `metadata` field in renderer, hint, and Group widget data schemas.

*   [#2156](https://github.com/Khan/perseus/pull/2156) [`cbd5a6528`](https://github.com/Khan/perseus/commit/cbd5a652818554aa368bcddb0381d4716bc7a8ba) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Matcher widget

### Patch Changes

-   [#2215](https://github.com/Khan/perseus/pull/2215) [`62ed407b8`](https://github.com/Khan/perseus/commit/62ed407b8647472f955467b8ce64261182bb8b59) Thanks [@Myranae](https://github.com/Myranae)! - Update Sorter's public widget option function to use Math.random and shuffle

-   Updated dependencies [[`bae77a63c`](https://github.com/Khan/perseus/commit/bae77a63c80c18cdf1f0d6abc631b0dae3b579ba), [`e63f83d0d`](https://github.com/Khan/perseus/commit/e63f83d0d89fd5b8e7aee3ab7248bcb19ec9be8a), [`e187c6b67`](https://github.com/Khan/perseus/commit/e187c6b67cb4d83e42907527acfe6562346e92d8), [`62ed407b8`](https://github.com/Khan/perseus/commit/62ed407b8647472f955467b8ce64261182bb8b59), [`cbd5a6528`](https://github.com/Khan/perseus/commit/cbd5a652818554aa368bcddb0381d4716bc7a8ba)]:
    -   @khanacademy/perseus-linter@1.2.18
    -   @khanacademy/perseus-core@3.7.0
    -   @khanacademy/kas@0.4.16
    -   @khanacademy/keypad-context@1.0.19
    -   @khanacademy/kmath@0.3.5
    -   @khanacademy/math-input@22.2.6
    -   @khanacademy/perseus-score@2.2.2
    -   @khanacademy/pure-markdown@0.3.27
    -   @khanacademy/simple-markdown@0.13.20

## 54.0.0

### Major Changes

-   [#2234](https://github.com/Khan/perseus/pull/2234) [`1ade12c18`](https://github.com/Khan/perseus/commit/1ade12c184ba9ef657a7c7d53b81da70fe85de31) Thanks [@handeyeco](https://github.com/handeyeco)! - Move splitters into perseus-core, add splitPerseusItem

### Minor Changes

-   [#2228](https://github.com/Khan/perseus/pull/2228) [`edd34241e`](https://github.com/Khan/perseus/commit/edd34241ea54bab011a7b66789c115850e2ae7a4) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Remove legacy graph

*   [#2238](https://github.com/Khan/perseus/pull/2238) [`8e4cb7f53`](https://github.com/Khan/perseus/commit/8e4cb7f53efafed365ca5fa321dad14cb5ce2d30) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bugfixes to ensure that focus is handled correctly on unlimited point/polygon graphs.

### Patch Changes

-   [#2223](https://github.com/Khan/perseus/pull/2223) [`f8a4becb0`](https://github.com/Khan/perseus/commit/f8a4becb03c543b034cc47d91d3335078bce76c0) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Bugfix] Interactive Graph crashes in editor when setting domain for locked function

*   [#2201](https://github.com/Khan/perseus/pull/2201) [`91cede41f`](https://github.com/Khan/perseus/commit/91cede41fa6ef2744709e82d651d9bf3ba4c928a) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Refactor - Update graphs to pass in i18n context

-   [#2230](https://github.com/Khan/perseus/pull/2230) [`5fd3aa351`](https://github.com/Khan/perseus/commit/5fd3aa35123d1bcbc64dd8b63c914396a1ad9f06) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Add screen reader support for pi-based numbers

*   [#2224](https://github.com/Khan/perseus/pull/2224) [`639eb089d`](https://github.com/Khan/perseus/commit/639eb089d120b01bd9cb87b5d1e0ba2b34772846) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Add minimal instructions for how to interact with graph

-   [#2205](https://github.com/Khan/perseus/pull/2205) [`ae29e2b2f`](https://github.com/Khan/perseus/commit/ae29e2b2fd3b4ec9533b3a1845d2ca94d05d4ed7) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating perseus analytics and events for better metrics.

*   [#2232](https://github.com/Khan/perseus/pull/2232) [`dc9989893`](https://github.com/Khan/perseus/commit/dc9989893a58b9ca758554606ada51441e0190fa) Thanks [@beaesguerra](https://github.com/beaesguerra)! - Tooling: Enabled jsx-a11y lint rules and disabled existing errors that were found

-   [#2229](https://github.com/Khan/perseus/pull/2229) [`91cd0c937`](https://github.com/Khan/perseus/commit/91cd0c9370447b9f8ffb4ae32c957649a3709ba9) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Sinusoid - add screen reader support

*   [#2236](https://github.com/Khan/perseus/pull/2236) [`df75123e5`](https://github.com/Khan/perseus/commit/df75123e59f0423b807a101d054a7a297e316d1c) Thanks [@nishasy](https://github.com/nishasy)! - [LX] Add hairlines when Circle center has focus

-   [#2243](https://github.com/Khan/perseus/pull/2243) [`43005350f`](https://github.com/Khan/perseus/commit/43005350f5dfb4f4a00badb442e2cfb8dca18014) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Angle - Update strings to reflect changes to SRUX specs

*   [#2245](https://github.com/Khan/perseus/pull/2245) [`037aaa2f4`](https://github.com/Khan/perseus/commit/037aaa2f486802926abbe4e754fef5e329c9526b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - fixing bug in getWidgetSubTypeByWidgetId function.

-   [#2213](https://github.com/Khan/perseus/pull/2213) [`db9bc4fb6`](https://github.com/Khan/perseus/commit/db9bc4fb6b3929b6f727fc5b549a20d997b2a00a) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Angle - Add the "interactive elements" overall graph description

*   [#2212](https://github.com/Khan/perseus/pull/2212) [`3ec6ec179`](https://github.com/Khan/perseus/commit/3ec6ec1799b9dec7f8e8a5ae025abcfc3a068822) Thanks [@nishasy](https://github.com/nishasy)! - [LX] Add hairlines when point has focus

-   [#2235](https://github.com/Khan/perseus/pull/2235) [`ab2041897`](https://github.com/Khan/perseus/commit/ab2041897dff393e2e86d4d4a6e5ad278eff17bd) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused code, and export the `ParseFailureDetail` type from `@khanacademy/perseus-core`

*   [#2221](https://github.com/Khan/perseus/pull/2221) [`71329fe35`](https://github.com/Khan/perseus/commit/71329fe353212e92411fdbbea7efd62f70068151) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Add aria-labels for x- and y-axis labels

-   [#2244](https://github.com/Khan/perseus/pull/2244) [`c565e26d4`](https://github.com/Khan/perseus/commit/c565e26d4cb56ec7114beb5a563f82a2993751b6) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Replace string-based function call with switch statement

-   Updated dependencies [[`f8a4becb0`](https://github.com/Khan/perseus/commit/f8a4becb03c543b034cc47d91d3335078bce76c0), [`ae29e2b2f`](https://github.com/Khan/perseus/commit/ae29e2b2fd3b4ec9533b3a1845d2ca94d05d4ed7), [`dc9989893`](https://github.com/Khan/perseus/commit/dc9989893a58b9ca758554606ada51441e0190fa), [`ab2041897`](https://github.com/Khan/perseus/commit/ab2041897dff393e2e86d4d4a6e5ad278eff17bd), [`1ade12c18`](https://github.com/Khan/perseus/commit/1ade12c184ba9ef657a7c7d53b81da70fe85de31), [`ce320b496`](https://github.com/Khan/perseus/commit/ce320b496bdc9580c194f878674773b845bb27b3)]:
    -   @khanacademy/perseus-core@3.6.0
    -   @khanacademy/math-input@22.2.5
    -   @khanacademy/perseus-linter@1.2.17
    -   @khanacademy/perseus-score@2.2.1
    -   @khanacademy/kas@0.4.15
    -   @khanacademy/keypad-context@1.0.18
    -   @khanacademy/kmath@0.3.4
    -   @khanacademy/pure-markdown@0.3.26
    -   @khanacademy/simple-markdown@0.13.19

## 53.1.0

### Minor Changes

-   [#2194](https://github.com/Khan/perseus/pull/2194) [`fd606f43d`](https://github.com/Khan/perseus/commit/fd606f43d7687a15d6dc2cabd0e85fc71b5ed878) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for an interactive graph widget

*   [#2189](https://github.com/Khan/perseus/pull/2189) [`3ba74d173`](https://github.com/Khan/perseus/commit/3ba74d1731ceff13c9794a3aeaf79f1735b5fb86) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for a Table widget

-   [#2200](https://github.com/Khan/perseus/pull/2200) [`47cebd20f`](https://github.com/Khan/perseus/commit/47cebd20fdcf1f47c50f30901f0a1e1654ae4790) Thanks [@nishasy](https://github.com/nishasy)! - [Mafs] Remove mafs flag from Interactive Graph code

*   [#2207](https://github.com/Khan/perseus/pull/2207) [`097176a26`](https://github.com/Khan/perseus/commit/097176a26db7b0c80b3be5e6fe469539f65de0ea) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for a Matrix widget

-   [#2216](https://github.com/Khan/perseus/pull/2216) [`b3c562ac2`](https://github.com/Khan/perseus/commit/b3c562ac2cc6d02c433bf0587379c09a49080795) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Plotter widget

*   [#2198](https://github.com/Khan/perseus/pull/2198) [`649e6b16a`](https://github.com/Khan/perseus/commit/649e6b16ab67fad694cde5473bcfb3abb719a57d) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for a Grapher widget

-   [#2217](https://github.com/Khan/perseus/pull/2217) [`07779783a`](https://github.com/Khan/perseus/commit/07779783ae0e3a19c0c72e95a8eaa0b58a9cc968) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Move coord reverse logic for Angle graphs into scoring logic

*   [#2183](https://github.com/Khan/perseus/pull/2183) [`cac39013b`](https://github.com/Khan/perseus/commit/cac39013bd59a5ef73f151e1170dec83b463f076) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Radio widget

-   [#2188](https://github.com/Khan/perseus/pull/2188) [`163dd67d2`](https://github.com/Khan/perseus/commit/163dd67d2a8e119bc18191816668352e43292da2) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to retrieve public widget options for the IFrame widget

### Patch Changes

-   [#2107](https://github.com/Khan/perseus/pull/2107) [`b44c8cb0a`](https://github.com/Khan/perseus/commit/b44c8cb0a54756b949b208d6fe4470aa23da4e8d) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Storybook] Configure Aphrodite to Not Append !important to Styles
    [Radio] Bugfix - Incorrect choice showing as blue instead of red

*   [#2191](https://github.com/Khan/perseus/pull/2191) [`55317d65e`](https://github.com/Khan/perseus/commit/55317d65e4cd859784aa9bacb7b5a550a54045f1) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Polygon (unlimited) - Add screen reader experience

-   [#2220](https://github.com/Khan/perseus/pull/2220) [`6b8185885`](https://github.com/Khan/perseus/commit/6b8185885dc1836ee736fb52b10394ebf55edaee) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Stop graph from exposing random empty image to screen readers

*   [#2185](https://github.com/Khan/perseus/pull/2185) [`f83a1fb03`](https://github.com/Khan/perseus/commit/f83a1fb03185645d636b102cf15e0366b9cf84b1) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Bugfix] Zoomable content within a collapsed parent not showing when expanded (Mobile only)

-   [#2222](https://github.com/Khan/perseus/pull/2222) [`55be8a775`](https://github.com/Khan/perseus/commit/55be8a7751b92ea5192bc657ecb459a447373659) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updating wonderblocks package versions.

*   [#2173](https://github.com/Khan/perseus/pull/2173) [`10ee67a9c`](https://github.com/Khan/perseus/commit/10ee67a9ce1584b994f50aad007e686ad54d294e) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Polygon - Add screen reader experience

-   [#2196](https://github.com/Khan/perseus/pull/2196) [`b07f2936f`](https://github.com/Khan/perseus/commit/b07f2936fccb94cde5cd34ce258973581611416a) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Segment - fix 2 strings with typos

-   Updated dependencies [[`fd606f43d`](https://github.com/Khan/perseus/commit/fd606f43d7687a15d6dc2cabd0e85fc71b5ed878), [`3ba74d173`](https://github.com/Khan/perseus/commit/3ba74d1731ceff13c9794a3aeaf79f1735b5fb86), [`7ec6c2fbc`](https://github.com/Khan/perseus/commit/7ec6c2fbc21d3d7d4ef98a58e021da4684561447), [`097176a26`](https://github.com/Khan/perseus/commit/097176a26db7b0c80b3be5e6fe469539f65de0ea), [`b3c562ac2`](https://github.com/Khan/perseus/commit/b3c562ac2cc6d02c433bf0587379c09a49080795), [`55be8a775`](https://github.com/Khan/perseus/commit/55be8a7751b92ea5192bc657ecb459a447373659), [`649e6b16a`](https://github.com/Khan/perseus/commit/649e6b16ab67fad694cde5473bcfb3abb719a57d), [`07779783a`](https://github.com/Khan/perseus/commit/07779783ae0e3a19c0c72e95a8eaa0b58a9cc968), [`cac39013b`](https://github.com/Khan/perseus/commit/cac39013bd59a5ef73f151e1170dec83b463f076), [`163dd67d2`](https://github.com/Khan/perseus/commit/163dd67d2a8e119bc18191816668352e43292da2)]:
    -   @khanacademy/perseus-core@3.5.0
    -   @khanacademy/kmath@0.3.3
    -   @khanacademy/math-input@22.2.4
    -   @khanacademy/perseus-score@2.2.0
    -   @khanacademy/kas@0.4.14
    -   @khanacademy/keypad-context@1.0.17
    -   @khanacademy/perseus-linter@1.2.16
    -   @khanacademy/pure-markdown@0.3.25
    -   @khanacademy/simple-markdown@0.13.18

## 53.0.0

### Major Changes

-   [#2165](https://github.com/Khan/perseus/pull/2165) [`c8e383b46`](https://github.com/Khan/perseus/commit/c8e383b469426182a1392ca6ad2cde21b61e2f40) Thanks [@handeyeco](https://github.com/handeyeco)! - Move scorePerseusItem logic to PerseusScore

### Minor Changes

-   [#2154](https://github.com/Khan/perseus/pull/2154) [`a21fd908d`](https://github.com/Khan/perseus/commit/a21fd908d705c5b9de56f29af54d726824f5668e) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Sorter widget

*   [#2171](https://github.com/Khan/perseus/pull/2171) [`a470c799e`](https://github.com/Khan/perseus/commit/a470c799eb53c87e08fb2f829b27e114ca80f63f) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for the LabelImage widget

-   [#2174](https://github.com/Khan/perseus/pull/2174) [`97e07c8ba`](https://github.com/Khan/perseus/commit/97e07c8baee12a37e471e8292dedbcf0588e2f50) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Numeric Input widget

*   [#2167](https://github.com/Khan/perseus/pull/2167) [`c72166c30`](https://github.com/Khan/perseus/commit/c72166c3046aa7c0fcd4e3348d604248e8565c2e) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Allow axis tick labels to be multiples of pi

-   [#2178](https://github.com/Khan/perseus/pull/2178) [`dbd496769`](https://github.com/Khan/perseus/commit/dbd496769e210fc4aca33778a567a99ff1654e7e) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public widget options for a CS widget.

*   [#2170](https://github.com/Khan/perseus/pull/2170) [`7f88f17fc`](https://github.com/Khan/perseus/commit/7f88f17fcd19914e6652e7abe86afc769930a0a4) Thanks [@nedredmond](https://github.com/nedredmond)! - Removes explicit z-indexes from many widgets to fix long-standing bugs in consuming code.

-   [#2166](https://github.com/Khan/perseus/pull/2166) [`3c4c6bc92`](https://github.com/Khan/perseus/commit/3c4c6bc9207f6f2d65312df1c2bd5bf5246182a2) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Dropdown widget

*   [#2179](https://github.com/Khan/perseus/pull/2179) [`564447af2`](https://github.com/Khan/perseus/commit/564447af2c030143c303c7ec88b055bab324fff1) Thanks [@benchristel](https://github.com/benchristel)! - Create a function to get the public options for the NumberLine widget

### Patch Changes

-   [#2180](https://github.com/Khan/perseus/pull/2180) [`43d8bc68e`](https://github.com/Khan/perseus/commit/43d8bc68e1b816f8eaf56d15c8d4623d4cd163b6) Thanks [@benchristel](https://github.com/benchristel)! - Restores the following deprecated exports to `@khanacademy/perseus`:
    `parsePerseusItem`, `parseAndMigratePerseusItem`,
    `parseAndMigratePerseusArticle`, `isSuccess`, `isFailure`, `Result`, `Success`,
    `Failure`.
-   Updated dependencies [[`a21fd908d`](https://github.com/Khan/perseus/commit/a21fd908d705c5b9de56f29af54d726824f5668e), [`781834332`](https://github.com/Khan/perseus/commit/781834332921f839028aa5cb3c5c867121859e02), [`af8f5d3ca`](https://github.com/Khan/perseus/commit/af8f5d3cac1f642bb5f0c96a2f536990c277224f), [`a470c799e`](https://github.com/Khan/perseus/commit/a470c799eb53c87e08fb2f829b27e114ca80f63f), [`97e07c8ba`](https://github.com/Khan/perseus/commit/97e07c8baee12a37e471e8292dedbcf0588e2f50), [`dbd496769`](https://github.com/Khan/perseus/commit/dbd496769e210fc4aca33778a567a99ff1654e7e), [`3c4c6bc92`](https://github.com/Khan/perseus/commit/3c4c6bc9207f6f2d65312df1c2bd5bf5246182a2), [`c8e383b46`](https://github.com/Khan/perseus/commit/c8e383b469426182a1392ca6ad2cde21b61e2f40), [`564447af2`](https://github.com/Khan/perseus/commit/564447af2c030143c303c7ec88b055bab324fff1)]:
    -   @khanacademy/perseus-core@3.4.0
    -   @khanacademy/kmath@0.3.2
    -   @khanacademy/perseus-score@2.1.0
    -   @khanacademy/kas@0.4.13
    -   @khanacademy/keypad-context@1.0.16
    -   @khanacademy/math-input@22.2.3
    -   @khanacademy/perseus-linter@1.2.15
    -   @khanacademy/pure-markdown@0.3.24
    -   @khanacademy/simple-markdown@0.13.17

## 52.0.1

### Patch Changes

-   [#2160](https://github.com/Khan/perseus/pull/2160) [`26de8f41f`](https://github.com/Khan/perseus/commit/26de8f41f544d2f72ab05e2829ffe53309a74fa2) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: use translated strings in mapErrorToString

## 52.0.0

### Major Changes

-   [#1965](https://github.com/Khan/perseus/pull/1965) [`0f2bec314`](https://github.com/Khan/perseus/commit/0f2bec314518636e822e8ca0fc080209f4be8bfe) Thanks [@Myranae](https://github.com/Myranae)! - Refactor the LabelImage widget to separate out answers from userInput into scoringData

*   [#2134](https://github.com/Khan/perseus/pull/2134) [`117e78d03`](https://github.com/Khan/perseus/commit/117e78d03f29304274c1d7cc206743439f94d6ef) Thanks [@handeyeco](https://github.com/handeyeco)! - Move widget ID utils to perseus-core

-   [#2153](https://github.com/Khan/perseus/pull/2153) [`29a1c656e`](https://github.com/Khan/perseus/commit/29a1c656ee7f74b6eba8ce95fa9c239b2f328813) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Rename all instances of the term "ScoringData" back to "Rubric"

*   [#2135](https://github.com/Khan/perseus/pull/2135) [`7a984eba6`](https://github.com/Khan/perseus/commit/7a984eba6f1cec3df314ec245d2176f5db190548) Thanks [@handeyeco](https://github.com/handeyeco)! - Move Expression WidgetOptions logic to core

### Minor Changes

-   [#2002](https://github.com/Khan/perseus/pull/2002) [`a1e22a4e3`](https://github.com/Khan/perseus/commit/a1e22a4e3cc752fb8b768d4441b9cf79e777b37f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add and improve types for scoring and validation

*   [#2155](https://github.com/Khan/perseus/pull/2155) [`0df0b1940`](https://github.com/Khan/perseus/commit/0df0b194012627a98708cfcafd1ad5eb76ad91e2) Thanks [@benchristel](https://github.com/benchristel)! - Move `parsePerseusItem`, `parseAndMigratePerseusItem`,
    `parseAndMigratePerseusArticle`, `isSuccess`, and `isFailure` to the
    `perseus-core` package, and deprecate the equivalent exports from the `perseus`
    package.

-   [#2032](https://github.com/Khan/perseus/pull/2032) [`22d108fdc`](https://github.com/Khan/perseus/commit/22d108fdc1bd6cc6b150abae137e3716c5c59b92) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - adds aria labels to line segment

*   [#2038](https://github.com/Khan/perseus/pull/2038) [`e6f7cc91e`](https://github.com/Khan/perseus/commit/e6f7cc91ec9601bb7df7e8e6846349c114d09cd0) Thanks [@Myranae](https://github.com/Myranae)! - Fix some naming discrepancies related to validation and simplify Matcher ScoringData type

-   [#2083](https://github.com/Khan/perseus/pull/2083) [`4c10af109`](https://github.com/Khan/perseus/commit/4c10af109245ac10846ef1d0c6fad2a095c11d0b) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Use empty widgets check in scoring function

*   [#2000](https://github.com/Khan/perseus/pull/2000) [`0db68d222`](https://github.com/Khan/perseus/commit/0db68d2227118cf4de51c3ccad59b525be657cf3) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change empty widgets check in Renderer to depend only on data available (and not on scoring data)

-   [#2137](https://github.com/Khan/perseus/pull/2137) [`b4b3a3dbb`](https://github.com/Khan/perseus/commit/b4b3a3dbb5097b1225e9e5acdda254f2f1e66122) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the orderer widget

*   [#2006](https://github.com/Khan/perseus/pull/2006) [`879d2a501`](https://github.com/Khan/perseus/commit/879d2a501e25304bd715eb73a2d615a7d06d2cd9) Thanks [@Myranae](https://github.com/Myranae)! - Rename usages of rubric to scoringData

-   [#2139](https://github.com/Khan/perseus/pull/2139) [`32cc4a45b`](https://github.com/Khan/perseus/commit/32cc4a45bd2df34a0620729ca659a8aec6bcd62a) Thanks [@Myranae](https://github.com/Myranae)! - Implement a widget export function to filter out rubric data from widget options for the Expression widget

*   [#2016](https://github.com/Khan/perseus/pull/2016) [`55ad836c6`](https://github.com/Khan/perseus/commit/55ad836c6a65526762a0a9b189305941f2bc422f) Thanks [@Myranae](https://github.com/Myranae)! - Introduces a validation function for the label-image widget (extracted from label-image scoring function).

### Patch Changes

-   [#2142](https://github.com/Khan/perseus/pull/2142) [`d7bcb14c3`](https://github.com/Khan/perseus/commit/d7bcb14c398059be0be20bea118f9fee1dfc93f6) Thanks [@handeyeco](https://github.com/handeyeco)! - Move Radio upgrade logic to Perseus Core

*   [#2122](https://github.com/Khan/perseus/pull/2122) [`1a75ca628`](https://github.com/Khan/perseus/commit/1a75ca628405dbd9cbe8ee21d7a9039a78327c47) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Type and test fixes for new MockWidget (isolating to be seen only in tests)

-   [#2143](https://github.com/Khan/perseus/pull/2143) [`459c25074`](https://github.com/Khan/perseus/commit/459c2507472f104f521b5410feaa64402d473a43) Thanks [@handeyeco](https://github.com/handeyeco)! - Move Passage widgets upgrade logic to Perseus Core

*   [#1997](https://github.com/Khan/perseus/pull/1997) [`0464a760f`](https://github.com/Khan/perseus/commit/0464a760f3b6b49e30accde9b41a320dd2ea7bed) Thanks [@Myranae](https://github.com/Myranae)! - Remove unused CS Program rubric type

-   [#2110](https://github.com/Khan/perseus/pull/2110) [`e2f2cee9f`](https://github.com/Khan/perseus/commit/e2f2cee9fe39313885e7c6aaed963612f807caca) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Linear - Add the interactive elements linear description to the whole graph container

*   [#2136](https://github.com/Khan/perseus/pull/2136) [`ffaa3904a`](https://github.com/Khan/perseus/commit/ffaa3904aa885f29694bf1fd6348578c6ab3e19e) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Quadratic - add screen reader support for Quadratic interactive graph

-   [#1996](https://github.com/Khan/perseus/pull/1996) [`b6623bb56`](https://github.com/Khan/perseus/commit/b6623bb569c8776ad5bf4e770789e4b079e230e0) Thanks [@Myranae](https://github.com/Myranae)! - Remove unused iframe rubric type

*   [#2124](https://github.com/Khan/perseus/pull/2124) [`bdbdafe5d`](https://github.com/Khan/perseus/commit/bdbdafe5d66a76149624410a746909e4dc3a1ddc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updating wonder-blocks dependences.

-   [#2152](https://github.com/Khan/perseus/pull/2152) [`f8c9d3574`](https://github.com/Khan/perseus/commit/f8c9d35743d2e8ccf12875ef91498543e2015576) Thanks [@Myranae](https://github.com/Myranae)! - Move the categorizer, orderer, and expression public widget options functions from perseus package to their widget folders in perseus-core

*   [#1995](https://github.com/Khan/perseus/pull/1995) [`99cd254de`](https://github.com/Khan/perseus/commit/99cd254de354bbebf6b6ea84e0c33241d2a18763) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - TESTS: swap input-number out of renderer tests as it is deprecated

-   [#2141](https://github.com/Khan/perseus/pull/2141) [`1355d6cfc`](https://github.com/Khan/perseus/commit/1355d6cfcbd4cb44de3f05084744dbdefd19def8) Thanks [@handeyeco](https://github.com/handeyeco)! - Move Measurer upgrade logic to Perseus Core

-   Updated dependencies [[`8f8955718`](https://github.com/Khan/perseus/commit/8f89557185f7bed910251520863ed1c8ed3a4410), [`d7bcb14c3`](https://github.com/Khan/perseus/commit/d7bcb14c398059be0be20bea118f9fee1dfc93f6), [`685774f2e`](https://github.com/Khan/perseus/commit/685774f2eae44e4cd5e0d6341a209012cf7e9bcb), [`8a489600e`](https://github.com/Khan/perseus/commit/8a489600e3b0b474da36cc492671879d1372ea46), [`1a75ca628`](https://github.com/Khan/perseus/commit/1a75ca628405dbd9cbe8ee21d7a9039a78327c47), [`459c25074`](https://github.com/Khan/perseus/commit/459c2507472f104f521b5410feaa64402d473a43), [`0df0b1940`](https://github.com/Khan/perseus/commit/0df0b194012627a98708cfcafd1ad5eb76ad91e2), [`dc8118aa1`](https://github.com/Khan/perseus/commit/dc8118aa1e28e77d78a57bc13e50d1954e3f8f69), [`82fa90299`](https://github.com/Khan/perseus/commit/82fa902999d9d79a050fe9acf0031ba886b387fa), [`b4b3a3dbb`](https://github.com/Khan/perseus/commit/b4b3a3dbb5097b1225e9e5acdda254f2f1e66122), [`117e78d03`](https://github.com/Khan/perseus/commit/117e78d03f29304274c1d7cc206743439f94d6ef), [`29a1c656e`](https://github.com/Khan/perseus/commit/29a1c656ee7f74b6eba8ce95fa9c239b2f328813), [`7a984eba6`](https://github.com/Khan/perseus/commit/7a984eba6f1cec3df314ec245d2176f5db190548), [`f8c9d3574`](https://github.com/Khan/perseus/commit/f8c9d35743d2e8ccf12875ef91498543e2015576), [`1355d6cfc`](https://github.com/Khan/perseus/commit/1355d6cfcbd4cb44de3f05084744dbdefd19def8), [`75f43a8f4`](https://github.com/Khan/perseus/commit/75f43a8f41739df4831e589e0a2724e1c7169312), [`32cc4a45b`](https://github.com/Khan/perseus/commit/32cc4a45bd2df34a0620729ca659a8aec6bcd62a), [`ebf3695b6`](https://github.com/Khan/perseus/commit/ebf3695b69c7526279ef1c999f13b4e24be885be)]:
    -   @khanacademy/perseus-core@3.3.0
    -   @khanacademy/perseus-score@2.0.0
    -   @khanacademy/kas@0.4.12
    -   @khanacademy/keypad-context@1.0.15
    -   @khanacademy/kmath@0.3.1
    -   @khanacademy/math-input@22.2.2
    -   @khanacademy/perseus-linter@1.2.14
    -   @khanacademy/pure-markdown@0.3.23
    -   @khanacademy/simple-markdown@0.13.16

## 51.0.1

### Patch Changes

-   [#2131](https://github.com/Khan/perseus/pull/2131) [`cb15921b8`](https://github.com/Khan/perseus/commit/cb15921b8bdfd850c40610b4df5c9919a668a2a1) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix localized string templates for two the ray interactive graph type

## 51.0.0

### Major Changes

-   [#2101](https://github.com/Khan/perseus/pull/2101) [`9cabe689a`](https://github.com/Khan/perseus/commit/9cabe689a7aa143f95adf4556bf5c10d654a66ae) Thanks [@handeyeco](https://github.com/handeyeco)! - Move scorers and validators to `perseus-score`

### Minor Changes

-   [#2127](https://github.com/Khan/perseus/pull/2127) [`6f2813cfc`](https://github.com/Khan/perseus/commit/6f2813cfcb6bce063d8f0f8f66219ce0123aac66) Thanks [@benchristel](https://github.com/benchristel)! - Avoid adding undefined values to objects parsed from Perseus JSON when properties are missing.

### Patch Changes

-   [#2130](https://github.com/Khan/perseus/pull/2130) [`165305e11`](https://github.com/Khan/perseus/commit/165305e11c5ba196e1a2a9c4fd814d387d34dc55) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change interactive-graph visual regression stories to Storybook's CSF v3

*   [#2077](https://github.com/Khan/perseus/pull/2077) [`faccc2d59`](https://github.com/Khan/perseus/commit/faccc2d5959a4a7051720f7a3dfe4a4875b6ace9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Enable the exhaustive test tool for parsePerseusItem to test articles.

-   [#2030](https://github.com/Khan/perseus/pull/2030) [`d96821e08`](https://github.com/Khan/perseus/commit/d96821e08b3f80eb0a277882f4a8a40330b27adc) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Linear System - add screen reader support for Linear System interactive graph

*   [#2036](https://github.com/Khan/perseus/pull/2036) [`0f8d11c0b`](https://github.com/Khan/perseus/commit/0f8d11c0b8c00a10eb49f2d84b664803c5c83f3f) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Ray graph - Add screen reader support for Ray interactive graph

-   [#2109](https://github.com/Khan/perseus/pull/2109) [`41ffd4a71`](https://github.com/Khan/perseus/commit/41ffd4a71673399657d7024c206af4fa4e0be267) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updating our wonder-blocks packages with the latest versions.

-   Updated dependencies [[`9cabe689a`](https://github.com/Khan/perseus/commit/9cabe689a7aa143f95adf4556bf5c10d654a66ae), [`41ffd4a71`](https://github.com/Khan/perseus/commit/41ffd4a71673399657d7024c206af4fa4e0be267)]:
    -   @khanacademy/kmath@0.3.0
    -   @khanacademy/perseus-core@3.2.0
    -   @khanacademy/perseus-score@1.1.0
    -   @khanacademy/math-input@22.2.1
    -   @khanacademy/kas@0.4.11
    -   @khanacademy/keypad-context@1.0.14
    -   @khanacademy/perseus-linter@1.2.13
    -   @khanacademy/pure-markdown@0.3.22
    -   @khanacademy/simple-markdown@0.13.15

## 50.1.0

### Minor Changes

-   [#2092](https://github.com/Khan/perseus/pull/2092) [`600bf6acb`](https://github.com/Khan/perseus/commit/600bf6acbbf76817e3bf7893f8f85188a538bd6a) Thanks [@Myranae](https://github.com/Myranae)! - Introduce a widget export function to filter out scoring data from widget options. Implement this function for the categorizer widget.

*   [#2103](https://github.com/Khan/perseus/pull/2103) [`01caf5f31`](https://github.com/Khan/perseus/commit/01caf5f3111d84cf37dffc45012f21860d1648b1) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - revert wb versions

### Patch Changes

-   [#2097](https://github.com/Khan/perseus/pull/2097) [`7ed21f49e`](https://github.com/Khan/perseus/commit/7ed21f49ee0cccbb40f200903a7fdfb9c2c0389b) Thanks [@nishasy](https://github.com/nishasy)! - [SR][locked figures] Give all locked figures "img" role

*   [#2104](https://github.com/Khan/perseus/pull/2104) [`ce67b0f0a`](https://github.com/Khan/perseus/commit/ce67b0f0a823c09c1c942220d93eca20aa8a963f) Thanks [@handeyeco](https://github.com/handeyeco)! - Handle error codes better in Graded Group

*   Updated dependencies [[`01caf5f31`](https://github.com/Khan/perseus/commit/01caf5f3111d84cf37dffc45012f21860d1648b1)]:
    -   @khanacademy/math-input@22.2.0

## 50.0.0

### Major Changes

-   [#2093](https://github.com/Khan/perseus/pull/2093) [`766d33577`](https://github.com/Khan/perseus/commit/766d33577a5ea83ef8f8c291534eb34833c54197) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove exports from Perseus that were moved to Perseus-Core

*   [#2086](https://github.com/Khan/perseus/pull/2086) [`bc3d955b5`](https://github.com/Khan/perseus/commit/bc3d955b57e847a379328fcc7cf276f42e0874dd) Thanks [@handeyeco](https://github.com/handeyeco)! - Init perseus-score, move AnswerTypes from perseus to perseus-score, move perseus-types in perseus to data-schema in perseus-core

### Minor Changes

-   [#2082](https://github.com/Khan/perseus/pull/2082) [`bbf7f3b1b`](https://github.com/Khan/perseus/commit/bbf7f3b1be657c588270a3b47983c0aecbf84418) Thanks [@benchristel](https://github.com/benchristel)! - Enable parsePerseusItem to parse all published content, upgrading old formats to the current one.

*   [#2085](https://github.com/Khan/perseus/pull/2085) [`72fb7ecd3`](https://github.com/Khan/perseus/commit/72fb7ecd35fa302b88a051af4f1380f513e53b21) Thanks [@benchristel](https://github.com/benchristel)! - Deprecates `parsePerseusItem()` in favor of typesafe `parseAndMigratePerseusItem()` and `parseAndMigratePerseusArticle()` functions.

-   [#2053](https://github.com/Khan/perseus/pull/2053) [`5173c2e43`](https://github.com/Khan/perseus/commit/5173c2e43bf939159f420dcd448b90691d52353b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding new interactive graph marking type, axes.

### Patch Changes

-   [#2062](https://github.com/Khan/perseus/pull/2062) [`785908077`](https://github.com/Khan/perseus/commit/78590807708e3d8745ac99440dbeb96b7d3d42bd) Thanks [@nishasy](https://github.com/nishasy)! - [SR][sr tree] Add screen reader tree to interactive graph editor

*   [#2060](https://github.com/Khan/perseus/pull/2060) [`43e99d28d`](https://github.com/Khan/perseus/commit/43e99d28d90ead605fb2319c9b6b9982cdbc6edd) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Circle - Add interactive Circle element to full graph description

-   [#2072](https://github.com/Khan/perseus/pull/2072) [`6cf647729`](https://github.com/Khan/perseus/commit/6cf6477291053d85faac48028b8f038fd0c28930) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - The creation of a new Mock Widget for tests.

*   [#2088](https://github.com/Khan/perseus/pull/2088) [`d2797bb2d`](https://github.com/Khan/perseus/commit/d2797bb2dc51bd80cb03f2c1eeb39286e4dfa45c) Thanks [@handeyeco](https://github.com/handeyeco)! - Move objective\_ helpers into perseus-core

*   Updated dependencies [[`bbf7f3b1b`](https://github.com/Khan/perseus/commit/bbf7f3b1be657c588270a3b47983c0aecbf84418), [`6cf647729`](https://github.com/Khan/perseus/commit/6cf6477291053d85faac48028b8f038fd0c28930), [`5173c2e43`](https://github.com/Khan/perseus/commit/5173c2e43bf939159f420dcd448b90691d52353b), [`bc3d955b5`](https://github.com/Khan/perseus/commit/bc3d955b57e847a379328fcc7cf276f42e0874dd), [`d2797bb2d`](https://github.com/Khan/perseus/commit/d2797bb2dc51bd80cb03f2c1eeb39286e4dfa45c)]:
    -   @khanacademy/perseus-core@3.1.0
    -   @khanacademy/pure-markdown@0.3.21
    -   @khanacademy/perseus-score@1.0.0
    -   @khanacademy/kmath@0.2.0
    -   @khanacademy/kas@0.4.10
    -   @khanacademy/keypad-context@1.0.13
    -   @khanacademy/math-input@22.1.2
    -   @khanacademy/perseus-linter@1.2.12
    -   @khanacademy/simple-markdown@0.13.14

## 49.2.2

### Patch Changes

-   [#2057](https://github.com/Khan/perseus/pull/2057) [`2dc22def4`](https://github.com/Khan/perseus/commit/2dc22def44b7616ad739d2c5a575b83bd6362949) Thanks [@dependabot](https://github.com/apps/dependabot)! - update wonderblocks dependencies

*   [#2076](https://github.com/Khan/perseus/pull/2076) [`92a741701`](https://github.com/Khan/perseus/commit/92a741701e00f79bcd5f35640d686fac7e858cd5) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - removes context and message properties from IG perseus strings

*   Updated dependencies [[`2dc22def4`](https://github.com/Khan/perseus/commit/2dc22def44b7616ad739d2c5a575b83bd6362949)]:
    -   @khanacademy/math-input@22.1.1

## 49.2.1

### Patch Changes

-   [#2064](https://github.com/Khan/perseus/pull/2064) [`55b4615d3`](https://github.com/Khan/perseus/commit/55b4615d3297884d90e6ef4640f7202066334b0d) Thanks [@nishasy](https://github.com/nishasy)! - Remove the locked-figures-aria flag

*   [#2063](https://github.com/Khan/perseus/pull/2063) [`85a5b5e44`](https://github.com/Khan/perseus/commit/85a5b5e4408b19a598107468d7cb0bd10e33b6be) Thanks [@nishasy](https://github.com/nishasy)! - Remove the interactive-graph-locked-features-labels flag

-   [#2078](https://github.com/Khan/perseus/pull/2078) [`781cc7df6`](https://github.com/Khan/perseus/commit/781cc7df65a80e03d3cb809ccf585cb6cf25556e) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Temporarily fixing pi-based strings for Numeric Input

*   [#2065](https://github.com/Khan/perseus/pull/2065) [`eefcf5c5c`](https://github.com/Khan/perseus/commit/eefcf5c5c434455295e17bf4cb411d029f24fe49) Thanks [@nishasy](https://github.com/nishasy)! - Remove the locked-[figureName]-labels flags

-   [#2068](https://github.com/Khan/perseus/pull/2068) [`265a93104`](https://github.com/Khan/perseus/commit/265a9310486e5c1524af9b502619db9de2f7c01d) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Redesign discriminated union type parser to have a simpler and more intuitive interface.

*   [#2073](https://github.com/Khan/perseus/pull/2073) [`4bf4960d4`](https://github.com/Khan/perseus/commit/4bf4960d4d88abf9fe07803f1364678a29a20f6e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve Perseus JSON parsers so they can handle all English-language exercises

-   [#2080](https://github.com/Khan/perseus/pull/2080) [`c9a28b34c`](https://github.com/Khan/perseus/commit/c9a28b34c66fdf25d2b0ef8fa1111a5fb97854da) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Dropdown] Bugfix - Text in dropdown not in correct vertical position

*   [#2073](https://github.com/Khan/perseus/pull/2073) [`4bf4960d4`](https://github.com/Khan/perseus/commit/4bf4960d4d88abf9fe07803f1364678a29a20f6e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve the error messages produced by the versionedWidgetOptions parser

## 49.2.0

### Minor Changes

-   [#1990](https://github.com/Khan/perseus/pull/1990) [`37c642f24`](https://github.com/Khan/perseus/commit/37c642f24e645db954895510ba40bede94e09889) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Allow keyboards to navigate and interact with images

*   [#1738](https://github.com/Khan/perseus/pull/1738) [`dbbc82f2d`](https://github.com/Khan/perseus/commit/dbbc82f2dd33545b12c6073174b05ebcf8d551ba) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - add scientific notation button / toggle to basic keypad

### Patch Changes

-   [#2061](https://github.com/Khan/perseus/pull/2061) [`d8b2f7eaf`](https://github.com/Khan/perseus/commit/d8b2f7eaff83062516ad1e273c17fd6579716265) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - update terminology for angle sides

*   [#2071](https://github.com/Khan/perseus/pull/2071) [`bac10129b`](https://github.com/Khan/perseus/commit/bac10129b523d61904a88ef3c7dbfcad2bd18750) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - This patch fixes our Perseus strings to ensure that they are double escaped for Lingui.

-   [#1952](https://github.com/Khan/perseus/pull/1952) [`617377147`](https://github.com/Khan/perseus/commit/61737714796dfb8434fc139471d1add3c18853b3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add and pass more regression tests for PerseusItem parser

*   [#2059](https://github.com/Khan/perseus/pull/2059) [`53ba9f5d1`](https://github.com/Khan/perseus/commit/53ba9f5d136f817257188ccf2696a8b91896ba72) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Dropdown] Bugfix - Text in dropdown was shifted up after adding TeX support via Renderer

*   Updated dependencies [[`dbbc82f2d`](https://github.com/Khan/perseus/commit/dbbc82f2dd33545b12c6073174b05ebcf8d551ba)]:
    -   @khanacademy/math-input@22.1.0

## 49.1.7

### Patch Changes

-   [#2054](https://github.com/Khan/perseus/pull/2054) [`f23b383e7`](https://github.com/Khan/perseus/commit/f23b383e797a522ddee064c79e582467dfc08f94) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Dropdown] Bugfix - Render options and placeholder inline

## 49.1.6

### Patch Changes

-   Updated dependencies [[`9c17ab518`](https://github.com/Khan/perseus/commit/9c17ab5188052bb0f42de615e48af1a7439f2770)]:
    -   @khanacademy/kmath@0.1.24

## 49.1.5

### Patch Changes

-   Updated dependencies [[`4345801bf`](https://github.com/Khan/perseus/commit/4345801bfc09942e0d6dc0459d1e4d53c4f57561)]:
    -   @khanacademy/keypad-context@1.0.12
    -   @khanacademy/math-input@22.0.7

## 49.1.4

### Patch Changes

-   [#2045](https://github.com/Khan/perseus/pull/2045) [`57f9056f8`](https://github.com/Khan/perseus/commit/57f9056f82775e80a15d9097a8d85df4bc37343a) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Version bump to verify release protections

## 49.1.3

### Patch Changes

-   [#2040](https://github.com/Khan/perseus/pull/2040) [`1496a7a93`](https://github.com/Khan/perseus/commit/1496a7a93ef691c8e34da309c10cb77d35627bf3) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Bump versions to fix release

-   Updated dependencies [[`1496a7a93`](https://github.com/Khan/perseus/commit/1496a7a93ef691c8e34da309c10cb77d35627bf3)]:
    -   @khanacademy/kas@0.4.9
    -   @khanacademy/keypad-context@1.0.11
    -   @khanacademy/kmath@0.1.23
    -   @khanacademy/math-input@22.0.6
    -   @khanacademy/perseus-core@3.0.5
    -   @khanacademy/perseus-linter@1.2.11
    -   @khanacademy/pure-markdown@0.3.20
    -   @khanacademy/simple-markdown@0.13.13

## 49.1.2

### Patch Changes

-   [#2034](https://github.com/Khan/perseus/pull/2034) [`8e9b2395d`](https://github.com/Khan/perseus/commit/8e9b2395d733b9831b3eefc064e9077341c145f5) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Removing final usage of createReactClass.

*   [#2025](https://github.com/Khan/perseus/pull/2025) [`b52310d1b`](https://github.com/Khan/perseus/commit/b52310d1bacd5c4e9844bb9094edc02307106af3) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Linear graph - add grab handle description and aria lives

-   [#2037](https://github.com/Khan/perseus/pull/2037) [`b80e7882b`](https://github.com/Khan/perseus/commit/b80e7882bf58f8e71cbf9482585577032c317428) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Nothing has changed, but our action requires a changeset per package and I don't know how to do an infrastructure update like this and pass that check

*   [#2033](https://github.com/Khan/perseus/pull/2033) [`881c0aac3`](https://github.com/Khan/perseus/commit/881c0aac33b5425efffc4d191f6c0c031f3a9127) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph][axis labels] Make default x & y axis labels TeX on load

*   Updated dependencies [[`b80e7882b`](https://github.com/Khan/perseus/commit/b80e7882bf58f8e71cbf9482585577032c317428)]:
    -   @khanacademy/kas@0.4.8
    -   @khanacademy/keypad-context@1.0.10
    -   @khanacademy/kmath@0.1.22
    -   @khanacademy/math-input@22.0.5
    -   @khanacademy/perseus-core@3.0.4
    -   @khanacademy/perseus-linter@1.2.10
    -   @khanacademy/pure-markdown@0.3.19
    -   @khanacademy/simple-markdown@0.13.12

## 49.1.1

### Patch Changes

-   [#2028](https://github.com/Khan/perseus/pull/2028) [`762b295ec`](https://github.com/Khan/perseus/commit/762b295eccd7d0dbc344edd271d3300b506adb93) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Forcing release

-   Updated dependencies [[`762b295ec`](https://github.com/Khan/perseus/commit/762b295eccd7d0dbc344edd271d3300b506adb93)]:
    -   @khanacademy/kas@0.4.7
    -   @khanacademy/keypad-context@1.0.9
    -   @khanacademy/kmath@0.1.21
    -   @khanacademy/math-input@22.0.4
    -   @khanacademy/perseus-core@3.0.3
    -   @khanacademy/perseus-linter@1.2.9
    -   @khanacademy/pure-markdown@0.3.18
    -   @khanacademy/simple-markdown@0.13.11

## 49.1.0

### Minor Changes

-   [#2020](https://github.com/Khan/perseus/pull/2020) [`78c5a77ce`](https://github.com/Khan/perseus/commit/78c5a77ce17c5392e5c8ebb1fff8e2ed8a69a0c1) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - add aria label and description to angle graph

### Patch Changes

-   [#1994](https://github.com/Khan/perseus/pull/1994) [`37dc680b4`](https://github.com/Khan/perseus/commit/37dc680b4415c9c75bcda39e0440ded55d24d4a1) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Add aria label to angle graph

*   [#2027](https://github.com/Khan/perseus/pull/2027) [`368e222a6`](https://github.com/Khan/perseus/commit/368e222a6577dff38143d1584d6773129e8abbd7) Thanks [@handeyeco](https://github.com/handeyeco)! - Bump all packages to reset releases

*   Updated dependencies [[`368e222a6`](https://github.com/Khan/perseus/commit/368e222a6577dff38143d1584d6773129e8abbd7)]:
    -   @khanacademy/kas@0.4.6
    -   @khanacademy/keypad-context@1.0.8
    -   @khanacademy/kmath@0.1.20
    -   @khanacademy/math-input@22.0.3
    -   @khanacademy/perseus-core@3.0.2
    -   @khanacademy/perseus-linter@1.2.8
    -   @khanacademy/pure-markdown@0.3.17
    -   @khanacademy/simple-markdown@0.13.10

## 49.0.3

### Patch Changes

-   [#1810](https://github.com/Khan/perseus/pull/1810) [`e21ead80e`](https://github.com/Khan/perseus/commit/e21ead80e7cf467a2003fc145bfa1f65973eb270) Thanks [@daniellewhyte](https://github.com/daniellewhyte)! - Update Dropdown widget to support displaying TeX

*   [#2023](https://github.com/Khan/perseus/pull/2023) [`51386d6e0`](https://github.com/Khan/perseus/commit/51386d6e0b454942cb550036072669fc01e769c2) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Linear graph - add full graph aria label and description

*   Updated dependencies [[`e21ead80e`](https://github.com/Khan/perseus/commit/e21ead80e7cf467a2003fc145bfa1f65973eb270)]:
    -   @khanacademy/math-input@22.0.2
    -   @khanacademy/perseus-core@3.0.1
    -   @khanacademy/kas@0.4.5
    -   @khanacademy/keypad-context@1.0.7
    -   @khanacademy/kmath@0.1.19
    -   @khanacademy/perseus-linter@1.2.7
    -   @khanacademy/pure-markdown@0.3.16
    -   @khanacademy/simple-markdown@0.13.9

## 49.0.2

### Patch Changes

-   [#2017](https://github.com/Khan/perseus/pull/2017) [`4508e7bea`](https://github.com/Khan/perseus/commit/4508e7bea859957eea296a3fc25180c66098dbb4) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Minor improvements to Circle graph SR strings

*   [#2022](https://github.com/Khan/perseus/pull/2022) [`266d240ed`](https://github.com/Khan/perseus/commit/266d240ed01f9b32242d150414e18fcfa8bd5230) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Update to Wonder Blocks without custom ID generation API

-   [#2018](https://github.com/Khan/perseus/pull/2018) [`1fe437079`](https://github.com/Khan/perseus/commit/1fe43707954ba7e35a42747dc1392fb2972fc7b1) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing scoring for unlimited point to ensure there 1 or more points for it to be considered scorable.

-   Updated dependencies [[`266d240ed`](https://github.com/Khan/perseus/commit/266d240ed01f9b32242d150414e18fcfa8bd5230)]:
    -   @khanacademy/math-input@22.0.1

## 49.0.1

### Patch Changes

-   [#2014](https://github.com/Khan/perseus/pull/2014) [`763d2d0f1`](https://github.com/Khan/perseus/commit/763d2d0f14e3aade030b1ef0aa28c3895c17b685) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Migrate off deprecated ID generation APIs

*   [#2009](https://github.com/Khan/perseus/pull/2009) [`b09d19b7b`](https://github.com/Khan/perseus/commit/b09d19b7b1723f79e4fad63ef2efcef3cc702792) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing bug in creating concave shapes in unlimited polygons.

-   [#1978](https://github.com/Khan/perseus/pull/1978) [`81632c326`](https://github.com/Khan/perseus/commit/81632c3262737c1219663fbdd54000ba1fdcf4eb) Thanks [@nishasy](https://github.com/nishasy)! - [Polygon] Remove duplicate points when determining if a polygon can be closed

*   [#1999](https://github.com/Khan/perseus/pull/1999) [`278527b08`](https://github.com/Khan/perseus/commit/278527b08701cd8424728c6b5915408cc16a07a0) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing open polygon scoring issues within exercises and editors.

## 49.0.0

### Major Changes

-   [#2007](https://github.com/Khan/perseus/pull/2007) [`ea1bf0c2c`](https://github.com/Khan/perseus/commit/ea1bf0c2cfc7ae552d039549950d1973b56f5ca9) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Update to latest webapp dependencies and prepare for deprecation of custom WB ID generators

### Patch Changes

-   Updated dependencies [[`ea1bf0c2c`](https://github.com/Khan/perseus/commit/ea1bf0c2cfc7ae552d039549950d1973b56f5ca9)]:
    -   @khanacademy/math-input@22.0.0
    -   @khanacademy/perseus-core@3.0.0
    -   @khanacademy/kas@0.4.4
    -   @khanacademy/keypad-context@1.0.6
    -   @khanacademy/kmath@0.1.18
    -   @khanacademy/perseus-linter@1.2.6
    -   @khanacademy/pure-markdown@0.3.15
    -   @khanacademy/simple-markdown@0.13.8

## 48.2.0

### Minor Changes

-   [#2001](https://github.com/Khan/perseus/pull/2001) [`ac07da03c`](https://github.com/Khan/perseus/commit/ac07da03cb332f9dd9ebf82820e409b9fb0844be) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Undoing changes to svg-image

*   [#2004](https://github.com/Khan/perseus/pull/2004) [`2135e0dc3`](https://github.com/Khan/perseus/commit/2135e0dc3eddde1b3c842223e10e1ee94823c7e7) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix for svg-image loading issues.

### Patch Changes

-   [#1928](https://github.com/Khan/perseus/pull/1928) [`09d906cd2`](https://github.com/Khan/perseus/commit/09d906cd289a886bdc92b8a5df65ccbc8ad3f29e) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Add screenreader support for circle graph

*   [#1993](https://github.com/Khan/perseus/pull/1993) [`99e55b623`](https://github.com/Khan/perseus/commit/99e55b623deef244f99b554d8aa7ef0fb45a4bbb) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Internal: introduce `ValidationResult` for use in validation functions

## 48.1.0

### Minor Changes

-   [#1988](https://github.com/Khan/perseus/pull/1988) [`cc9d3a4bc`](https://github.com/Khan/perseus/commit/cc9d3a4bc8866bbdaa09e2bf3fdb321fb9a125c1) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Hiding graphie labels from screen readers.

*   [#1983](https://github.com/Khan/perseus/pull/1983) [`2748a1ff8`](https://github.com/Khan/perseus/commit/2748a1ff82b5e04b12f6b740b29b5e01a0561882) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updating how svg-image loads data

## 48.0.0

### Major Changes

-   [#1973](https://github.com/Khan/perseus/pull/1973) [`f9906728c`](https://github.com/Khan/perseus/commit/f9906728c1a8f09c91c11d824718b8a06d6a7609) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `scoreInput` from ServerItemRenderer

*   [#1973](https://github.com/Khan/perseus/pull/1973) [`f9906728c`](https://github.com/Khan/perseus/commit/f9906728c1a8f09c91c11d824718b8a06d6a7609) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove `guessAndScore` from Renderer

### Patch Changes

-   [#1971](https://github.com/Khan/perseus/pull/1971) [`341d316aa`](https://github.com/Khan/perseus/commit/341d316aa8727ebb9e7fde28fc4e2d8779aa3e82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Move to using optional chaining in a few places to resolve new lint rule violations.

*   [#1984](https://github.com/Khan/perseus/pull/1984) [`990a3170c`](https://github.com/Khan/perseus/commit/990a3170c2111ddc2c6e6f8f6420a4908cc71c82) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixed crashing behavior that occurs in when selecting "unlimited" in polygon option of interactive graph editor.

*   Updated dependencies [[`f9906728c`](https://github.com/Khan/perseus/commit/f9906728c1a8f09c91c11d824718b8a06d6a7609), [`341d316aa`](https://github.com/Khan/perseus/commit/341d316aa8727ebb9e7fde28fc4e2d8779aa3e82)]:
    -   @khanacademy/perseus-core@2.0.0
    -   @khanacademy/kas@0.4.3
    -   @khanacademy/keypad-context@1.0.5
    -   @khanacademy/kmath@0.1.17
    -   @khanacademy/math-input@21.1.7
    -   @khanacademy/perseus-linter@1.2.5
    -   @khanacademy/pure-markdown@0.3.14
    -   @khanacademy/simple-markdown@0.13.7

## 47.0.1

### Patch Changes

-   [#1975](https://github.com/Khan/perseus/pull/1975) [`335615bab`](https://github.com/Khan/perseus/commit/335615bab18685aa6331c7628c1225bdecc54aab) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Make all types in `perseus-types.ts` originate from it (no longer import Mafs types)

*   [#1953](https://github.com/Khan/perseus/pull/1953) [`acd8bd566`](https://github.com/Khan/perseus/commit/acd8bd56664c6a0849bf3d532be8978115a97dfd) Thanks [@daniellewhyte](https://github.com/daniellewhyte)! - [Dropdown] Change logic for aria-label

## 47.0.0

### Major Changes

-   [#1955](https://github.com/Khan/perseus/pull/1955) [`e7b4db0bf`](https://github.com/Khan/perseus/commit/e7b4db0bf193241a36508804dd6e58c729f0a3db) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove support for MultiRenderer

## 46.0.1

### Patch Changes

-   [#1966](https://github.com/Khan/perseus/pull/1966) [`e22a931d9`](https://github.com/Khan/perseus/commit/e22a931d987291258b66f2c80db3536970a4555d) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Numeric Input] - BUGFIX - Adjust color contrast of tooltip text

## 46.0.0

### Major Changes

-   [#1962](https://github.com/Khan/perseus/pull/1962) [`435280ac4`](https://github.com/Khan/perseus/commit/435280ac4cf33ee98ddb1166631f87f81cafa0fc) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Move scoring utility functions out of `Util` object into their own file and only export externally used function (`keScoreFromPerseusScore`)

*   [#1961](https://github.com/Khan/perseus/pull/1961) [`d93e3ecde`](https://github.com/Khan/perseus/commit/d93e3ecdeb6bd714a35dcd9f886299fa80ba71ec) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove deprecated/unused `examples()` function from `Renderer`

## 45.1.0

### Minor Changes

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Introduces a validation function for the number line widget (extracted from the scoring function).

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Changes the PerseusWidgetsMap to be extensible so that widgets can be registered outside of Perseus and still have full type safety.

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - [Numeric Input] - Update the UI to match Expression widget

### Patch Changes

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - TypeScript fixes

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Refactor internally used object mapping utilities to use ES6 exports

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Type fixes

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Ensure that zoomed-in images retain alt text

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - [Numeric Input] - Show format options as a list

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor refactoring of ServerItemRenderer's componentDidUpdate to reduce duplication

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Refactor scoring for `group` widget to follow the same pattern as all other widgets

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - [Numeric Input] - Associate format options tooltip content with input field for assistive technologies

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add global styles to reflect prod styling

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Internal: convert backgroundImage dimensions to numbers during parsing.

-   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Improve comments on some Perseus types

*   [#1958](https://github.com/Khan/perseus/pull/1958) [`051ba6392`](https://github.com/Khan/perseus/commit/051ba639242fc501e3196a63e3ab984b9338fa82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Internal: add and pass regression tests for PerseusItem parser's handling of legacy data

## 45.0.0

### Major Changes

-   [#1910](https://github.com/Khan/perseus/pull/1910) [`0a44d468d`](https://github.com/Khan/perseus/commit/0a44d468dd127bf15dc32e720b9b0301af41a572) Thanks [@handeyeco](https://github.com/handeyeco)! - Change ServerItemRenderer scoring APIs to externalize scoring

## 44.0.0

### Major Changes

-   [#1930](https://github.com/Khan/perseus/pull/1930) [`834bd8bfb`](https://github.com/Khan/perseus/commit/834bd8bfbc063d0a1935ae9a697e5505c5ee606d) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove PerseusExampleWidgetOptions, PerseusSimpleMarkdownTesterWidgetOptions, and PerseusExampleWidgetOptions types - widgets no longer exist

### Minor Changes

-   [#1845](https://github.com/Khan/perseus/pull/1845) [`066daab0e`](https://github.com/Khan/perseus/commit/066daab0ea8463e8b2a5381e90ed8392ea20a5bf) Thanks [@daniellewhyte](https://github.com/daniellewhyte)! - Add labels to Dropdown widget

### Patch Changes

-   [#1904](https://github.com/Khan/perseus/pull/1904) [`83b1beab8`](https://github.com/Khan/perseus/commit/83b1beab86dd9e7ee1e1760c4fad4be9f2ff5a71) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Upgrade Storybook to v8.x

*   [#1925](https://github.com/Khan/perseus/pull/1925) [`89244ccc0`](https://github.com/Khan/perseus/commit/89244ccc0d7384d7f76678204cd49dd7e8301185) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove some uses of findDOMNode

*   Updated dependencies [[`83b1beab8`](https://github.com/Khan/perseus/commit/83b1beab86dd9e7ee1e1760c4fad4be9f2ff5a71)]:
    -   @khanacademy/math-input@21.1.6

## 43.1.0

### Minor Changes

-   [#1898](https://github.com/Khan/perseus/pull/1898) [`3a9b5921b`](https://github.com/Khan/perseus/commit/3a9b5921bff7ae038f59ecb6817babd2b21df0bb) Thanks [@Myranae](https://github.com/Myranae)! - Introduces a validation function for the dropdown widget (extracted from dropdown scoring function).

*   [#1862](https://github.com/Khan/perseus/pull/1862) [`451de899f`](https://github.com/Khan/perseus/commit/451de899fd3d40bf415cb2318048e90fb1e6670f) Thanks [@Myranae](https://github.com/Myranae)! - Split out validation function for the `categorizer` widget. This can be used to check if the user selected an answer for every row, confirming the question is ready to be scored.

-   [#1882](https://github.com/Khan/perseus/pull/1882) [`40d2ebb75`](https://github.com/Khan/perseus/commit/40d2ebb75fdadfb361330236e0fb9e54a32d0fc2) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Introduces a validation function for the numeric-input widget (extracted from numeric-input scoring function).

*   [#1899](https://github.com/Khan/perseus/pull/1899) [`2437ce61b`](https://github.com/Khan/perseus/commit/2437ce61bae1aef2db28e89956aa73463ada16cc) Thanks [@Myranae](https://github.com/Myranae)! - Introduces a validation function for the plotter widget (extracted from the scoring function).

-   [#1869](https://github.com/Khan/perseus/pull/1869) [`f43edd42c`](https://github.com/Khan/perseus/commit/f43edd42ccfacd1500d2f73ccb0d3f8dce777173) Thanks [@Myranae](https://github.com/Myranae)! - Split out validation function for the `orderer` widget. This can be used to check if the user has ordered at least one option, confirming the question is ready to be scored.

*   [#1902](https://github.com/Khan/perseus/pull/1902) [`0cec7628c`](https://github.com/Khan/perseus/commit/0cec7628c4a061f14b126fd1e3dab6df45fc0178) Thanks [@Myranae](https://github.com/Myranae)! - Introduces a validation function for the radio widget (extracted from the scoring function), though not all validation logic can be extracted.

-   [#1876](https://github.com/Khan/perseus/pull/1876) [`0bd4270ad`](https://github.com/Khan/perseus/commit/0bd4270ade576bec1ac0c86b251f972a2c354056) Thanks [@Myranae](https://github.com/Myranae)! - Split out validation function for the `sorter` widget. This can be used to check if the user has made any changes to the sorting order, confirming whether or not the question can be scored.

### Patch Changes

-   [#1907](https://github.com/Khan/perseus/pull/1907) [`3dbca965a`](https://github.com/Khan/perseus/commit/3dbca965a2bbaa2d980c1cc4c439469157e0bd33) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add and pass regression tests for `PerseusItem` parser.

*   [#1915](https://github.com/Khan/perseus/pull/1915) [`ee09e9fc0`](https://github.com/Khan/perseus/commit/ee09e9fc0ad5eb65340d0f1cbe240741ebfcd3c3) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove use of findDOMNode in number-input component

-   [#1920](https://github.com/Khan/perseus/pull/1920) [`88ba71bef`](https://github.com/Khan/perseus/commit/88ba71bef0cdd75fa0c8b467dcea2cccc637d034) Thanks [@handeyeco](https://github.com/handeyeco)! - Fix some file-wide error suppressions

*   [#1919](https://github.com/Khan/perseus/pull/1919) [`64ea2ee86`](https://github.com/Khan/perseus/commit/64ea2ee86264a20f1d0e34968831945fea8ed36b) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove usage of findDOMNode in text-input component

-   [#1906](https://github.com/Khan/perseus/pull/1906) [`799ffe4a5`](https://github.com/Khan/perseus/commit/799ffe4a50e3e3bc435d0ef96388c1e8fae2167d) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - update moveable point component and use control point method to have optional params

*   [#1895](https://github.com/Khan/perseus/pull/1895) [`841551a65`](https://github.com/Khan/perseus/commit/841551a65732a276266690ddaaa51a3810398d03) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove unused fields from `answerArea` when parsing `PerseusItem`s.

-   [#1921](https://github.com/Khan/perseus/pull/1921) [`8ec06f444`](https://github.com/Khan/perseus/commit/8ec06f444d8f4559eda5c3dbf189e5183b1c5b42) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Inline widget version into Expression widget parser.

*   [#1914](https://github.com/Khan/perseus/pull/1914) [`3e98b7cd3`](https://github.com/Khan/perseus/commit/3e98b7cd300052eeacbe9fcdbd312091c678107b) Thanks [@handeyeco](https://github.com/handeyeco)! - Add tests for propUpgrades functions (and remove underscore usage)

-   [#1908](https://github.com/Khan/perseus/pull/1908) [`7f2866cf4`](https://github.com/Khan/perseus/commit/7f2866cf401aa4fc7a3b2b15d8cdc247a953e9f8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Migrate expression widget options to the latest version in parseAndTypecheckPerseusItem (not yet used in production).

-   Updated dependencies [[`88ba71bef`](https://github.com/Khan/perseus/commit/88ba71bef0cdd75fa0c8b467dcea2cccc637d034)]:
    -   @khanacademy/kas@0.4.2
    -   @khanacademy/simple-markdown@0.13.6
    -   @khanacademy/pure-markdown@0.3.13

## 43.0.1

### Patch Changes

-   [#1896](https://github.com/Khan/perseus/pull/1896) [`56fd44806`](https://github.com/Khan/perseus/commit/56fd448063b2e13c5e9cb9e1874c12494c6f0e34) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing intersecting polygon sides issues for unlimited sided polygon.

*   [#1894](https://github.com/Khan/perseus/pull/1894) [`01edfb8be`](https://github.com/Khan/perseus/commit/01edfb8be849f869c26ada923e275648780d36f3) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Add comment about making translation tickets

-   [#1875](https://github.com/Khan/perseus/pull/1875) [`28cae9d2a`](https://github.com/Khan/perseus/commit/28cae9d2afe65e1345906de8106d349c93ddb97c) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Labels] Count lone unescaped \$ as regular dollar signs in TeX

## 43.0.0

### Major Changes

-   [#1905](https://github.com/Khan/perseus/pull/1905) [`9c225f936`](https://github.com/Khan/perseus/commit/9c225f9365cbb2e92bba3bd67b1abde724809367) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - We're reverting work done for the Server Side Scoring and Input Number Conversion projects.

### Minor Changes

-   [#1883](https://github.com/Khan/perseus/pull/1883) [`adad642ab`](https://github.com/Khan/perseus/commit/adad642ab0ae95de6600e7018f0aff836acc5911) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Introduces a validation function for the matrix widget (extracted from matrix scoring function).

*   [#1878](https://github.com/Khan/perseus/pull/1878) [`a27f23bb4`](https://github.com/Khan/perseus/commit/a27f23bb48e585aa2229975b1779161b921cbd9d) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add expression validator function

### Patch Changes

-   [#1890](https://github.com/Khan/perseus/pull/1890) [`0afb1a4f7`](https://github.com/Khan/perseus/commit/0afb1a4f70e35de7e2b04ee1af835a0ebe84bbe5) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Labels + Aria] Create math only parser to help parse TeX how we want

*   [#1889](https://github.com/Khan/perseus/pull/1889) [`55a532175`](https://github.com/Khan/perseus/commit/55a532175192bfee3dc550c7eb7ce74d4a6542a9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: enable strict typechecking of function parameters

-   [#1852](https://github.com/Khan/perseus/pull/1852) [`4b8836b84`](https://github.com/Khan/perseus/commit/4b8836b846c4f6adc6f4bb9c204deedb019c9f51) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding open and closing behavior to unlimited polygon graph type.

-   Updated dependencies [[`55a532175`](https://github.com/Khan/perseus/commit/55a532175192bfee3dc550c7eb7ce74d4a6542a9)]:
    -   @khanacademy/kas@0.4.1
    -   @khanacademy/math-input@21.1.5
    -   @khanacademy/simple-markdown@0.13.5
    -   @khanacademy/pure-markdown@0.3.12

## 42.0.3

### Patch Changes

-   [#1887](https://github.com/Khan/perseus/pull/1887) [`4c2db8d38`](https://github.com/Khan/perseus/commit/4c2db8d384f5542cfc7f6aafd8294049a7afe1c3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add snapshot tests for `parseAndTypecheckPerseusItem`.

*   [#1872](https://github.com/Khan/perseus/pull/1872) [`7ca5bbf0e`](https://github.com/Khan/perseus/commit/7ca5bbf0e0f5c24a0bda5de9142703a913ce3fa8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: make the exhaustive test tool for PerseusItem parsing find the shortest input file that repros each failure

-   [#1871](https://github.com/Khan/perseus/pull/1871) [`500315145`](https://github.com/Khan/perseus/commit/5003151457ce737056950192225cb0ac522571a6) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add regression tests for PerseusItem parser

*   [#1877](https://github.com/Khan/perseus/pull/1877) [`44933f88e`](https://github.com/Khan/perseus/commit/44933f88e90c4b8f15dc2d1d39a4297d69e21c39) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add README.md for packages/perseus/src/util/parse-perseus-json

-   [#1888](https://github.com/Khan/perseus/pull/1888) [`d0e7a0383`](https://github.com/Khan/perseus/commit/d0e7a0383002414d874297ccc88bf5c9863b4ea5) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Hypothesis

## 42.0.2

### Patch Changes

-   [#1884](https://github.com/Khan/perseus/pull/1884) [`b4cf444e9`](https://github.com/Khan/perseus/commit/b4cf444e962b5e4c152cad6507ddb63515fc305e) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensuring UserInput and Rubric widget keys match for edge cases

## 42.0.1

### Patch Changes

-   [#1879](https://github.com/Khan/perseus/pull/1879) [`04d6e60de`](https://github.com/Khan/perseus/commit/04d6e60de2b9176f546a7058038a10689e52f9ac) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing conflicts that arose from scoring and widget conversion efforts

## 42.0.0

### Major Changes

-   [#1753](https://github.com/Khan/perseus/pull/1753) [`c1ba55fc0`](https://github.com/Khan/perseus/commit/c1ba55fc0247e16d9a78558721969382ee6992f8) Thanks [@handeyeco](https://github.com/handeyeco)! - Change ServerItemRenderer scoring APIs to externalize scoring

### Patch Changes

-   [#1864](https://github.com/Khan/perseus/pull/1864) [`7b18e94d7`](https://github.com/Khan/perseus/commit/7b18e94d7d2102669b3afde7988c63fd3de8b568) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add script for exhaustive testing of PerseusItem parser

*   [#1865](https://github.com/Khan/perseus/pull/1865) [`ec5f8773e`](https://github.com/Khan/perseus/commit/ec5f8773e97c8357b14e525c03fcb5842c0db6aa) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Require \$ to display TeX in axis labels

-   [#1866](https://github.com/Khan/perseus/pull/1866) [`94eba15ca`](https://github.com/Khan/perseus/commit/94eba15cacf904daabce378d080291613490c4a1) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing a regression and a bug in the Input Conversion Logic

*   [#1860](https://github.com/Khan/perseus/pull/1860) [`9c2289b3f`](https://github.com/Khan/perseus/commit/9c2289b3fb0e415c4cef979ab146dc583ef91b7d) Thanks [@handeyeco](https://github.com/handeyeco)! - Rename AI util files

-   [#1858](https://github.com/Khan/perseus/pull/1858) [`5e930cebe`](https://github.com/Khan/perseus/commit/5e930cebec1e7cac9d9a49214b2cbe036da482b0) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Util function to generate spoken math + use it within Locked Point aria labels

*   [#1867](https://github.com/Khan/perseus/pull/1867) [`c303009f5`](https://github.com/Khan/perseus/commit/c303009f54b90bf006cce01acf82b886d19472f5) Thanks [@nishasy](https://github.com/nishasy)! - [SR] Represent point order in interactive elements' aria labels

-   [#1873](https://github.com/Khan/perseus/pull/1873) [`def463014`](https://github.com/Khan/perseus/commit/def46301492122490183a72f6b17050b0a329e00) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [BUGFIX] - Adjust parameter name in srPointAtCoordinates to account for variable name conflict

*   [#1854](https://github.com/Khan/perseus/pull/1854) [`ef0ad9883`](https://github.com/Khan/perseus/commit/ef0ad9883d57115edc0e8c9d73b4abda061aba57) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Add math descriptions to locked line aria labels

## 41.5.0

### Minor Changes

-   [#1731](https://github.com/Khan/perseus/pull/1731) [`27126aa00`](https://github.com/Khan/perseus/commit/27126aa00b92ce1facd97abd38989e6981836e3f) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Conversion of Input Number to Numeric Input

### Patch Changes

-   [#1846](https://github.com/Khan/perseus/pull/1846) [`8eb1ff5d1`](https://github.com/Khan/perseus/commit/8eb1ff5d10cc9572682c7283d52d7d96e14e9fd6) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add widget parsers for ADR 773.

*   [#1839](https://github.com/Khan/perseus/pull/1839) [`150888870`](https://github.com/Khan/perseus/commit/150888870b4934e555cd355c58e6f71f9da21463) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Util function to generate spoken math + use it within Locked Point aria labels

## 41.4.0

### Minor Changes

-   [#1849](https://github.com/Khan/perseus/pull/1849) [`f7160d66f`](https://github.com/Khan/perseus/commit/f7160d66f6e0185dd11d8b802ad88f94cf4b92dd) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Introduce validation function for `table` widget - useful for checking if the learner has filled in the table sufficiently to score it (fully client-side)

### Patch Changes

-   [#1856](https://github.com/Khan/perseus/pull/1856) [`281f5647e`](https://github.com/Khan/perseus/commit/281f5647ea2cc6a944651466f0841140a7bc7d7b) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Fix bug that's causing the editor to crash when the label input is empty (and on load)

-   Updated dependencies [[`46dc13f10`](https://github.com/Khan/perseus/commit/46dc13f10b97c22537e70e106540aa754c75b7b0)]:
    -   @khanacademy/kas@0.4.0

## 41.3.0

### Minor Changes

-   [#1848](https://github.com/Khan/perseus/pull/1848) [`55371ded7`](https://github.com/Khan/perseus/commit/55371ded7a7ff882979022d341026a21637f22ee) Thanks [@Myranae](https://github.com/Myranae)! - Rename all validator functions and related code to reference scoring instead

*   [#1754](https://github.com/Khan/perseus/pull/1754) [`77f1bf98f`](https://github.com/Khan/perseus/commit/77f1bf98fc9027464f2a83967d2a30dba27ee88c) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Adds the getPromptJSON utility method to the renderer and every widget. It can be used to get a JSON representation of the exercise to pass to an LLM.

### Patch Changes

-   [#1844](https://github.com/Khan/perseus/pull/1844) [`092c81f6c`](https://github.com/Khan/perseus/commit/092c81f6ce0ae597e7dabf597d76642abebdf401) Thanks [@Myranae](https://github.com/Myranae)! - Update Radio's userInput and rubric objects and types

*   [#1837](https://github.com/Khan/perseus/pull/1837) [`80f0480e6`](https://github.com/Khan/perseus/commit/80f0480e6dc5fd45e2a870c323b67decc1e8d254) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Type widget exports using 'satisfies' keyword instead of 'as'

-   [#1785](https://github.com/Khan/perseus/pull/1785) [`32b27322c`](https://github.com/Khan/perseus/commit/32b27322c78fc818900d3c48dc738cb50d086505) Thanks [@benchristel](https://github.com/benchristel)! - Internal: add a parsing layer to typecheck PerseusItem data at runtime (ADR #773). The parsing code is not used yet.

*   [#1838](https://github.com/Khan/perseus/pull/1838) [`08fa66103`](https://github.com/Khan/perseus/commit/08fa6610346debf178edb944d7570cdb7d98af6a) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Introduce a PerseusArticle type

-   [#1825](https://github.com/Khan/perseus/pull/1825) [`3dd1fa5ce`](https://github.com/Khan/perseus/commit/3dd1fa5cea46e7c90db8d0e1efdf0e8c449853a7) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding stronger typing to expression editor issues.

*   [#1847](https://github.com/Khan/perseus/pull/1847) [`dcb4b27b3`](https://github.com/Khan/perseus/commit/dcb4b27b3dbd3f8757cd015a390e8badd30dcd4f) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Labels] Allow the usage of `{$}` to denote actual dollar signs within locked label TeX

-   [#1850](https://github.com/Khan/perseus/pull/1850) [`61dbd4a2c`](https://github.com/Khan/perseus/commit/61dbd4a2cb985887de391ea9fd9839770d0deef8) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Export WidgetPromptJSON type so it is accessible

*   [#1842](https://github.com/Khan/perseus/pull/1842) [`cf2ea471e`](https://github.com/Khan/perseus/commit/cf2ea471e7d38cf8f0cd45ac0962eef6fa270b8a) Thanks [@MikeKlemarewski](https://github.com/MikeKlemarewski)! - Fix function signature of getUserInputFromProps for radio widget

## 41.2.0

### Minor Changes

-   [#1834](https://github.com/Khan/perseus/pull/1834) [`429b9cc15`](https://github.com/Khan/perseus/commit/429b9cc15e5d69ad10b42db0016ba21992343267) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figures] Use \$ symbols to denote TeX within locked labels and locked figure labels

### Patch Changes

-   [#1833](https://github.com/Khan/perseus/pull/1833) [`122b3cc1b`](https://github.com/Khan/perseus/commit/122b3cc1b9b233e1014ec2176319af8bbb0c54ce) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removal of unused MathJax2 initialization

## 41.1.1

### Patch Changes

-   [#1818](https://github.com/Khan/perseus/pull/1818) [`8aaf29670`](https://github.com/Khan/perseus/commit/8aaf2967088e55e6907ef4b01411d6e9579b4677) Thanks [@Myranae](https://github.com/Myranae)! - Refine Interactive Graph's Rubric type

*   [#1829](https://github.com/Khan/perseus/pull/1829) [`f6b66b001`](https://github.com/Khan/perseus/commit/f6b66b00186875fd1d61e5d217b472a9a4e2cdf9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor parsePerseusItem and add tests

## 41.1.0

### Minor Changes

-   [#1821](https://github.com/Khan/perseus/pull/1821) [`b14d19160`](https://github.com/Khan/perseus/commit/b14d19160f6461c90290500519fe9d54bbc70c11) Thanks [@handeyeco](https://github.com/handeyeco)! - Export PerseusDependenciesV2 from Perseus

## 41.0.0

### Major Changes

-   [#1793](https://github.com/Khan/perseus/pull/1793) [`486e4cdc1`](https://github.com/Khan/perseus/commit/486e4cdc1196e78101cd9067f37888881fd58f2b) Thanks [@handeyeco](https://github.com/handeyeco)! - Move useVideo from v1 dependency to v2 dependency

### Minor Changes

-   [#1817](https://github.com/Khan/perseus/pull/1817) [`22d1c0229`](https://github.com/Khan/perseus/commit/22d1c0229e52fc2dc6bc9f38a3ca400c6e4a3884) Thanks [@benchristel](https://github.com/benchristel)! - Add screenreader description for the interactive elements of point graphs

*   [#1812](https://github.com/Khan/perseus/pull/1812) [`33891dc0b`](https://github.com/Khan/perseus/commit/33891dc0b5e477b0b6db2f0d3733d81215d13ebe) Thanks [@benchristel](https://github.com/benchristel)! - Add a screenreader-accessible label to movable points on interactive graphs

### Patch Changes

-   [#1815](https://github.com/Khan/perseus/pull/1815) [`2c402198c`](https://github.com/Khan/perseus/commit/2c402198c00b1eb342a799820a58d49ec5d9d9f4) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor interactive graph components to support whole-graph screenreader descriptions

*   [#1802](https://github.com/Khan/perseus/pull/1802) [`d6381f773`](https://github.com/Khan/perseus/commit/d6381f7737ff44f1ec3d91c4ab25ce51f47b35b9) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Improve prop types for various components

-   [#1814](https://github.com/Khan/perseus/pull/1814) [`035191c9e`](https://github.com/Khan/perseus/commit/035191c9ec0c70db062cdfb44cdee69682edcbcf) Thanks [@nedredmond](https://github.com/nedredmond)! - Wraps a text node in a `span` to reduce bugs caused by Google Translate

-   Updated dependencies [[`d6381f773`](https://github.com/Khan/perseus/commit/d6381f7737ff44f1ec3d91c4ab25ce51f47b35b9)]:
    -   @khanacademy/math-input@21.1.4

## 40.0.0

### Major Changes

-   [#1803](https://github.com/Khan/perseus/pull/1803) [`eecfa54dd`](https://github.com/Khan/perseus/commit/eecfa54dd7810a98999e68054c9483959d7c0bd9) Thanks [@handeyeco](https://github.com/handeyeco)! - Refine exports of icon paths from Perseus

*   [#1806](https://github.com/Khan/perseus/pull/1806) [`666a1e1f4`](https://github.com/Khan/perseus/commit/666a1e1f452e7c2c041c4f339c25cb30efbd946f) Thanks [@handeyeco](https://github.com/handeyeco)! - Scope exports from grapher's util

-   [#1804](https://github.com/Khan/perseus/pull/1804) [`6907fd4fc`](https://github.com/Khan/perseus/commit/6907fd4fca22ab16466e8ee718058943c04c79f8) Thanks [@handeyeco](https://github.com/handeyeco)! - Move contants file from perseus to perseus-editor

*   [#1801](https://github.com/Khan/perseus/pull/1801) [`ed088a629`](https://github.com/Khan/perseus/commit/ed088a629c77619740a8c902ad769ed8d3622367) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleanup global-styles and global-constants exports from Perseus

-   [#1805](https://github.com/Khan/perseus/pull/1805) [`faf62afd0`](https://github.com/Khan/perseus/commit/faf62afd094a758e376c5a8ac2acce140dedffdd) Thanks [@handeyeco](https://github.com/handeyeco)! - Scope sizing-utils exports to the essentials

### Minor Changes

-   [#1764](https://github.com/Khan/perseus/pull/1764) [`c2e678e5c`](https://github.com/Khan/perseus/commit/c2e678e5c109a8e0161907fea54aacb572e16bb3) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding new interactive graph type "unlimited-points" for mafs.

### Patch Changes

-   [#1791](https://github.com/Khan/perseus/pull/1791) [`b119147fc`](https://github.com/Khan/perseus/commit/b119147fc042bf71193d61f9cea99b5f3d73b484) Thanks [@handeyeco](https://github.com/handeyeco)! - Check types for import/no-extraneous-dependencies eslint check

*   [#1795](https://github.com/Khan/perseus/pull/1795) [`f1aaf4f2b`](https://github.com/Khan/perseus/commit/f1aaf4f2b0ff2eedbd2f41aa67a7ee86363fbc2d) Thanks [@benchristel](https://github.com/benchristel)! - Refactor MovablePoint to useControlPoint

*   Updated dependencies [[`14d0764e4`](https://github.com/Khan/perseus/commit/14d0764e4498dae81921a91e5202291461b52374), [`b119147fc`](https://github.com/Khan/perseus/commit/b119147fc042bf71193d61f9cea99b5f3d73b484)]:
    -   @khanacademy/perseus-linter@1.2.4
    -   @khanacademy/kas@0.3.16
    -   @khanacademy/keypad-context@1.0.4
    -   @khanacademy/kmath@0.1.16
    -   @khanacademy/math-input@21.1.3
    -   @khanacademy/perseus-core@1.5.3
    -   @khanacademy/pure-markdown@0.3.11
    -   @khanacademy/simple-markdown@0.13.4

## 39.0.1

### Patch Changes

-   [#1766](https://github.com/Khan/perseus/pull/1766) [`39e1292a9`](https://github.com/Khan/perseus/commit/39e1292a9d93453037b77c157ee5421ed23b88ad) Thanks [@Myranae](https://github.com/Myranae)! - Refine iFrame's Rubric type

*   [#1799](https://github.com/Khan/perseus/pull/1799) [`f3139edfe`](https://github.com/Khan/perseus/commit/f3139edfeb5f8b6faf0e537961165e3d3499c30b) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change functional components to use default parameters instead of deprecated 'defaultProps'

-   [#1765](https://github.com/Khan/perseus/pull/1765) [`5cf8d975b`](https://github.com/Khan/perseus/commit/5cf8d975b249e103e4f439b2682741c25a0b4084) Thanks [@Myranae](https://github.com/Myranae)! - Refine Sorter's Rubric type

*   [#1758](https://github.com/Khan/perseus/pull/1758) [`d6edf18ef`](https://github.com/Khan/perseus/commit/d6edf18ef07c6b82ae585e77d75e9132d554baf5) Thanks [@Myranae](https://github.com/Myranae)! - Refine Radio's Rubric and UserInput types

-   [#1743](https://github.com/Khan/perseus/pull/1743) [`5ea5d5927`](https://github.com/Khan/perseus/commit/5ea5d592755bd5b2889547718fc39523e5595ea1) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - BUGFIX - [Numeric Input] - Check for wrong answers when scoring

*   [#1760](https://github.com/Khan/perseus/pull/1760) [`9426509cd`](https://github.com/Khan/perseus/commit/9426509cdcdc9c51dfd957e0e51f6bac0e11ffe5) Thanks [@Myranae](https://github.com/Myranae)! - Refine Matrix's Rubric and UserInput types

-   [#1761](https://github.com/Khan/perseus/pull/1761) [`dbe17d1ee`](https://github.com/Khan/perseus/commit/dbe17d1ee9c22d11ec916e898cb5ca4a01409896) Thanks [@Myranae](https://github.com/Myranae)! - Refine NumericInput's Rubric type

-   Updated dependencies [[`f3139edfe`](https://github.com/Khan/perseus/commit/f3139edfeb5f8b6faf0e537961165e3d3499c30b)]:
    -   @khanacademy/math-input@21.1.2

## 39.0.0

### Major Changes

-   [#1740](https://github.com/Khan/perseus/pull/1740) [`c6ee2662a`](https://github.com/Khan/perseus/commit/c6ee2662a18e6703c3a7816d5fb89a70e0f9f50b) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove external-facing but unused API (getGrammarTypeForPath)

### Minor Changes

-   [#1741](https://github.com/Khan/perseus/pull/1741) [`3e48b2c26`](https://github.com/Khan/perseus/commit/3e48b2c26fbd1f649ce3878468e06043b88b0949) Thanks [@handeyeco](https://github.com/handeyeco)! - Scope reviewModeRubric to just the component that uses it (Radio)

*   [#1745](https://github.com/Khan/perseus/pull/1745) [`5cbbeebdf`](https://github.com/Khan/perseus/commit/5cbbeebdf368a06c318940f477af08fd73a84e66) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - adds appearance description to aria label

### Patch Changes

-   [#1782](https://github.com/Khan/perseus/pull/1782) [`ea7ede69f`](https://github.com/Khan/perseus/commit/ea7ede69fc8b5265162cfbfedf863766fa1e0aee) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleanup widget option types

*   [#1781](https://github.com/Khan/perseus/pull/1781) [`f220366d0`](https://github.com/Khan/perseus/commit/f220366d0b3550a84b0d744119331d3307348c34) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused types

-   [#1744](https://github.com/Khan/perseus/pull/1744) [`236ef4458`](https://github.com/Khan/perseus/commit/236ef4458aaffc9b6265e72dc64cb1ee3a21a71c) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleanup: remove scorePreview and refine some types

*   [#1777](https://github.com/Khan/perseus/pull/1777) [`cf57871df`](https://github.com/Khan/perseus/commit/cf57871df1d0eb63be2b83b8c5dda5f4f1f709ad) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused styles constants

-   [#1776](https://github.com/Khan/perseus/pull/1776) [`d05a4a228`](https://github.com/Khan/perseus/commit/d05a4a22895c2c939e5c90a9b412ddfaaa0ba2f0) Thanks [@handeyeco](https://github.com/handeyeco)! - Don't export things that aren't used externally

*   [#1778](https://github.com/Khan/perseus/pull/1778) [`8eacf0bda`](https://github.com/Khan/perseus/commit/8eacf0bda557c459be996b8c66a0fd93ad797b39) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused dead code

-   [#1774](https://github.com/Khan/perseus/pull/1774) [`cb3b8f3ea`](https://github.com/Khan/perseus/commit/cb3b8f3ea58e147d402238994227284e8a21ba51) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove duplicate export on MovablePoint

*   [#1790](https://github.com/Khan/perseus/pull/1790) [`c27ee11bc`](https://github.com/Khan/perseus/commit/c27ee11bc69ff9dcf89814f9f66b4e1b3508f129) Thanks [@handeyeco](https://github.com/handeyeco)! - Revert process check PR (#1784)

-   [#1789](https://github.com/Khan/perseus/pull/1789) [`0587dc04b`](https://github.com/Khan/perseus/commit/0587dc04b770524cce8c603fcd90e7c25844be46) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove isMobile from Dependencies since it's now on APIOptions

*   [#1780](https://github.com/Khan/perseus/pull/1780) [`6729af8c8`](https://github.com/Khan/perseus/commit/6729af8c8af8617f7f7159976efb2989dc925909) Thanks [@handeyeco](https://github.com/handeyeco)! - Don't export types that aren't used externally

-   [#1759](https://github.com/Khan/perseus/pull/1759) [`69f3facad`](https://github.com/Khan/perseus/commit/69f3facadd0dd38ef98c4ba6e04461d2bbe92578) Thanks [@handeyeco](https://github.com/handeyeco)! - Clear seemingly useless widget rubrics

-   Updated dependencies [[`e8160105c`](https://github.com/Khan/perseus/commit/e8160105c967143b593954d967504dcbeab59468), [`f220366d0`](https://github.com/Khan/perseus/commit/f220366d0b3550a84b0d744119331d3307348c34), [`d05a4a228`](https://github.com/Khan/perseus/commit/d05a4a22895c2c939e5c90a9b412ddfaaa0ba2f0), [`8eacf0bda`](https://github.com/Khan/perseus/commit/8eacf0bda557c459be996b8c66a0fd93ad797b39), [`c27ee11bc`](https://github.com/Khan/perseus/commit/c27ee11bc69ff9dcf89814f9f66b4e1b3508f129), [`6729af8c8`](https://github.com/Khan/perseus/commit/6729af8c8af8617f7f7159976efb2989dc925909), [`c91cba9e0`](https://github.com/Khan/perseus/commit/c91cba9e01bc391accac2014ed3c87b42ba174fd)]:
    -   @khanacademy/math-input@21.1.1
    -   @khanacademy/perseus-linter@1.2.3

## 38.0.1

### Patch Changes

-   [#1751](https://github.com/Khan/perseus/pull/1751) [`c95d08056`](https://github.com/Khan/perseus/commit/c95d0805624f553718ec2c1a18108cc86e712f93) Thanks [@Myranae](https://github.com/Myranae)! - Refine InputNumber's rubric type

*   [#1756](https://github.com/Khan/perseus/pull/1756) [`3a208ba12`](https://github.com/Khan/perseus/commit/3a208ba127da6145dd26ef80c7fd3b2809a1b768) Thanks [@Myranae](https://github.com/Myranae)! - Refine LabelImage's Rubric type

-   [#1762](https://github.com/Khan/perseus/pull/1762) [`a0f438fd7`](https://github.com/Khan/perseus/commit/a0f438fd7ef564e2df348c2f42809f46c7216194) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - BUGFIX - [Number Line] - Some exercises with fractions wouldn't render

-   Updated dependencies [[`81ee69b0a`](https://github.com/Khan/perseus/commit/81ee69b0aa5fd5746a63567dce633ae0358d7ff9), [`93bd39b6b`](https://github.com/Khan/perseus/commit/93bd39b6b3d7751ef269bd2ac8b7380c52886921)]:
    -   @khanacademy/kas@0.3.15

## 38.0.0

### Major Changes

-   [#1717](https://github.com/Khan/perseus/pull/1717) [`8a40e99e6`](https://github.com/Khan/perseus/commit/8a40e99e6cd6dd2424d84ec4d03744984aa68275) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove duplicate WidgetDict type and bespoke typings of `widgets` in favour of `PerseusWidgetsMap` type.

### Patch Changes

-   [#1752](https://github.com/Khan/perseus/pull/1752) [`c4d96ccaf`](https://github.com/Khan/perseus/commit/c4d96ccaf941638d6a24b29d8d91111581cca1be) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - BUGFIX - [Number Line] - Tick labels not showing in some exercises

*   [#1730](https://github.com/Khan/perseus/pull/1730) [`2cc20b32e`](https://github.com/Khan/perseus/commit/2cc20b32efc0e03f3e87f465d02bcfc29b3882f9) Thanks [@Myranae](https://github.com/Myranae)! - Refine Grapher types and clean up relevant code

## 37.0.1

### Patch Changes

-   [#1742](https://github.com/Khan/perseus/pull/1742) [`f383d4399`](https://github.com/Khan/perseus/commit/f383d4399d16ee31ad8e24867b0d171c160a1f1b) Thanks [@handeyeco](https://github.com/handeyeco)! - Move getOneCorrectAnswerFromRubric from React components to WidgetExports

*   [#1732](https://github.com/Khan/perseus/pull/1732) [`c57e114f2`](https://github.com/Khan/perseus/commit/c57e114f25cfa7d95508d4244c28e00b10e9d130) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding Unlimited Polygon feature flag.

-   [#1736](https://github.com/Khan/perseus/pull/1736) [`5e30fcde8`](https://github.com/Khan/perseus/commit/5e30fcde8a0692b259955a95a9a22d9b7c7e75f9) Thanks [@handeyeco](https://github.com/handeyeco)! - Make validator files be ts instead of tsx

## 37.0.0

### Major Changes

-   [#1715](https://github.com/Khan/perseus/pull/1715) [`5ecfd4455`](https://github.com/Khan/perseus/commit/5ecfd44552e8021389aede22ee189f0262327497) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove validation logic from widgets' React component

### Minor Changes

-   [#1618](https://github.com/Khan/perseus/pull/1618) [`147f9a17d`](https://github.com/Khan/perseus/commit/147f9a17dc953a7bf24e6cc60a46589471a1e82c) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - add scientific notation button / toggle to basic keypad

*   [#1733](https://github.com/Khan/perseus/pull/1733) [`74ba298fa`](https://github.com/Khan/perseus/commit/74ba298faaeb8adb1b403c837e8daaafc2eb5c94) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - reverts scientific option addition to keypad

### Patch Changes

-   [#1728](https://github.com/Khan/perseus/pull/1728) [`22ee7bc0d`](https://github.com/Khan/perseus/commit/22ee7bc0def5a15cb5390f0c932b84fe93cbe6f5) Thanks [@Myranae](https://github.com/Myranae)! - Refine Dropdown's Rubric type and update associated test

*   [#1734](https://github.com/Khan/perseus/pull/1734) [`92c4e6215`](https://github.com/Khan/perseus/commit/92c4e62153cc83eab1116fccf2d353496c0f220a) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Fix to account for recent cheat attempts

-   [#1695](https://github.com/Khan/perseus/pull/1695) [`387273b07`](https://github.com/Khan/perseus/commit/387273b07f80f364cabd0de65a1831fc48a8fac5) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - BUGFIX: Left-most digit in Number Line widget is misaligned

-   Updated dependencies [[`147f9a17d`](https://github.com/Khan/perseus/commit/147f9a17dc953a7bf24e6cc60a46589471a1e82c), [`74ba298fa`](https://github.com/Khan/perseus/commit/74ba298faaeb8adb1b403c837e8daaafc2eb5c94)]:
    -   @khanacademy/math-input@21.1.0

## 36.1.2

### Patch Changes

-   [#1666](https://github.com/Khan/perseus/pull/1666) [`c2b1d8d05`](https://github.com/Khan/perseus/commit/c2b1d8d05a71f1c58cefe02498074987fe6fdcd2) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixed bug related to Angle Equation and refactored Angle Equation logic.

*   [#1726](https://github.com/Khan/perseus/pull/1726) [`65497a600`](https://github.com/Khan/perseus/commit/65497a6007fed7be0775c49538e0f09830109fa1) Thanks [@Myranae](https://github.com/Myranae)! - Refine CS-Program's Rubric type

-   [#1725](https://github.com/Khan/perseus/pull/1725) [`08ad41b92`](https://github.com/Khan/perseus/commit/08ad41b9260db8b34e7a79e562f3fcd464104864) Thanks [@Myranae](https://github.com/Myranae)! - Refine Categorizer's Rubric and UserInput types

*   [#1723](https://github.com/Khan/perseus/pull/1723) [`d4f4e2be1`](https://github.com/Khan/perseus/commit/d4f4e2be1408c4531a146bcd496344a629d90bd1) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating event data sent within interactive graph

*   Updated dependencies [[`d4f4e2be1`](https://github.com/Khan/perseus/commit/d4f4e2be1408c4531a146bcd496344a629d90bd1)]:
    -   @khanacademy/perseus-core@1.5.2
    -   @khanacademy/kas@0.3.14
    -   @khanacademy/keypad-context@1.0.3
    -   @khanacademy/kmath@0.1.15
    -   @khanacademy/math-input@21.0.4
    -   @khanacademy/perseus-linter@1.2.2
    -   @khanacademy/pure-markdown@0.3.10
    -   @khanacademy/simple-markdown@0.13.3

## 36.1.1

### Patch Changes

-   [#1692](https://github.com/Khan/perseus/pull/1692) [`cde39a896`](https://github.com/Khan/perseus/commit/cde39a8963f3e2d34d2de85c6b128ec005ea3f21) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fix for Axis Tick Labels in Interactive Graph to handle floating point issues when working with decimals.

*   [#1716](https://github.com/Khan/perseus/pull/1716) [`b22b053f6`](https://github.com/Khan/perseus/commit/b22b053f60c5ee8bc3f9150ae7f37c4e792e4caa) Thanks [@Myranae](https://github.com/Myranae)! - Refactor parsePerseusItem to make it more resilient

## 36.1.0

### Minor Changes

-   [#1675](https://github.com/Khan/perseus/pull/1675) [`2ff9ae90e`](https://github.com/Khan/perseus/commit/2ff9ae90ed65bbe6c4ec8c023298f130d27591cc) Thanks [@MrNickBreen](https://github.com/MrNickBreen)! - Adds getImagesWithoutAltData

*   [#1701](https://github.com/Khan/perseus/pull/1701) [`da44c4a3b`](https://github.com/Khan/perseus/commit/da44c4a3b7cd3413df6aee477f0391c583547936) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - In unlimited point graphs focus point after added

### Patch Changes

-   [#1719](https://github.com/Khan/perseus/pull/1719) [`eb733b3ec`](https://github.com/Khan/perseus/commit/eb733b3ec2e3354a0c4647e9993b6f08a1b77e4a) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating interactive graph to log telementry when the widget is rendered.

-   Updated dependencies [[`eb733b3ec`](https://github.com/Khan/perseus/commit/eb733b3ec2e3354a0c4647e9993b6f08a1b77e4a)]:
    -   @khanacademy/perseus-core@1.5.1
    -   @khanacademy/kas@0.3.13
    -   @khanacademy/keypad-context@1.0.2
    -   @khanacademy/kmath@0.1.14
    -   @khanacademy/math-input@21.0.3
    -   @khanacademy/perseus-linter@1.2.1
    -   @khanacademy/pure-markdown@0.3.9
    -   @khanacademy/simple-markdown@0.13.2

## 36.0.0

### Major Changes

-   [#1696](https://github.com/Khan/perseus/pull/1696) [`3e1697229`](https://github.com/Khan/perseus/commit/3e16972293b757e8631f4c5d8c3fb121babf5324) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove deprecated `Util.widgetShouldHighlight` function

### Minor Changes

-   [#1696](https://github.com/Khan/perseus/pull/1696) [`3e1697229`](https://github.com/Khan/perseus/commit/3e16972293b757e8631f4c5d8c3fb121babf5324) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Migrate `Widget` type to be an TypeScript `interface` so each widget can declare it implements it explicitly.

### Patch Changes

-   [#1697](https://github.com/Khan/perseus/pull/1697) [`b9d84ccba`](https://github.com/Khan/perseus/commit/b9d84ccba8df83df4d2a042f730707e5fa6e562b) Thanks [@Myranae](https://github.com/Myranae)! - Refactor cs-program to use a getUserInputFunction

*   [#1713](https://github.com/Khan/perseus/pull/1713) [`bcd32425c`](https://github.com/Khan/perseus/commit/bcd32425cbf4c74646ee66f998294c2f9cd3253d) Thanks [@handeyeco](https://github.com/handeyeco)! - Some minor cleanup related to validators

-   [#1708](https://github.com/Khan/perseus/pull/1708) [`8e95e00c4`](https://github.com/Khan/perseus/commit/8e95e00c4decf76f443d286cae29cc4ebf6284b5) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the orderer widget and add tests

## 35.1.1

### Patch Changes

-   [#1694](https://github.com/Khan/perseus/pull/1694) [`d0aa0cc0c`](https://github.com/Khan/perseus/commit/d0aa0cc0cff9fab6f3798cd7c03300f863d02e20) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fix for Axis Tick Labels in Interactive Graph to hide the first negative tick step on the yAxis if it is within the graph

## 35.1.0

### Minor Changes

-   [#1687](https://github.com/Khan/perseus/pull/1687) [`c0cbb484a`](https://github.com/Khan/perseus/commit/c0cbb484af491b6451a23db3a29b31b3285ccdec) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Locked function aria labels (graph + editor)

*   [#1690](https://github.com/Khan/perseus/pull/1690) [`a65da60c2`](https://github.com/Khan/perseus/commit/a65da60c2b16f18c123b3a3befa880bd2d0a1854) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/edit/delete locked polygon labels

-   [#1683](https://github.com/Khan/perseus/pull/1683) [`2d7cadaf0`](https://github.com/Khan/perseus/commit/2d7cadaf0a7699a4f3d9203c9eb9d38ee0c42e6c) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Implement locked line aria label behavior on graph

*   [#1691](https://github.com/Khan/perseus/pull/1691) [`fc16bc77f`](https://github.com/Khan/perseus/commit/fc16bc77feabfbaf594cd26836d2c56dadbbca90) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Locked polygon aria labels (graph + editor)

-   [#1677](https://github.com/Khan/perseus/pull/1677) [`3c73f4aa4`](https://github.com/Khan/perseus/commit/3c73f4aa40b4912affa7ec3a71ce21a9cbf11af5) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Implement locked point aria label behavior on graph

*   [#1684](https://github.com/Khan/perseus/pull/1684) [`17ebfc0de`](https://github.com/Khan/perseus/commit/17ebfc0de9a89df44c65dfbc49fb74c6c7895ec2) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Locked line aria label editor UI

-   [#1685](https://github.com/Khan/perseus/pull/1685) [`b3de0d80e`](https://github.com/Khan/perseus/commit/b3de0d80ea4a8710000c56d8458eb31cbf11c3fc) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Implement locked vector aria labels (graph + editor)

*   [#1689](https://github.com/Khan/perseus/pull/1689) [`eda436f00`](https://github.com/Khan/perseus/commit/eda436f005544172e4eb443e903978e2c13d6afb) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] View locked polygon labels

-   [#1682](https://github.com/Khan/perseus/pull/1682) [`039e0a360`](https://github.com/Khan/perseus/commit/039e0a360e56044ce2b4a1decfd82e6c01841ea9) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Locked point aria label editor UI

*   [#1686](https://github.com/Khan/perseus/pull/1686) [`8230d96ee`](https://github.com/Khan/perseus/commit/8230d96ee03b421d8bb6dc823943faccf7908058) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Aria] Implement locked ellipse aria labels (graph + editor)

### Patch Changes

-   [#1702](https://github.com/Khan/perseus/pull/1702) [`30725ec88`](https://github.com/Khan/perseus/commit/30725ec8812c3431cbe721e29e578aefe60e867d) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out validation logic for NumberLine

*   [#1671](https://github.com/Khan/perseus/pull/1671) [`f326139ee`](https://github.com/Khan/perseus/commit/f326139ee6bf9680075eac6353b1e84c44fa3f77) Thanks [@handeyeco](https://github.com/handeyeco)! - Move and test Grapher's validator

-   [#1704](https://github.com/Khan/perseus/pull/1704) [`82e0ebd71`](https://github.com/Khan/perseus/commit/82e0ebd7101a98ee67487507e66f6ef6270aa0f7) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out validation logic from table

*   [#1664](https://github.com/Khan/perseus/pull/1664) [`c41e4b2f3`](https://github.com/Khan/perseus/commit/c41e4b2f35cd2036778c79e035d402dee7f12893) Thanks [@benchristel](https://github.com/benchristel)! - Omit unused data from interactive graph onChange callback

-   [#1678](https://github.com/Khan/perseus/pull/1678) [`49efaaff5`](https://github.com/Khan/perseus/commit/49efaaff5235bea1b6499df6a9d05fca7d022cd2) Thanks [@handeyeco](https://github.com/handeyeco)! - Port some tests to new custom matcher

*   [#1676](https://github.com/Khan/perseus/pull/1676) [`f5af24371`](https://github.com/Khan/perseus/commit/f5af2437133d68dcbaa42830850341c46d7affee) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove dead code from InteractiveGraph.validate()

-   [#1698](https://github.com/Khan/perseus/pull/1698) [`339a6db38`](https://github.com/Khan/perseus/commit/339a6db386b44f0481ea48dc9ea19b6debb4ae7c) Thanks [@handeyeco](https://github.com/handeyeco)! - Refine Expression's Rubric type

*   [#1700](https://github.com/Khan/perseus/pull/1700) [`493715e3d`](https://github.com/Khan/perseus/commit/493715e3d9a8892ae6f7e052b830e4d88367cd19) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out InteractiveGraph validator

-   [#1705](https://github.com/Khan/perseus/pull/1705) [`e432666fd`](https://github.com/Khan/perseus/commit/e432666fd1635d7c519bc9b5d402db081a54f1d3) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the iframe widget and add tests

*   [#1693](https://github.com/Khan/perseus/pull/1693) [`466d010c6`](https://github.com/Khan/perseus/commit/466d010c6dcf57e92c5e857d4c1c3829da238b61) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add color select to locked figure labels settings

-   [#1707](https://github.com/Khan/perseus/pull/1707) [`d3767f720`](https://github.com/Khan/perseus/commit/d3767f7209ea8263997cd8f08d7522a31d4db709) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out matcherValidator from Matcher

*   [#1670](https://github.com/Khan/perseus/pull/1670) [`463755970`](https://github.com/Khan/perseus/commit/463755970951a97db23baa5f73084549fe56c936) Thanks [@handeyeco](https://github.com/handeyeco)! - Split validation logic out of Matrix

-   [#1688](https://github.com/Khan/perseus/pull/1688) [`10ce86925`](https://github.com/Khan/perseus/commit/10ce869258bc8506aba848c06ada8e5ae5fca4ff) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the cs-program widget and add tests

*   [#1703](https://github.com/Khan/perseus/pull/1703) [`e818b0f15`](https://github.com/Khan/perseus/commit/e818b0f15b4862b23048cd157c2ea96ce8330c25) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out Plotter validator

## 35.0.0

### Major Changes

-   [#1668](https://github.com/Khan/perseus/pull/1668) [`063159313`](https://github.com/Khan/perseus/commit/063159313c8b146589912ce42c14f06aa23d3e51) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove scoreWidgets from ServerItemRenderer

*   [#1639](https://github.com/Khan/perseus/pull/1639) [`ae51ccdb8`](https://github.com/Khan/perseus/commit/ae51ccdb820894f6fc5c1b23556823efdd4edba6) Thanks [@handeyeco](https://github.com/handeyeco)! - Refactor virtally all widget types and consolidate user input

-   [#1661](https://github.com/Khan/perseus/pull/1661) [`391641acb`](https://github.com/Khan/perseus/commit/391641acb153d2d6c0f8c29f5026a392ac1b3a62) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused onInputError from APIOptions

### Minor Changes

-   [#1655](https://github.com/Khan/perseus/pull/1655) [`790e189a7`](https://github.com/Khan/perseus/commit/790e189a7fdcd215d78d1999879ab2fc7417e123) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/edit/delete locked ellipse labels

*   [#1653](https://github.com/Khan/perseus/pull/1653) [`ca4be05ab`](https://github.com/Khan/perseus/commit/ca4be05ab7367007330784796ad2561e3f5bb1c8) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] View locked ellipse labels

-   [#1652](https://github.com/Khan/perseus/pull/1652) [`1ed045583`](https://github.com/Khan/perseus/commit/1ed045583fec01be5baf5d4e86a8b582cbf782c2) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/edit/delete locked vector labels

*   [#1659](https://github.com/Khan/perseus/pull/1659) [`3dcb1fdf2`](https://github.com/Khan/perseus/commit/3dcb1fdf247eda0f0b78966daf04a9e4278d4373) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/edit/delete locked function labels

-   [#1658](https://github.com/Khan/perseus/pull/1658) [`20b3a2485`](https://github.com/Khan/perseus/commit/20b3a2485e2ba8deea798acc2732d9570c0dac45) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] View locked function labels

*   [#1650](https://github.com/Khan/perseus/pull/1650) [`03cddb6c3`](https://github.com/Khan/perseus/commit/03cddb6c39570e87ff2437273eb1287ff1417eec) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] View locked vector labels

-   [#1679](https://github.com/Khan/perseus/pull/1679) [`56f33ae01`](https://github.com/Khan/perseus/commit/56f33ae010390abd2050028db98c9a72fc604e1a) Thanks [@handeyeco](https://github.com/handeyeco)! - Don't serialize widgetIsOpen

### Patch Changes

-   [#1669](https://github.com/Khan/perseus/pull/1669) [`13d79edb9`](https://github.com/Khan/perseus/commit/13d79edb94fd7009b18a176b5c93b43fb03fee72) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating protractor's default position within a graph.

*   [#1662](https://github.com/Khan/perseus/pull/1662) [`3a10f6b1f`](https://github.com/Khan/perseus/commit/3a10f6b1fe85d915fbf947434d7ebdc0b35607f5) Thanks [@handeyeco](https://github.com/handeyeco)! - Split out validation logic in Radio

-   [#1656](https://github.com/Khan/perseus/pull/1656) [`b9d1af181`](https://github.com/Khan/perseus/commit/b9d1af181efeb093407d59ba0a8efe8912524757) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the sorter widget and add tests

*   [#1665](https://github.com/Khan/perseus/pull/1665) [`9f9d42c4e`](https://github.com/Khan/perseus/commit/9f9d42c4e2d041408cf508f5bfaeafe03dc2acbc) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Translations and polish for unlimited point

-   [#1667](https://github.com/Khan/perseus/pull/1667) [`9efad87d0`](https://github.com/Khan/perseus/commit/9efad87d00c58f16c5a5a95c6c7148bde62fe71a) Thanks [@handeyeco](https://github.com/handeyeco)! - Split validation logic from LabelImage

*   [#1663](https://github.com/Khan/perseus/pull/1663) [`1642ad9c0`](https://github.com/Khan/perseus/commit/1642ad9c0cadaf2e4db316e5e4cb38a5c9a9f5fe) Thanks [@benchristel](https://github.com/benchristel)! - Internal: revert buggy change to interactive graphs (never shipped)

-   [#1673](https://github.com/Khan/perseus/pull/1673) [`6f4702e41`](https://github.com/Khan/perseus/commit/6f4702e418ffdfaae01aa3f3a126b304b3250e34) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figures Labels] Make labels optional to increase type safety

## 34.1.0

### Minor Changes

-   [#1642](https://github.com/Khan/perseus/pull/1642) [`75e19c557`](https://github.com/Khan/perseus/commit/75e19c557a0439b6645d09c3a0586d7f09d06539) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] View locked line labels

*   [#1647](https://github.com/Khan/perseus/pull/1647) [`49bf45573`](https://github.com/Khan/perseus/commit/49bf4557313c7d69d5a287095991cf11cbc81752) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add labels to locked lines' defining points in the graph and editor

-   [#1644](https://github.com/Khan/perseus/pull/1644) [`136b6e54c`](https://github.com/Khan/perseus/commit/136b6e54cf6ab1a8514533bad03ac7f752532084) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/edit/delete locked line labels

### Patch Changes

-   [#1646](https://github.com/Khan/perseus/pull/1646) [`7822ea63c`](https://github.com/Khan/perseus/commit/7822ea63c9f91adebe2b6ea0841db1ae62c9d088) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Keyboard support for unlimited point graphs

*   [#1651](https://github.com/Khan/perseus/pull/1651) [`1080a628b`](https://github.com/Khan/perseus/commit/1080a628bd77139be91987763153273318dd8792) Thanks [@handeyeco](https://github.com/handeyeco)! - Consolidate Measurer and DeprecatedStandin to use noopValidator

-   [#1640](https://github.com/Khan/perseus/pull/1640) [`d766b33dd`](https://github.com/Khan/perseus/commit/d766b33dd70d63e2441fa1655ca30230432a6418) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the Input Number widget

*   [#1657](https://github.com/Khan/perseus/pull/1657) [`25d45af95`](https://github.com/Khan/perseus/commit/25d45af95aaacf302a7ea0cceae9d4c0cf1cab0b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: delete an outdated comment

-   [#1649](https://github.com/Khan/perseus/pull/1649) [`b5594e81d`](https://github.com/Khan/perseus/commit/b5594e81d81bbc9dcd100bfc35dbca98c2241c51) Thanks [@handeyeco](https://github.com/handeyeco)! - Custom Jest matchers for PerseusScore

*   [#1641](https://github.com/Khan/perseus/pull/1641) [`f5ceabb7d`](https://github.com/Khan/perseus/commit/f5ceabb7dbdfc984d08eed0ea55cf4202ca276e2) Thanks [@Myranae](https://github.com/Myranae)! - Move validation logic out of the Categorizer widget

-   [#1636](https://github.com/Khan/perseus/pull/1636) [`64bcde0a1`](https://github.com/Khan/perseus/commit/64bcde0a1f98b4232e5347a06f4c8cad7265d006) Thanks [@handeyeco](https://github.com/handeyeco)! - Small tweak to validation logic for non-interactive widgets

## 34.0.0

### Major Changes

-   [#1629](https://github.com/Khan/perseus/pull/1629) [`98eaad0d1`](https://github.com/Khan/perseus/commit/98eaad0d13fd778309fd69f8515c5d90e10d4880) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove WidgetJsonifyDeprecated

### Minor Changes

-   [#1630](https://github.com/Khan/perseus/pull/1630) [`fd474e58e`](https://github.com/Khan/perseus/commit/fd474e58edc39956b885fe1db323789c0db7e435) Thanks [@handeyeco](https://github.com/handeyeco)! - Convert some PropTypes to TS

*   [#1638](https://github.com/Khan/perseus/pull/1638) [`973de7a65`](https://github.com/Khan/perseus/commit/973de7a653a5dd176a65cde35cfb3c0fb4efea69) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Add/Edit/Delete locked point labels in the editor

-   [#1637](https://github.com/Khan/perseus/pull/1637) [`56166be34`](https://github.com/Khan/perseus/commit/56166be340c7c408767884be975ea157052e93df) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Figure Labels] Locked points: Add the labels field to LockedPointType and the feature flag for locked point labels

### Patch Changes

-   [#1625](https://github.com/Khan/perseus/pull/1625) [`732a052f8`](https://github.com/Khan/perseus/commit/732a052f8966163768b9ee04fd6bbf504abf1902) Thanks [@handeyeco](https://github.com/handeyeco)! - move expression validator out of the component

*   [#1635](https://github.com/Khan/perseus/pull/1635) [`ada946eac`](https://github.com/Khan/perseus/commit/ada946eac97610ffe3b5e52789bd64aaf5e08014) Thanks [@handeyeco](https://github.com/handeyeco)! - Split NumericInputValidator from NumericInput

-   [#1626](https://github.com/Khan/perseus/pull/1626) [`1b71657a0`](https://github.com/Khan/perseus/commit/1b71657a0b4494cdcac40ae7e232f645067894a8) Thanks [@handeyeco](https://github.com/handeyeco)! - Consolidate noop validation logic

*   [#1628](https://github.com/Khan/perseus/pull/1628) [`45bb43b92`](https://github.com/Khan/perseus/commit/45bb43b923a2498747fdf4a42388d3cda8354078) Thanks [@handeyeco](https://github.com/handeyeco)! - Move validation logic out of the Dropdown widget

-   [#1631](https://github.com/Khan/perseus/pull/1631) [`e910f9b80`](https://github.com/Khan/perseus/commit/e910f9b80558481dfbe4a2420935a98b32190d13) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Removing deprecated/discouraged widgets from the Perseus Editor experience.

## 33.3.0

### Minor Changes

-   [#1615](https://github.com/Khan/perseus/pull/1615) [`51b6e1431`](https://github.com/Khan/perseus/commit/51b6e14319ec34ee0bf661f047f138f7b63034c1) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Aligns unlimited point user experience for mouse+touch users

*   [#1605](https://github.com/Khan/perseus/pull/1605) [`ddc3f5d05`](https://github.com/Khan/perseus/commit/ddc3f5d057da2d2c96ba92c5f5784c245ce6f573) Thanks [@benchristel](https://github.com/benchristel)! - Add 'None' graph type, for graphs that should only display locked figures.

### Patch Changes

-   [#1632](https://github.com/Khan/perseus/pull/1632) [`cea62ad11`](https://github.com/Khan/perseus/commit/cea62ad11fa39234da56d1a0d7d876212a1be56a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Minor regression fix for bounding of interactive elements in the Interactive Graph widget.

*   [#1622](https://github.com/Khan/perseus/pull/1622) [`12b8e01bf`](https://github.com/Khan/perseus/commit/12b8e01bf89abbc88d6bfc9bf243d5a0e95b5ed3) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix types for `classnames` package usages

## 33.2.1

### Patch Changes

-   [#1619](https://github.com/Khan/perseus/pull/1619) [`ab7b0fde5`](https://github.com/Khan/perseus/commit/ab7b0fde555cd201a23be2efdaa5ae4e2528e1f8) Thanks [@aemandine](https://github.com/aemandine)! - Remove fullscreen button on broken URL

*   [#1617](https://github.com/Khan/perseus/pull/1617) [`67aa2aa50`](https://github.com/Khan/perseus/commit/67aa2aa5011c0d367f49f66beb12bd5b5a6e4e57) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Refactor the mafs graph so the locked labels layer is between the interactive layer and background layer ("Mafs sandwich")

-   [#1620](https://github.com/Khan/perseus/pull/1620) [`dbac5d491`](https://github.com/Khan/perseus/commit/dbac5d491386fc0daf813d583de02af55b02920f) Thanks [@aemandine](https://github.com/aemandine)! - Add code coverage

## 33.2.0

### Minor Changes

-   [#1598](https://github.com/Khan/perseus/pull/1598) [`d266ba110`](https://github.com/Khan/perseus/commit/d266ba110b5acc644f4bafec7940753bb1b95600) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Add a delete button to unlimited point graphs

### Patch Changes

-   [#1612](https://github.com/Khan/perseus/pull/1612) [`f28d610a1`](https://github.com/Khan/perseus/commit/f28d610a18495ef6b9b0d6a52924cbfd12aa2fe3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Delete redundant `throw` statement.

*   [#1282](https://github.com/Khan/perseus/pull/1282) [`67c58b4ad`](https://github.com/Khan/perseus/commit/67c58b4ada8b2543de5c4defb09fa1eed4cbc538) Thanks [@Myranae](https://github.com/Myranae)! - Update KhanColors object to use WB color tokens to fix low contrast issues

-   [#1616](https://github.com/Khan/perseus/pull/1616) [`e533822aa`](https://github.com/Khan/perseus/commit/e533822aa7e54517b19ded83720c0fa706805041) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - BUGFIX - Some Graphie labels were misaligned due to recent code adjustment (LEMS-2022)

## 33.1.0

### Minor Changes

-   [#1452](https://github.com/Khan/perseus/pull/1452) [`3980a36fa`](https://github.com/Khan/perseus/commit/3980a36fa2eb66c61d648d82e73d323ab8b8f5b0) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Implementation of SVG-based Axis Tick Labels for Interactive Graph

### Patch Changes

-   [#1609](https://github.com/Khan/perseus/pull/1609) [`981047211`](https://github.com/Khan/perseus/commit/9810472110434f22d8f446e9e6bf4bd69cdc3136) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Remove the start-coords-ui flags

*   [#1610](https://github.com/Khan/perseus/pull/1610) [`e9b317ca0`](https://github.com/Khan/perseus/commit/e9b317ca0398bb39de7b3605247d2abec09d791a) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Remove the start coords UI if the graph is static

-   [#1608](https://github.com/Khan/perseus/pull/1608) [`737fe30b4`](https://github.com/Khan/perseus/commit/737fe30b492c598c70b7bb1cebad00adf9a25c93) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Remove the interactive-graph-locked-feature-m2b flag

## 33.0.0

### Major Changes

-   [#1591](https://github.com/Khan/perseus/pull/1591) [`05d048026`](https://github.com/Khan/perseus/commit/05d04802603fde4ca5be1fcf88ade7c09fb49c96) Thanks [@handeyeco](https://github.com/handeyeco)! - Move interaction-editor sub-components into perseus-editor

### Minor Changes

-   [#1568](https://github.com/Khan/perseus/pull/1568) [`eddcb9417`](https://github.com/Khan/perseus/commit/eddcb941742355bd4f339fd727ac97bb340ee474) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph + Editor] Add a full graph aria-label and aria-description/describedby to interactive graphs, as well as the UI for content authors to add this in the interactive graph editor

### Patch Changes

-   [#1540](https://github.com/Khan/perseus/pull/1540) [`08068dc71`](https://github.com/Khan/perseus/commit/08068dc7131d00ea0c74b90e9798cda47902a5f5) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Resolve improperly scaled text/labels in Graphie images when viewed in mobile (constrained viewports)

*   [#1592](https://github.com/Khan/perseus/pull/1592) [`d88b0ffdf`](https://github.com/Khan/perseus/commit/d88b0ffdf1eb61f2efb0f589efe81dbbf5088947) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Move tests, test data, and Storybook stories for the Interactive Graph widget to the directory specific to that widget.

-   [#1594](https://github.com/Khan/perseus/pull/1594) [`435f3f6d8`](https://github.com/Khan/perseus/commit/435f3f6d8c70de980afc5beb3ac981d9a3f6a4a3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove Storybook stories that generate random widgets

*   [#1599](https://github.com/Khan/perseus/pull/1599) [`71715afd2`](https://github.com/Khan/perseus/commit/71715afd2418f16d23d04cb57252a1940597cfa0) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve type safety of interactive graph editor

-   [#1590](https://github.com/Khan/perseus/pull/1590) [`6c4e9e154`](https://github.com/Khan/perseus/commit/6c4e9e154aea90f0ab484e9efc39a351f4790d9d) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Move InteractiveGraphEditor to its own directory

## 32.0.1

### Patch Changes

-   [#1595](https://github.com/Khan/perseus/pull/1595) [`b54f886f6`](https://github.com/Khan/perseus/commit/b54f886f64fced1fe0c211369f5d89a7c459dd97) Thanks [@aemandine](https://github.com/aemandine)! - Make iframe sizing responsive

*   [#1588](https://github.com/Khan/perseus/pull/1588) [`9dad8a089`](https://github.com/Khan/perseus/commit/9dad8a0891bbd3e4a9943fade3c00c073a281541) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused handling of deprecated Interactive Graph prop

## 32.0.0

### Major Changes

-   [#1577](https://github.com/Khan/perseus/pull/1577) [`c875acd01`](https://github.com/Khan/perseus/commit/c875acd01fe8cfa84a2b10177a6fcedfb612cb3f) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove example widgets and their editors

### Minor Changes

-   [#1570](https://github.com/Khan/perseus/pull/1570) [`c4432ffad`](https://github.com/Khan/perseus/commit/c4432ffad978a224b7d981e1577c7897342a01ee) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Remove unlimited points via keyboard

*   [#1582](https://github.com/Khan/perseus/pull/1582) [`377b7ce68`](https://github.com/Khan/perseus/commit/377b7ce68801cef99cd3a09474b28a8b60f90f0a) Thanks [@aemandine](https://github.com/aemandine)! - Add save warnings to PhET widget editor and un-hide widget from content editor widget dropdown

### Patch Changes

-   [#1578](https://github.com/Khan/perseus/pull/1578) [`78bb8573e`](https://github.com/Khan/perseus/commit/78bb8573e9b00992554c2b1339678cc78363773b) Thanks [@aemandine](https://github.com/aemandine)! - Remove simpleValidate from PhET widget

*   [#1585](https://github.com/Khan/perseus/pull/1585) [`a6ec402c0`](https://github.com/Khan/perseus/commit/a6ec402c0e41dae1dbd980106265929ebe761bce) Thanks [@handeyeco](https://github.com/handeyeco)! - Reorganize files in the widgets folder

-   [#1589](https://github.com/Khan/perseus/pull/1589) [`d56952564`](https://github.com/Khan/perseus/commit/d569525643d1dcf9c2cca78bc3b5ce18b7f584d1) Thanks [@aemandine](https://github.com/aemandine)! - Make PhET widget smaller

*   [#1587](https://github.com/Khan/perseus/pull/1587) [`8015cdefb`](https://github.com/Khan/perseus/commit/8015cdefbafa094e9e1969ddb6ec39033c990687) Thanks [@aemandine](https://github.com/aemandine)! - Tidying up PhET widget

-   [#1583](https://github.com/Khan/perseus/pull/1583) [`615567bd2`](https://github.com/Khan/perseus/commit/615567bd2eeec45d16d845a1cb8bd5c33c04d701) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove sort-comp exceptions and reorder components

## 31.1.0

### Minor Changes

-   [#1572](https://github.com/Khan/perseus/pull/1572) [`efced74db`](https://github.com/Khan/perseus/commit/efced74db8f560d3df53c67c54ee7b74c45405cf) Thanks [@benchristel](https://github.com/benchristel)! - In the interactive graph widget, focus movable points on mouse interaction

### Patch Changes

-   [#1552](https://github.com/Khan/perseus/pull/1552) [`873f10790`](https://github.com/Khan/perseus/commit/873f1079076f80ed28705e1da1cf0c0dcfb79aac) Thanks [@nishasy](https://github.com/nishasy)! - Update dependency on wonder-blocks-form

*   [#1569](https://github.com/Khan/perseus/pull/1569) [`40d0b67a8`](https://github.com/Khan/perseus/commit/40d0b67a87bbb2ef5e3afcb7421ff8b64406adcb) Thanks [@handeyeco](https://github.com/handeyeco)! - bump peer dependencies to match webapp

-   [#1548](https://github.com/Khan/perseus/pull/1548) [`21a908e8f`](https://github.com/Khan/perseus/commit/21a908e8f9eec99ec1fabe1c311f0417828f5575) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing resizing behavior of Expression Widget in 400% zoom.

*   [#1576](https://github.com/Khan/perseus/pull/1576) [`598f7450f`](https://github.com/Khan/perseus/commit/598f7450faf4a639ff41a26e2946234c37e3320d) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Small re-organization of PhET widget code - no functional changes

-   [#1567](https://github.com/Khan/perseus/pull/1567) [`070430166`](https://github.com/Khan/perseus/commit/070430166e3ad987300aa5db1a8c6f385d27d734) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Add a reducer action for removing unlimited points

*   [#1573](https://github.com/Khan/perseus/pull/1573) [`50c1b19e5`](https://github.com/Khan/perseus/commit/50c1b19e529e5c096abdd2512c7e17e9f717a3cb) Thanks [@benchristel](https://github.com/benchristel)! - Internal: fix incorrect comment

*   Updated dependencies [[`40d0b67a8`](https://github.com/Khan/perseus/commit/40d0b67a87bbb2ef5e3afcb7421ff8b64406adcb), [`21a908e8f`](https://github.com/Khan/perseus/commit/21a908e8f9eec99ec1fabe1c311f0417828f5575)]:
    -   @khanacademy/keypad-context@1.0.1
    -   @khanacademy/math-input@21.0.2
    -   @khanacademy/simple-markdown@0.13.1
    -   @khanacademy/pure-markdown@0.3.8

## 31.0.1

### Patch Changes

-   [#1549](https://github.com/Khan/perseus/pull/1549) [`cae713da5`](https://github.com/Khan/perseus/commit/cae713da54be20aba8150f98b8f99ade9c2a8bb7) Thanks [@aemandine](https://github.com/aemandine)! - Refactor PhET Sim widget name to PhET Simulation

## 31.0.0

### Major Changes

-   [#1546](https://github.com/Khan/perseus/pull/1546) [`6cbe4947e`](https://github.com/Khan/perseus/commit/6cbe4947e441d0723bb333409752f8d66473af73) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Release PhET widget

    This PR releases a new PhET simulation widget to Perseus that requires an
    update in order to allow the support of new, upcoming content. Older versions
    of Perseus will be unable to render content that contains this widget.

    PhET simulations come from https://phet.colorado.edu/.

### Minor Changes

-   [#1529](https://github.com/Khan/perseus/pull/1529) [`0bf2711c0`](https://github.com/Khan/perseus/commit/0bf2711c02f8a383235a5d524b29bc184ced3aa1) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Adds unlimited point graph

*   [#1542](https://github.com/Khan/perseus/pull/1542) [`a7fc2a3e3`](https://github.com/Khan/perseus/commit/a7fc2a3e3230ad695d3ab5fb8ff1dd9b40711250) Thanks [@aemandine](https://github.com/aemandine)! - Design update for PhET widget

-   [#1512](https://github.com/Khan/perseus/pull/1512) [`4f24be79d`](https://github.com/Khan/perseus/commit/4f24be79d599a5fc53a14130d1cad86adb48cd2e) Thanks [@aemandine](https://github.com/aemandine)! - Add PhET widget

*   [#1532](https://github.com/Khan/perseus/pull/1532) [`6e102f9c4`](https://github.com/Khan/perseus/commit/6e102f9c4d15b4b1a94a97b98684a1a997590121) Thanks [@aemandine](https://github.com/aemandine)! - Add a content editor for the PhET widget

-   [#1533](https://github.com/Khan/perseus/pull/1533) [`cc1995daf`](https://github.com/Khan/perseus/commit/cc1995dafaac637b035c71270e4d4e6f57a15e19) Thanks [@nishasy](https://github.com/nishasy)! - [Locked labels] View locked labels in an Interactive Graph

### Patch Changes

-   [#1539](https://github.com/Khan/perseus/pull/1539) [`7805626e1`](https://github.com/Khan/perseus/commit/7805626e10bde2d256d9523709fdba3267cea381) Thanks [@nishasy](https://github.com/nishasy)! - [Locked Labels] Implement adding/editing/deleting a standalone locked label

*   [#1541](https://github.com/Khan/perseus/pull/1541) [`36471197c`](https://github.com/Khan/perseus/commit/36471197cc25d78b8f9515ba0da04875480c788d) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Adds a finite point question to dev gallery

## 30.0.1

### Patch Changes

-   [#1538](https://github.com/Khan/perseus/pull/1538) [`96f0337ce`](https://github.com/Khan/perseus/commit/96f0337ce459dea6a0860b45704e188876d38720) Thanks [@handeyeco](https://github.com/handeyeco)! - Use Portuguese sen and tg when updating Mathquill from the keypad

*   [#1530](https://github.com/Khan/perseus/pull/1530) [`811f914cb`](https://github.com/Khan/perseus/commit/811f914cbded3a9a3af1c08cc6aa79cadb1dbb23) Thanks [@handeyeco](https://github.com/handeyeco)! - Add SharedRendererProps type

*   Updated dependencies [[`f5a2cf521`](https://github.com/Khan/perseus/commit/f5a2cf521291180dbbd448adc97700f7c52c8b50), [`e19c58eb9`](https://github.com/Khan/perseus/commit/e19c58eb9f0ef84c32dfdb40a4382cfa4c82392d), [`96f0337ce`](https://github.com/Khan/perseus/commit/96f0337ce459dea6a0860b45704e188876d38720), [`f5a2cf521`](https://github.com/Khan/perseus/commit/f5a2cf521291180dbbd448adc97700f7c52c8b50)]:
    -   @khanacademy/perseus-linter@1.2.0
    -   @khanacademy/kas@0.3.12
    -   @khanacademy/math-input@21.0.1

## 30.0.0

### Major Changes

-   [#1536](https://github.com/Khan/perseus/pull/1536) [`78a5558f9`](https://github.com/Khan/perseus/commit/78a5558f93c966a076a35b74c5c01d697408ce84) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Revert introduction of ContentPreview component (broke editor linting tooltip)"

## 29.0.0

### Major Changes

-   [#1525](https://github.com/Khan/perseus/pull/1525) [`426a3ae1d`](https://github.com/Khan/perseus/commit/426a3ae1d5a7f0aef20ccea6b99ada6929e1abc4) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change PerseusItem to no longer include multi items

### Patch Changes

-   [#275](https://github.com/Khan/perseus/pull/275) [`3e6a65378`](https://github.com/Khan/perseus/commit/3e6a6537842ce2659ff2a12523a75b41a90681e6) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Perseus no longer depends on window.KhanUtil nor window.Exercises

*   [#1521](https://github.com/Khan/perseus/pull/1521) [`a9292af78`](https://github.com/Khan/perseus/commit/a9292af78f569b703fcae07de01852f264861158) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Migrate Lint component to use WonderBlocks ToolTip

-   [#1522](https://github.com/Khan/perseus/pull/1522) [`da65a54a2`](https://github.com/Khan/perseus/commit/da65a54a2cadc381c19255e9c2a402ed74733449) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Update internal imports to use relative paths instead of package name

*   [#1523](https://github.com/Khan/perseus/pull/1523) [`250971357`](https://github.com/Khan/perseus/commit/25097135792ecb1b5679d6fc8b41dc0c5bb1da9b) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Stop the Mafs graphs from being user selectable

## 28.2.0

### Minor Changes

-   [#1503](https://github.com/Khan/perseus/pull/1503) [`f08320034`](https://github.com/Khan/perseus/commit/f083200340545f41275f0696dbfc967f45028b0c) Thanks [@benchristel](https://github.com/benchristel)! - Add static mode to interactive graph

*   [#1511](https://github.com/Khan/perseus/pull/1511) [`7eb7ab165`](https://github.com/Khan/perseus/commit/7eb7ab165e20af37ee10ad38c2bbef8538c79f08) Thanks [@benchristel](https://github.com/benchristel)! - Warn content creators when a static widget appears in a question stem

### Patch Changes

-   [#877](https://github.com/Khan/perseus/pull/877) [`720e3bfd2`](https://github.com/Khan/perseus/commit/720e3bfd2d7f46fdbb25db2f561d0f519ae4c9b3) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove unused Less variables

*   [#1502](https://github.com/Khan/perseus/pull/1502) [`84d9c62d2`](https://github.com/Khan/perseus/commit/84d9c62d2ae7b55680f2ef90c5915e7f7406020d) Thanks [@handeyeco](https://github.com/handeyeco)! - Break out keypad-context from math-input to reduce bundle size

*   Updated dependencies [[`7eb7ab165`](https://github.com/Khan/perseus/commit/7eb7ab165e20af37ee10ad38c2bbef8538c79f08), [`84d9c62d2`](https://github.com/Khan/perseus/commit/84d9c62d2ae7b55680f2ef90c5915e7f7406020d)]:
    -   @khanacademy/perseus-linter@1.1.0
    -   @khanacademy/keypad-context@1.0.0
    -   @khanacademy/math-input@21.0.0

## 28.1.0

### Minor Changes

-   [#1480](https://github.com/Khan/perseus/pull/1480) [`182c8f660`](https://github.com/Khan/perseus/commit/182c8f6600bbefa817c4553e3827498b8d425bbe) Thanks [@handeyeco](https://github.com/handeyeco)! - Refactor ExpressionEditor to use Wonder-Blocks

### Patch Changes

-   [#1490](https://github.com/Khan/perseus/pull/1490) [`c2464eef8`](https://github.com/Khan/perseus/commit/c2464eef807b0b1c2696e553300026462262544d) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Explicitly export bundled css in package.json

*   [#1501](https://github.com/Khan/perseus/pull/1501) [`3f18a2211`](https://github.com/Khan/perseus/commit/3f18a22118ad9b952009a78c30bb1c8242e81d9c) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - updates math input to fix color contrast issues

-   [#1505](https://github.com/Khan/perseus/pull/1505) [`3f9cc14fe`](https://github.com/Khan/perseus/commit/3f9cc14fe469a6792b56edf2510f0adebd65fd73) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph: test utils] Do not set the coords field by default in the builder

-   Updated dependencies [[`5b6b97641`](https://github.com/Khan/perseus/commit/5b6b976416f885c08bda2ead5948fcdbe94dc380), [`c2464eef8`](https://github.com/Khan/perseus/commit/c2464eef807b0b1c2696e553300026462262544d), [`3f18a2211`](https://github.com/Khan/perseus/commit/3f18a22118ad9b952009a78c30bb1c8242e81d9c)]:
    -   @khanacademy/math-input@20.1.2

## 28.0.0

### Major Changes

-   [#1479](https://github.com/Khan/perseus/pull/1479) [`ef96cdd54`](https://github.com/Khan/perseus/commit/ef96cdd541999a203cbde089c76cc132b937adce) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove PropCheckBox component from Perseus; use WB instead

### Minor Changes

-   [#1455](https://github.com/Khan/perseus/pull/1455) [`8b0268215`](https://github.com/Khan/perseus/commit/8b02682152223982f80e7bee38e9567027b8ed4e) Thanks [@Myranae](https://github.com/Myranae)! - Update Polygon graphs to have weighted lines only on keyboard focus

*   [#1492](https://github.com/Khan/perseus/pull/1492) [`2ebbc1978`](https://github.com/Khan/perseus/commit/2ebbc1978da4d021e7044ac49829063e356af846) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Build the foundation for adding start coords UI for angle graphs

-   [#1428](https://github.com/Khan/perseus/pull/1428) [`eb9f3f9c0`](https://github.com/Khan/perseus/commit/eb9f3f9c064e6b6260bd667222f7370aae263715) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Drop katex dependency - no longer used

*   [#1472](https://github.com/Khan/perseus/pull/1472) [`4c2ace57a`](https://github.com/Khan/perseus/commit/4c2ace57a922a527579293c065f8ed8120193344) Thanks [@benchristel](https://github.com/benchristel)! - Add keyboard controls to Mafs angle graphs

-   [#1487](https://github.com/Khan/perseus/pull/1487) [`53031f8df`](https://github.com/Khan/perseus/commit/53031f8df120a7ea15b6d82e5a94988d9281a9b3) Thanks [@Myranae](https://github.com/Myranae)! - Make graphs non-interactive via keyboard when their question has been answered correctly

*   [#1486](https://github.com/Khan/perseus/pull/1486) [`0b625f560`](https://github.com/Khan/perseus/commit/0b625f56098c4db142891ab4ffed2b2300924711) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Add start coords UI for point graphs

-   [#1488](https://github.com/Khan/perseus/pull/1488) [`0bec013e8`](https://github.com/Khan/perseus/commit/0bec013e89c70dd431f86b4872dd3378ed29e110) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Add start coords UI for polygon graphs (snap to grid only)

### Patch Changes

-   [#1474](https://github.com/Khan/perseus/pull/1474) [`a8aaac339`](https://github.com/Khan/perseus/commit/a8aaac33921f31c65e8cb02c0eb66d15fc4f019e) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor type fixes in the `ImageLoader` and `SvgImage` components

*   [#1493](https://github.com/Khan/perseus/pull/1493) [`de13fd337`](https://github.com/Khan/perseus/commit/de13fd3378cb078119f2b5311d347d4ee3b1d687) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Add/Edit/Delete Locked Function in Interactive Graph Editor

-   [#1476](https://github.com/Khan/perseus/pull/1476) [`18f38fca4`](https://github.com/Khan/perseus/commit/18f38fca404678ff6162df09355acb072a1e6120) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Miscellaneous type improvements

*   [#1489](https://github.com/Khan/perseus/pull/1489) [`de2883b3f`](https://github.com/Khan/perseus/commit/de2883b3fdc7a6e294c39b33cd2989aed75cd969) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Correct `hints` type on ItemRenderer

-   [#1478](https://github.com/Khan/perseus/pull/1478) [`7fd586ef4`](https://github.com/Khan/perseus/commit/7fd586ef4a36c753bb57f1f0eb0c0f98afe8fa0d) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Add "white" as a fill option for locked ellipses and polygons

*   [#1482](https://github.com/Khan/perseus/pull/1482) [`f920a4cc7`](https://github.com/Khan/perseus/commit/f920a4cc7f0e8e8072ee55598e8e13698d6dc2cf) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor: Storybook] Add a story for Point graph type start coords

-   [#1484](https://github.com/Khan/perseus/pull/1484) [`808956098`](https://github.com/Khan/perseus/commit/808956098d9502cff4d9759ee07d6dcaa61a83ab) Thanks [@handeyeco](https://github.com/handeyeco)! - Minor cleanup around InfoTip

*   [#1475](https://github.com/Khan/perseus/pull/1475) [`6a218bcc1`](https://github.com/Khan/perseus/commit/6a218bcc1a7757dd93c1b90dfc03bd1c3715c8c8) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - add non-visual text as a description for expression widget

*   Updated dependencies [[`6c6ff52f4`](https://github.com/Khan/perseus/commit/6c6ff52f4725ff78f50bd6ca71f201a6c9ab786b), [`342a72211`](https://github.com/Khan/perseus/commit/342a722119f549f20e71ff1e44d2bba6c44c9ba3), [`5e66539e6`](https://github.com/Khan/perseus/commit/5e66539e6a3edfd784041c5ba2b17135eafebe1b)]:
    -   @khanacademy/math-input@20.1.1

## 27.2.0

### Minor Changes

-   [#1468](https://github.com/Khan/perseus/pull/1468) [`af68a9e08`](https://github.com/Khan/perseus/commit/af68a9e082f7b042aeb516ddba38274fcc66c4fc) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Add start coords UI for sinusoid graphs

*   [#1469](https://github.com/Khan/perseus/pull/1469) [`6e1ec850c`](https://github.com/Khan/perseus/commit/6e1ec850c7efb186444dcd9023e2a2c37cd731d2) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Add start coords UI for quadratic graphs

### Patch Changes

-   [#1470](https://github.com/Khan/perseus/pull/1470) [`942b0a9a5`](https://github.com/Khan/perseus/commit/942b0a9a5c42b92137a024b3c76ba8e99df55440) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Locked Figures] Remove m2 flag from the code

*   [#1465](https://github.com/Khan/perseus/pull/1465) [`94ad04fee`](https://github.com/Khan/perseus/commit/94ad04fee00ae4601ed5d23a19bfeb9f68964c74) Thanks [@nishasy](https://github.com/nishasy)! - [Hint Mode: Start Coords] Add separate flags for graph types

-   [#1432](https://github.com/Khan/perseus/pull/1432) [`ed6737025`](https://github.com/Khan/perseus/commit/ed67370251d2ebff672423b8e4da839c9dfb78c7) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fix to ensure that new angle graphs are scored correctly.

## 27.1.0

### Minor Changes

-   [#1453](https://github.com/Khan/perseus/pull/1453) [`79a09d62f`](https://github.com/Khan/perseus/commit/79a09d62f532fd3373fea4838c0d72812de14046) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Implement the UI for adding start coords for circle graphs

*   [#1404](https://github.com/Khan/perseus/pull/1404) [`284e068b8`](https://github.com/Khan/perseus/commit/284e068b8e3bfb1f9ab49d84d209c5f9ef2d93c1) Thanks [@handeyeco](https://github.com/handeyeco)! - Add label options for Expression

### Patch Changes

-   Updated dependencies [[`284e068b8`](https://github.com/Khan/perseus/commit/284e068b8e3bfb1f9ab49d84d209c5f9ef2d93c1)]:
    -   @khanacademy/math-input@20.1.0

## 27.0.2

### Patch Changes

-   [#1461](https://github.com/Khan/perseus/pull/1461) [`2e8022adb`](https://github.com/Khan/perseus/commit/2e8022adb11a000fb77528b1268ad5725dec817b) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Reverting portal disabled functionality to ensure no clipping behavior.

-   Updated dependencies [[`2e8022adb`](https://github.com/Khan/perseus/commit/2e8022adb11a000fb77528b1268ad5725dec817b)]:
    -   @khanacademy/math-input@20.0.3

## 27.0.1

### Patch Changes

-   [#1459](https://github.com/Khan/perseus/pull/1459) [`be40d776a`](https://github.com/Khan/perseus/commit/be40d776a5ee6bbf4c5af4df57889a32e9b8b3bf) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Guard against executing matchMedia during initial render

-   Updated dependencies [[`ca31afb35`](https://github.com/Khan/perseus/commit/ca31afb359cc00035a4af965f19d20d7919a14a5)]:
    -   @khanacademy/kas@0.3.11

## 27.0.0

### Major Changes

-   [#1456](https://github.com/Khan/perseus/pull/1456) [`b868801fa`](https://github.com/Khan/perseus/commit/b868801fab4ea28930f21be12d671e63f79b50ab) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused "Show ruler" option from the interactive graph editor. The
    new Mafs version of the interactive graph does not implement the ruler,
    and we have no plans to implement it, since it can't be made accessible
    and isn't used in Khan Academy's existing content.

*   [#1450](https://github.com/Khan/perseus/pull/1450) [`2216ad012`](https://github.com/Khan/perseus/commit/2216ad012668a5627c1ff3934bf600cc0788e335) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove Unit aka UnitInput widget

### Minor Changes

-   [#1451](https://github.com/Khan/perseus/pull/1451) [`9bc4812fc`](https://github.com/Khan/perseus/commit/9bc4812fcfb3a08a083124e56f9378e8aefbc8ef) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Upgrade Mafs Dependency to v0.19.0 for Domain Restricted Functions

*   [#1441](https://github.com/Khan/perseus/pull/1441) [`9bc264ce1`](https://github.com/Khan/perseus/commit/9bc264ce10dc8a6c0a26b26e7568f4cd3c2bd4fe) Thanks [@Myranae](https://github.com/Myranae)! - Turn off interactivity when Interactive Graph in hint mode

-   [#1437](https://github.com/Khan/perseus/pull/1437) [`7a448e77c`](https://github.com/Khan/perseus/commit/7a448e77c18d9c8437c24e6567f1e4fa03efc6b9) Thanks [@Myranae](https://github.com/Myranae)! - Update Polygon to be filled on hover

*   [#1422](https://github.com/Khan/perseus/pull/1422) [`c386515ad`](https://github.com/Khan/perseus/commit/c386515ad52eef657f41ba7039614bc96e96e024) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Segment and Linear System graph start coords UI

### Patch Changes

-   [#1448](https://github.com/Khan/perseus/pull/1448) [`84675574c`](https://github.com/Khan/perseus/commit/84675574c95341d422eda61867e745627b76d349) Thanks [@nishasy](https://github.com/nishasy)! - Cleaned up the `startCoords` code in the stateful mafs graph useEffect

*   [#1444](https://github.com/Khan/perseus/pull/1444) [`130ab9446`](https://github.com/Khan/perseus/commit/130ab94465da943c1582851122a409d72c6a96e1) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Throttles point-moving performance in polygon

-   [#1445](https://github.com/Khan/perseus/pull/1445) [`bb1ac584b`](https://github.com/Khan/perseus/commit/bb1ac584b35e6c85284472d796bc4a4345349628) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - useDraggable - fix to ignore keyup events (we don't want to treat keyup events as an intent to move - we have keydown for that)

-   Updated dependencies [[`7e71f8e8a`](https://github.com/Khan/perseus/commit/7e71f8e8a114d80ad7d26f478c31149d9009a9e5)]:
    -   @khanacademy/math-input@20.0.2

## 26.1.0

### Minor Changes

-   [#1431](https://github.com/Khan/perseus/pull/1431) [`83bebcfaf`](https://github.com/Khan/perseus/commit/83bebcfafb7691475dda6a34aa4c92156d56a6e4) Thanks [@benchristel](https://github.com/benchristel)! - Add a `hintMode` prop to `Renderer` and widgets.

### Patch Changes

-   [#1424](https://github.com/Khan/perseus/pull/1424) [`fedac0be5`](https://github.com/Khan/perseus/commit/fedac0be518bb51345c82599b3d6729b52703961) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating wonderblock-popover version and disable portal functionality in Expression Popover functionality.

-   Updated dependencies [[`fedac0be5`](https://github.com/Khan/perseus/commit/fedac0be518bb51345c82599b3d6729b52703961)]:
    -   @khanacademy/math-input@20.0.1

## 26.0.0

### Major Changes

-   [#1064](https://github.com/Khan/perseus/pull/1064) [`c6a5cbe13`](https://github.com/Khan/perseus/commit/c6a5cbe13c5b586f7511e2c9cc3392d180b002df) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - React 18

### Minor Changes

-   [#1426](https://github.com/Khan/perseus/pull/1426) [`4b6fc712e`](https://github.com/Khan/perseus/commit/4b6fc712ea259eba4482480796a8b46602cb0ec1) Thanks [@benchristel](https://github.com/benchristel)! - Tweak the animation of the protractor rotation handle. It's now slightly slower and the magnification is less extreme.

### Patch Changes

-   [#1421](https://github.com/Khan/perseus/pull/1421) [`9a3bce37f`](https://github.com/Khan/perseus/commit/9a3bce37fe0d4718638b2571fab7081217b9f6cc) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Enhance types in tests using @testing-library/user-event

*   [#1064](https://github.com/Khan/perseus/pull/1064) [`c6a5cbe13`](https://github.com/Khan/perseus/commit/c6a5cbe13c5b586f7511e2c9cc3392d180b002df) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix: prevent `react` and `react-dom` from being bundled

*   Updated dependencies [[`9a3bce37f`](https://github.com/Khan/perseus/commit/9a3bce37fe0d4718638b2571fab7081217b9f6cc), [`c6a5cbe13`](https://github.com/Khan/perseus/commit/c6a5cbe13c5b586f7511e2c9cc3392d180b002df), [`c6a5cbe13`](https://github.com/Khan/perseus/commit/c6a5cbe13c5b586f7511e2c9cc3392d180b002df), [`c6a5cbe13`](https://github.com/Khan/perseus/commit/c6a5cbe13c5b586f7511e2c9cc3392d180b002df)]:
    -   @khanacademy/math-input@20.0.0
    -   @khanacademy/simple-markdown@0.13.0
    -   @khanacademy/pure-markdown@0.3.7

## 25.1.1

### Patch Changes

-   [#1408](https://github.com/Khan/perseus/pull/1408) [`c41662717`](https://github.com/Khan/perseus/commit/c41662717e5ee795bce17d4fe283ceeb6ff6620f) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Move code for interactive graph grids and axes to a `backgrounds` folder

*   [#1409](https://github.com/Khan/perseus/pull/1409) [`3ff40dd23`](https://github.com/Khan/perseus/commit/3ff40dd23396771be7dbdd1d549a2dc730a5cac4) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph: Test Utils] Update the interactive graph question builder with all options + update testdata to use builder

-   [#1410](https://github.com/Khan/perseus/pull/1410) [`a8eb6908b`](https://github.com/Khan/perseus/commit/a8eb6908b07c37771dc2b011f76e8ae4855c3479) Thanks [@benchristel](https://github.com/benchristel)! - Internal: refactor interactive graph reducer actions to make it clearer which actions go with which graph type

*   [#1420](https://github.com/Khan/perseus/pull/1420) [`a9dbbc4b1`](https://github.com/Khan/perseus/commit/a9dbbc4b1d6ada81f22b5466df86436e8d773921) Thanks [@benchristel](https://github.com/benchristel)! - Internal: refactor interactive graph reducer actions for clarity

## 25.1.0

### Minor Changes

-   [#1382](https://github.com/Khan/perseus/pull/1382) [`f392dcfba`](https://github.com/Khan/perseus/commit/f392dcfba515ac27ccaa465c2ca89bef63330837) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Implement UI to edit start coordinates for linear and ray graphs

## 25.0.0

### Major Changes

-   [#1411](https://github.com/Khan/perseus/pull/1411) [`b0df85a80`](https://github.com/Khan/perseus/commit/b0df85a803444a5de1f74672c5f0f5ccc3aa5617) Thanks [@handeyeco](https://github.com/handeyeco)! - Consolidate PerseusError code and move it into perseus-core (deletes the perseus-error package)

### Patch Changes

-   [#1405](https://github.com/Khan/perseus/pull/1405) [`a430de4c1`](https://github.com/Khan/perseus/commit/a430de4c1727afc9a71ff5a6f976579e8b17b754) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Fix console errors and warnings printed in tests

*   [#1398](https://github.com/Khan/perseus/pull/1398) [`fa19dbc97`](https://github.com/Khan/perseus/commit/fa19dbc9791e95143f6c7c784bc78332ab5cd5b0) Thanks [@benchristel](https://github.com/benchristel)! - Internal: move the getLines function to polygon.tsx

-   [#1399](https://github.com/Khan/perseus/pull/1399) [`147ab0442`](https://github.com/Khan/perseus/commit/147ab0442cc31a86553edc8535e228b5893a0acc) Thanks [@benchristel](https://github.com/benchristel)! - Internal: refactor and test `segmentsIntersect` function

*   [#1394](https://github.com/Khan/perseus/pull/1394) [`8ae3d18f1`](https://github.com/Khan/perseus/commit/8ae3d18f102c0bfc13c41c77c1ca4083e00f1dc7) Thanks [@benchristel](https://github.com/benchristel)! - Internal: move angle functions to math/angle.ts

-   [#1391](https://github.com/Khan/perseus/pull/1391) [`f5711a331`](https://github.com/Khan/perseus/commit/f5711a331f6fce02d8c5f753e752fd8665b90344) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Resolve TODO comments

*   [#1397](https://github.com/Khan/perseus/pull/1397) [`3108f933e`](https://github.com/Khan/perseus/commit/3108f933eb527b37dc4d02f3cab189c047548a11) Thanks [@benchristel](https://github.com/benchristel)! - Internal: split `MafsGraph` and `StatefulMafsGraph` into separate files.

-   [#1393](https://github.com/Khan/perseus/pull/1393) [`e6424d5e7`](https://github.com/Khan/perseus/commit/e6424d5e72c37a9c4c3b595855071a2d0af43d35) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Move and rename test files

-   Updated dependencies [[`be7f14153`](https://github.com/Khan/perseus/commit/be7f141536b6ed69bba8a4378a1ddae51fd5307e), [`b0df85a80`](https://github.com/Khan/perseus/commit/b0df85a803444a5de1f74672c5f0f5ccc3aa5617), [`24a72177e`](https://github.com/Khan/perseus/commit/24a72177edfc3471192f0f040918d998c2c6897d)]:
    -   @khanacademy/kas@0.3.10
    -   @khanacademy/kmath@0.1.13
    -   @khanacademy/math-input@19.2.1
    -   @khanacademy/perseus-linter@1.0.0
    -   @khanacademy/pure-markdown@0.3.6
    -   @khanacademy/simple-markdown@0.12.1
    -   @khanacademy/perseus-core@1.5.0

## 24.3.0

### Minor Changes

-   [#1383](https://github.com/Khan/perseus/pull/1383) [`4b56e10de`](https://github.com/Khan/perseus/commit/4b56e10dedc9b1ddc82bf7e7406ffdaecdef7462) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - View Locked Functions in the Interactive Graph

*   [#1392](https://github.com/Khan/perseus/pull/1392) [`b710d07db`](https://github.com/Khan/perseus/commit/b710d07db18579b36a5bfd448c2d0aa9144d5ac4) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of new angle graph for Mafs interactive graph widget

### Patch Changes

-   [#1390](https://github.com/Khan/perseus/pull/1390) [`7e6ccf38d`](https://github.com/Khan/perseus/commit/7e6ccf38da2f385cbd7a1db4cf81f858997ffba8) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Move graphing-agnostic, mathy functions in the interactive graph code to a math/ folder.

-   Updated dependencies [[`5de483386`](https://github.com/Khan/perseus/commit/5de483386693884ccdef22b9740582e6098a5baa)]:
    -   @khanacademy/math-input@19.2.0

## 24.2.0

### Minor Changes

-   [#1386](https://github.com/Khan/perseus/pull/1386) [`5fdbeb980`](https://github.com/Khan/perseus/commit/5fdbeb980880f9239696633934c2bd95b4931db6) Thanks [@benchristel](https://github.com/benchristel)! - Add `mafs.point` flag to ApiOptions type

### Patch Changes

-   [#1388](https://github.com/Khan/perseus/pull/1388) [`94067d752`](https://github.com/Khan/perseus/commit/94067d7522a2ffcb04d213e1ebdb4a96cc0414bc) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph: Circle] Add a key prop to the circle drag handle

## 24.1.0

### Minor Changes

-   [#1376](https://github.com/Khan/perseus/pull/1376) [`3ee100add`](https://github.com/Khan/perseus/commit/3ee100add8e25da442edccfbde458f270c282112) Thanks [@benchristel](https://github.com/benchristel)! - Implement the protractor for Mafs interactive graphs

*   [#1381](https://github.com/Khan/perseus/pull/1381) [`26dceb8d7`](https://github.com/Khan/perseus/commit/26dceb8d7ada9b6f3c47893d8dfaccdbeb3df980) Thanks [@benchristel](https://github.com/benchristel)! - Make the `mafs.point` flag control whether point graphs with fixed numbers of points should use Mafs. Previously, turning on the `mafs.point` flag would enable Mafs for point graphs with unlimited points as well.

### Patch Changes

-   [#1358](https://github.com/Khan/perseus/pull/1358) [`93eeda1e2`](https://github.com/Khan/perseus/commit/93eeda1e2e45345a622f9866bcfd31a27d717e3f) Thanks [@benchristel](https://github.com/benchristel)! - Add TODO comment

*   [#1379](https://github.com/Khan/perseus/pull/1379) [`685fa9048`](https://github.com/Khan/perseus/commit/685fa904815926cfd75105476df63ce76d4f00ae) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Moving around/renaming components so they make more sense for the upcoming hint mode work

-   [#1370](https://github.com/Khan/perseus/pull/1370) [`48e879ace`](https://github.com/Khan/perseus/commit/48e879acee304cac48d67bb0030ac2fc8dc00a50) Thanks [@benchristel](https://github.com/benchristel)! - Internal: copy Mafs' implementation of useMovable into our own useDraggable hook.

## 24.0.0

### Major Changes

-   [#1371](https://github.com/Khan/perseus/pull/1371) [`ba5f33460`](https://github.com/Khan/perseus/commit/ba5f33460d6d5131f95955abae135c9ee138c858) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - update attributes for expression widget button

### Patch Changes

-   [#1364](https://github.com/Khan/perseus/pull/1364) [`35651e097`](https://github.com/Khan/perseus/commit/35651e09710f47d978be03270ba4011ff2dbe591) Thanks [@Myranae](https://github.com/Myranae)! - Fix a bug in the exercise editor where the preview did not update after a change to the number of sides in polygon graphs

*   [#1373](https://github.com/Khan/perseus/pull/1373) [`961510673`](https://github.com/Khan/perseus/commit/96151067381fbfbb9ec325ac6b921ba2830cc344) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Update the interactive graph builder with all currently migrated graph types

## 23.6.0

### Minor Changes

-   [#1360](https://github.com/Khan/perseus/pull/1360) [`753d6eafe`](https://github.com/Khan/perseus/commit/753d6eafe9f18dd1ae00b4a092e765972a514370) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Add the ability to reorder locked figure settings

*   [#1362](https://github.com/Khan/perseus/pull/1362) [`4bb2b8742`](https://github.com/Khan/perseus/commit/4bb2b8742c7396d212734aee34b5d64320ae1b18) Thanks [@Myranae](https://github.com/Myranae)! - Polygon interactive graphs use the legacy graph when numSides is set to unlimited

-   [#1357](https://github.com/Khan/perseus/pull/1357) [`a60809858`](https://github.com/Khan/perseus/commit/a60809858f88ec6403c442e434aac98ecc6b6056) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] UI for adding/editing/deleting a locked polygon

### Patch Changes

-   [#1363](https://github.com/Khan/perseus/pull/1363) [`e5a2dd874`](https://github.com/Khan/perseus/commit/e5a2dd8747f3d2691161874923dbac9b4366d654) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleanup dead code related to input-with-examples

*   [#1368](https://github.com/Khan/perseus/pull/1368) [`86f94e126`](https://github.com/Khan/perseus/commit/86f94e126cedfc9d6c61735054c0d2bb619bc633) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Organize locked figures within Interactive Graph into their own folders for better organization

-   [#1367](https://github.com/Khan/perseus/pull/1367) [`e5a54d805`](https://github.com/Khan/perseus/commit/e5a54d805e8ec09b4641fbee8bc120e173a14ba6) Thanks [@benchristel](https://github.com/benchristel)! - Internal: wrap the Mafs `useMovable` hook, creating a seam where we can add new functionality.

*   [#1356](https://github.com/Khan/perseus/pull/1356) [`c6c5064da`](https://github.com/Khan/perseus/commit/c6c5064da1f9e6a18c4cc49be073a198bcfb3be8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - A fix for performance issues related to Sinusoid and Quadratic graphs

-   [#1366](https://github.com/Khan/perseus/pull/1366) [`1351ca38b`](https://github.com/Khan/perseus/commit/1351ca38b46901d1571d1c06a8234546560acc39) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Add the M2b flag in preparation for locked graphs, labels, and polygon markings.

## 23.5.0

### Minor Changes

-   [#1348](https://github.com/Khan/perseus/pull/1348) [`73ba4f7c9`](https://github.com/Khan/perseus/commit/73ba4f7c9d502e0598617cc4c1710df5c10b086b) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Update the locked ellipse settings so they only take degrees as input.

*   [#1353](https://github.com/Khan/perseus/pull/1353) [`e528c5b2b`](https://github.com/Khan/perseus/commit/e528c5b2b763e6a2ad8fbef31cd98f1f991a354d) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] View a locked polygon

-   [#1351](https://github.com/Khan/perseus/pull/1351) [`9a6517ca2`](https://github.com/Khan/perseus/commit/9a6517ca22857921acdbf206c7c21d989cccdf86) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Add blue and gold to locked figures colorset

### Patch Changes

-   [#1350](https://github.com/Khan/perseus/pull/1350) [`1e877c6d4`](https://github.com/Khan/perseus/commit/1e877c6d44a0de351bfbfa5716391b6522bebbeb) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Add locked vector to storybook story for all locked figures

*   [#1345](https://github.com/Khan/perseus/pull/1345) [`92990f15f`](https://github.com/Khan/perseus/commit/92990f15f4eb020cd079b0eaa607cc8e086acec9) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug in the exercise editor where the preview did not update after a change to the graph type or number of line segments.

## 23.4.0

### Minor Changes

-   [#1330](https://github.com/Khan/perseus/pull/1330) [`1df3824ab`](https://github.com/Khan/perseus/commit/1df3824ab72b121bdebe4d67ca667e5349f0e843) Thanks [@Myranae](https://github.com/Myranae)! - Implement the "angles" snapTo type for Polygon interactive graphs

*   [#1338](https://github.com/Khan/perseus/pull/1338) [`7a530de8d`](https://github.com/Khan/perseus/commit/7a530de8df3d7edf709b4c4e42843b295f8e73bc) Thanks [@Myranae](https://github.com/Myranae)! - Implement the "sides" snapTo type for Polygon interactive graphs

### Patch Changes

-   [#1341](https://github.com/Khan/perseus/pull/1341) [`50c8233ee`](https://github.com/Khan/perseus/commit/50c8233eec4faf3c001a6ce73b3053fa28135961) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Increase default circle radius from 1 to 2.

*   [#1349](https://github.com/Khan/perseus/pull/1349) [`56b2b9f58`](https://github.com/Khan/perseus/commit/56b2b9f58ee44fd2fd297cb53b9ad1495972bf55) Thanks [@nishasy](https://github.com/nishasy)! - Update to Wonder Blocks Form 4.7.1

-   [#1331](https://github.com/Khan/perseus/pull/1331) [`509542a3b`](https://github.com/Khan/perseus/commit/509542a3bb155f3828bd9596858b0a7c46a98319) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Cleaning up internal usage of isValidLocation function.

*   [#1340](https://github.com/Khan/perseus/pull/1340) [`bfb294453`](https://github.com/Khan/perseus/commit/bfb2944530a47fb4ae8d13a5ee218feebec023d9) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Updating for all Linear Systems to have the same color line.

-   [#1337](https://github.com/Khan/perseus/pull/1337) [`4910b2ec3`](https://github.com/Khan/perseus/commit/4910b2ec3385c7d96bab5172a697722ce31f9339) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing blue dot issue in firefox for interactive graph

*   [#1325](https://github.com/Khan/perseus/pull/1325) [`970f94119`](https://github.com/Khan/perseus/commit/970f941197bea8f9eabfe31020160dc3cbfb204d) Thanks [@benchristel](https://github.com/benchristel)! - Refactor the interactive graph state initialization code

## 23.3.0

### Minor Changes

-   [#1333](https://github.com/Khan/perseus/pull/1333) [`7ccb70c12`](https://github.com/Khan/perseus/commit/7ccb70c126a3ab54e5a4dc1264793ccb2577c913) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Remove m1 flag from the code, and put locked vector and locked ellipse UI behind the m2 flag.

## 23.2.0

### Minor Changes

-   [#1318](https://github.com/Khan/perseus/pull/1318) [`e5afe4b27`](https://github.com/Khan/perseus/commit/e5afe4b27be0d83c22b7129dfc566ae0998eac38) Thanks [@benchristel](https://github.com/benchristel)! - Change the cursor to a left-right arrow when the user hovers over the resize point of a circle on a Mafs interactive graph

*   [#1320](https://github.com/Khan/perseus/pull/1320) [`676f6f400`](https://github.com/Khan/perseus/commit/676f6f4001b13001083827cc75a36d28a4b5fb3a) Thanks [@benchristel](https://github.com/benchristel)! - Prevent the sides of polygons on Mafs interactive graphs from crossing

-   [#1321](https://github.com/Khan/perseus/pull/1321) [`6d9b9cbb3`](https://github.com/Khan/perseus/commit/6d9b9cbb3e59ac4185dc5fe78265c117a61d3851) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Add ability to view a locked vector in Interactive Graph

*   [#1326](https://github.com/Khan/perseus/pull/1326) [`322e7eaf7`](https://github.com/Khan/perseus/commit/322e7eaf769574e8fb046a81696b7e580d2ad0af) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Implement "Add locked ellipse" UI

-   [#1332](https://github.com/Khan/perseus/pull/1332) [`f94d98468`](https://github.com/Khan/perseus/commit/f94d98468d2ee94cf6a83f43a39ed563249beee3) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph Editor] Switch from locked circles to locked ellipses

### Patch Changes

-   [#1329](https://github.com/Khan/perseus/pull/1329) [`aaa3026ef`](https://github.com/Khan/perseus/commit/aaa3026ef3ba58d0adb059c1e9043af30c3e1b8b) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensuring that Ray and Linear graphs have consistent types to solve bug crashing content editor.

*   [#1324](https://github.com/Khan/perseus/pull/1324) [`f153e2924`](https://github.com/Khan/perseus/commit/f153e2924b057e1b6238bc41b83da5c7d1bb3d74) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug where, after a page refresh, the interactive graph widget editor displayed the default interactive elements instead of the correct answer to the graph.

## 23.1.0

### Minor Changes

-   [#1315](https://github.com/Khan/perseus/pull/1315) [`73e5828a5`](https://github.com/Khan/perseus/commit/73e5828a5ee219435187402f4942dab32fefc2c4) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of the new Mafs-based Sinusoid Graph

*   [#1309](https://github.com/Khan/perseus/pull/1309) [`c8422cd99`](https://github.com/Khan/perseus/commit/c8422cd99bf3c09b66b602c77240262d1ca68533) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Render locked circles on interactive graphs

### Patch Changes

-   [#1316](https://github.com/Khan/perseus/pull/1316) [`57e72b8d5`](https://github.com/Khan/perseus/commit/57e72b8d5bdb146de52b0bb9f3a206ce7d2fa8a5) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing accessibility bug in image widget.

## 23.0.0

### Major Changes

-   [#1301](https://github.com/Khan/perseus/pull/1301) [`1ca5a12aa`](https://github.com/Khan/perseus/commit/1ca5a12aaea6ec2cd06f778981303e2da7b5889f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove unused/deprecated APIOptions: useDraftEditor and inModal

### Minor Changes

-   [#1283](https://github.com/Khan/perseus/pull/1283) [`3b85777c7`](https://github.com/Khan/perseus/commit/3b85777c7b2b970121a9c5242d34a2f9cdd2319b) Thanks [@daniellewhyte](https://github.com/daniellewhyte)! - Make horizontal divider invisible to screen reader

*   [#1305](https://github.com/Khan/perseus/pull/1305) [`ec600a11e`](https://github.com/Khan/perseus/commit/ec600a11e22420005fbf35157a46e890e6b0d488) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of the new Mafs-based Quadratic Graph for the Interactive Graph Widget

-   [#1310](https://github.com/Khan/perseus/pull/1310) [`e6fc912bf`](https://github.com/Khan/perseus/commit/e6fc912bf907477efeb4c5989fb17b5b1e2a99e8) Thanks [@benchristel](https://github.com/benchristel)! - Upgrade to Mafs 0.18.7, which lets us draw graph axes with thicker lines.

### Patch Changes

-   [#1312](https://github.com/Khan/perseus/pull/1312) [`925f4ee03`](https://github.com/Khan/perseus/commit/925f4ee037e7130b73b471c211050adfd7d44d00) Thanks [@benchristel](https://github.com/benchristel)! - Fix Safari-specific bug where axis tick numbers did not appear

*   [#1301](https://github.com/Khan/perseus/pull/1301) [`1ca5a12aa`](https://github.com/Khan/perseus/commit/1ca5a12aaea6ec2cd06f778981303e2da7b5889f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove duplicate `Empty` type

*   Updated dependencies [[`3b85777c7`](https://github.com/Khan/perseus/commit/3b85777c7b2b970121a9c5242d34a2f9cdd2319b)]:
    -   @khanacademy/simple-markdown@0.12.0
    -   @khanacademy/pure-markdown@0.3.5

## 22.7.0

### Minor Changes

-   [#1303](https://github.com/Khan/perseus/pull/1303) [`49baacd04`](https://github.com/Khan/perseus/commit/49baacd04b981eaa46d1b42af8952ff899152f1d) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure there's enough contrast on the grid lines by switching to offBlack50

### Patch Changes

-   [#1300](https://github.com/Khan/perseus/pull/1300) [`9426dee46`](https://github.com/Khan/perseus/commit/9426dee4608b43f8b6b9ea189b0bc81105b73fa7) Thanks [@benchristel](https://github.com/benchristel)! - Revert Mafs to 0.18.5 to fix a tooling incompatibility with webapp. The latest Mafs needs node 20.11 or higher, while we use 20.5 in some places.

*   [#1299](https://github.com/Khan/perseus/pull/1299) [`364e67884`](https://github.com/Khan/perseus/commit/364e678845a0a02e271f7666e204b12a46f81fa7) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure axis tick labels render below interactive elements.

## 22.6.0

### Minor Changes

-   [#1293](https://github.com/Khan/perseus/pull/1293) [`e14a003be`](https://github.com/Khan/perseus/commit/e14a003beebf73185630416c0b3667ed75b230c2) Thanks [@benchristel](https://github.com/benchristel)! - Fill Mafs interactive circles with blue on hover

*   [#1241](https://github.com/Khan/perseus/pull/1241) [`a0dfc66cc`](https://github.com/Khan/perseus/commit/a0dfc66ccb1d92d4f15e9f1be983217e051e2aaa) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - New Axis Tick Labels and Ticks that can render outside of graph bounds

### Patch Changes

-   [#1289](https://github.com/Khan/perseus/pull/1289) [`42c0c607f`](https://github.com/Khan/perseus/commit/42c0c607f8b4b1713edb578cfb1d8168d1edebd1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: replace some brittle SVG snapshot tests with less brittle visual snapshot tests

*   [#1271](https://github.com/Khan/perseus/pull/1271) [`55039a430`](https://github.com/Khan/perseus/commit/55039a430ef298f3d8a28e27798481130b28ca24) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Bugfix: Arrowhead Rotation Was Incorrect on Some Graphs

-   [#1295](https://github.com/Khan/perseus/pull/1295) [`f6be03dd8`](https://github.com/Khan/perseus/commit/f6be03dd85f0e394df16fb5e632684aea7486216) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug where the arrow at the end of a line or ray would sometimes point to the origin and not the edge of the graph

*   [#1294](https://github.com/Khan/perseus/pull/1294) [`fba227fe8`](https://github.com/Khan/perseus/commit/fba227fe8e2852d171197f7a02fed2b6b2f0d541) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug where axis tick labels on Mafs interactive graphs could be selected and interfere with drag interactions

-   [#1255](https://github.com/Khan/perseus/pull/1255) [`dc0adedeb`](https://github.com/Khan/perseus/commit/dc0adedebbae0c4a1940d67f64e19b0104ac85f4) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Ensure that axis lines and arrowheads have a 2px thickness in Interactive Graphs

*   [#1264](https://github.com/Khan/perseus/pull/1264) [`d70fab6a7`](https://github.com/Khan/perseus/commit/d70fab6a797b04f9365ec1442e96fdddbb100a46) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Show Radio Widget Images on New Line

-   [#1285](https://github.com/Khan/perseus/pull/1285) [`5b52a1569`](https://github.com/Khan/perseus/commit/5b52a156996d7e1debff3490db9fa798d5b95bd3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: refactor the code for initializing linear graph states

## 22.5.1

### Patch Changes

-   [#1267](https://github.com/Khan/perseus/pull/1267) [`3977d361a`](https://github.com/Khan/perseus/commit/3977d361a91db647b79d499cc3f5b695af356f74) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove the `markings` property from the interactive graph state

*   [#1266](https://github.com/Khan/perseus/pull/1266) [`478398ff7`](https://github.com/Khan/perseus/commit/478398ff79cdd558256d628edce16cf14efe6f72) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor the MafsGraph components to deduplicate data across props and state

## 22.5.0

### Minor Changes

-   [#1259](https://github.com/Khan/perseus/pull/1259) [`c07644f63`](https://github.com/Khan/perseus/commit/c07644f63957ada78ba60c9b3ecd7b42e289f67b) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Update all Perseus peer dependencies to match webapp exactly (commit: 2bd290251a8)
    -   @khanacademy/wonder-blocks-banner v3.0.42
    -   @khanacademy/wonder-blocks-button v6.3.1
    -   @khanacademy/wonder-blocks-clickable v4.2.1
    -   @khanacademy/wonder-blocks-core v6.4.0
    -   @khanacademy/wonder-blocks-data v13.0.7
    -   @khanacademy/wonder-blocks-dropdown v5.3.0
    -   @khanacademy/wonder-blocks-form v4.5.1
    -   @khanacademy/wonder-blocks-icon v4.1.0
    -   @khanacademy/wonder-blocks-layout v2.0.32
    -   @khanacademy/wonder-blocks-link v6.1.1
    -   @khanacademy/wonder-blocks-pill v2.2.1
    -   @khanacademy/wonder-blocks-popover v3.2.2
    -   @khanacademy/wonder-blocks-progress-spinner v2.1.1
    -   @khanacademy/wonder-blocks-switch v1.1.16
    -   @khanacademy/wonder-blocks-tokens v1.3.0
    -   @khanacademy/wonder-blocks-tooltip v2.3.1
    -   @khanacademy/wonder-blocks-typography v2.1.11
    -   @khanacademy/wonder-stuff-core v1.5.2
    -   @popperjs/core v^2.10.2
    -   classnames v1.1.4
    -   create-react-class v15.6.3
    -   katex v0.11.1
    -   prop-types v15.6.1
    -   react-popper v^2.2.5

*   [#1261](https://github.com/Khan/perseus/pull/1261) [`f92c52412`](https://github.com/Khan/perseus/commit/f92c524129294c1940c95d5134477c1d0e6193b1) Thanks [@Myranae](https://github.com/Myranae)! - Fix bug where arrow keys did not move all line segments

### Patch Changes

-   [#1256](https://github.com/Khan/perseus/pull/1256) [`9e2f404bb`](https://github.com/Khan/perseus/commit/9e2f404bb52ab599c61a5c322bed492e4568b8ae) Thanks [@benchristel](https://github.com/benchristel)! - Update the styling of interactive circle graphs rendered with Mafs

*   [#1263](https://github.com/Khan/perseus/pull/1263) [`1f03243ba`](https://github.com/Khan/perseus/commit/1f03243ba7ed5a9fe82b1b272bfce4ae4be68212) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug in Mafs linear graphs where the arrows on the ends of the lines would sometimes disappear or flip around

-   [#1260](https://github.com/Khan/perseus/pull/1260) [`896a159a6`](https://github.com/Khan/perseus/commit/896a159a6f602f2453a9e69af0ca73e7081dfc02) Thanks [@nishasy](https://github.com/nishasy)! - Rename "start point" and "end point" to "point 1" and "point 2" respectively in Interactive Graph locked line settings

*   [#1250](https://github.com/Khan/perseus/pull/1250) [`3806759ea`](https://github.com/Khan/perseus/commit/3806759ea4f140724a820d619604d8ef221059f2) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor MovableLine component

*   Updated dependencies [[`c07644f63`](https://github.com/Khan/perseus/commit/c07644f63957ada78ba60c9b3ecd7b42e289f67b), [`c07644f63`](https://github.com/Khan/perseus/commit/c07644f63957ada78ba60c9b3ecd7b42e289f67b)]:
    -   @khanacademy/perseus-linter@0.4.0
    -   @khanacademy/math-input@19.1.0
    -   @khanacademy/pure-markdown@0.3.4

## 22.4.2

### Patch Changes

-   [#1251](https://github.com/Khan/perseus/pull/1251) [`917a6dafb`](https://github.com/Khan/perseus/commit/917a6dafb54cbff371d0d390384d001d11c15a9b) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove useUniqueIdWithMock for label/id in Choice

## 22.4.1

### Patch Changes

-   [#1240](https://github.com/Khan/perseus/pull/1240) [`4a59b85ab`](https://github.com/Khan/perseus/commit/4a59b85ab8d4d49e66bbd771c88e1f3d40c23a85) Thanks [@benchristel](https://github.com/benchristel)! - Change the tab order for movable line segments in interactive graphs. Previously, the order was `(whole segment, first point, second point)`. Now it's `(first point, whole segment, second point)`, which aligns better with the visual layout of the graph.

*   [#1240](https://github.com/Khan/perseus/pull/1240) [`4a59b85ab`](https://github.com/Khan/perseus/commit/4a59b85ab8d4d49e66bbd771c88e1f3d40c23a85) Thanks [@benchristel](https://github.com/benchristel)! - Adjust spacing in locked point and locked line settings

-   [#1235](https://github.com/Khan/perseus/pull/1235) [`87169b22b`](https://github.com/Khan/perseus/commit/87169b22b45c37d7cece4e3fc19acc8665f04c39) Thanks [@jeresig](https://github.com/jeresig)! - Update mathjax-renderer usage, locale is now required for createMathField.

-   Updated dependencies [[`87169b22b`](https://github.com/Khan/perseus/commit/87169b22b45c37d7cece4e3fc19acc8665f04c39)]:
    -   @khanacademy/math-input@19.0.0

## 22.4.0

### Minor Changes

-   [#1229](https://github.com/Khan/perseus/pull/1229) [`3c1e398d5`](https://github.com/Khan/perseus/commit/3c1e398d5f6fd3fad256eedfec821264ba857f9a) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Show Arrowheads on Locked Lines in Interactive Graphs

*   [#1237](https://github.com/Khan/perseus/pull/1237) [`54689a18f`](https://github.com/Khan/perseus/commit/54689a18f73bc29b6601c9309d5385bd47c101b9) Thanks [@handeyeco](https://github.com/handeyeco)! - Rough out new Circle Graph behind a feature flag

### Patch Changes

-   [#1222](https://github.com/Khan/perseus/pull/1222) [`44cf7348c`](https://github.com/Khan/perseus/commit/44cf7348c5f80726da8b93a71e0ce0121b90a4ba) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix @phosphor-icon paths in `explanation` widget

*   [#1243](https://github.com/Khan/perseus/pull/1243) [`ee89a1b01`](https://github.com/Khan/perseus/commit/ee89a1b0169808c9c7fb14c14d2e78975e390ce9) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix dash style for locked lines when kind is 'ray'

## 22.3.0

### Minor Changes

-   [#1210](https://github.com/Khan/perseus/pull/1210) [`2d3c3b49a`](https://github.com/Khan/perseus/commit/2d3c3b49a652020e5bf662b7b19682fa94212755) Thanks [@nishasy](https://github.com/nishasy)! - Limit color set for locked figures in Interactive Graph

### Patch Changes

-   [#1231](https://github.com/Khan/perseus/pull/1231) [`4fae0155d`](https://github.com/Khan/perseus/commit/4fae0155d358ca3c6bfaaac328631fec77d3fbe3) Thanks [@nishasy](https://github.com/nishasy)! - Adjust spacing in locked point and locked line settings

*   [#1232](https://github.com/Khan/perseus/pull/1232) [`cf1dc61b0`](https://github.com/Khan/perseus/commit/cf1dc61b041bbb15bac4120490bfd0f1909f5507) Thanks [@nishasy](https://github.com/nishasy)! - Refactor: separate LockedFigureSettingsAccordion component to reduce redundancy

-   [#1239](https://github.com/Khan/perseus/pull/1239) [`f757db589`](https://github.com/Khan/perseus/commit/f757db589c6500e0e1487e886fc3e92646492f1c) Thanks [@benchristel](https://github.com/benchristel)! - Fix sizing of interactive graph axis labels on mobile

-   Updated dependencies [[`71e74ff64`](https://github.com/Khan/perseus/commit/71e74ff647264f0067d279cfa51e7c9dd8b45043), [`db041577d`](https://github.com/Khan/perseus/commit/db041577dda780e2a871ad9e63c295a1d3fbe185)]:
    -   @khanacademy/math-input@18.1.0

## 22.2.0

### Minor Changes

-   [#1208](https://github.com/Khan/perseus/pull/1208) [`87c0e75d6`](https://github.com/Khan/perseus/commit/87c0e75d6b64723f33d0a2319c34ec5b4a81dfc3) Thanks [@nishasy](https://github.com/nishasy)! - Implement locked rays for Interactive Graph

### Patch Changes

-   [#1223](https://github.com/Khan/perseus/pull/1223) [`162f0c855`](https://github.com/Khan/perseus/commit/162f0c855f1e5b8777bf429fcbd18be73e1b9a11) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Upgrade Mafs to v0.18.5 - includes fix to make dashed lines use a consistent dash style

-   Updated dependencies []:
    -   @khanacademy/pure-markdown@0.3.3

## 22.1.0

### Minor Changes

-   [#1193](https://github.com/Khan/perseus/pull/1193) [`e419bb89c`](https://github.com/Khan/perseus/commit/e419bb89c1001472447f4ec3e5ca7f2fc60e1da9) Thanks [@Myranae](https://github.com/Myranae)! - Add axis labels to Mafs graphs

### Patch Changes

-   [#1187](https://github.com/Khan/perseus/pull/1187) [`f0b51093b`](https://github.com/Khan/perseus/commit/f0b51093b809e2ad3408437bb8eb47ec2bd809e3) Thanks [@benchristel](https://github.com/benchristel)! - Fix a visual bug where the arrowheads of graphed lines were sometimes clipped off at the edge of the graph.

*   [#1212](https://github.com/Khan/perseus/pull/1212) [`b4143615b`](https://github.com/Khan/perseus/commit/b4143615b294da439339836d679052c8e1d479a5) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: interactive graph editor kept resetting state

-   [#1103](https://github.com/Khan/perseus/pull/1103) [`361d5e7ad`](https://github.com/Khan/perseus/commit/361d5e7adcea4c4156ad536bccb2b2b9fa6eb872) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change images so that they are centred everywhere except hints (where they are left-aligned)

*   [#1218](https://github.com/Khan/perseus/pull/1218) [`04f57fdd0`](https://github.com/Khan/perseus/commit/04f57fdd00b9f8327ccb97f612cc2aae33ada1da) Thanks [@nishasy](https://github.com/nishasy)! - Use Wonder Blocks Tooltip for InfoTip

*   Updated dependencies [[`b4143615b`](https://github.com/Khan/perseus/commit/b4143615b294da439339836d679052c8e1d479a5)]:
    -   @khanacademy/math-input@18.0.1

## 22.0.2

### Patch Changes

-   [#1211](https://github.com/Khan/perseus/pull/1211) [`463b80d67`](https://github.com/Khan/perseus/commit/463b80d679d84e6d70c42dd7a019024b9a8e7aec) Thanks [@jeresig](https://github.com/jeresig)! - Add additional blur checks.

## 22.0.1

### Patch Changes

-   [#1209](https://github.com/Khan/perseus/pull/1209) [`08b401d34`](https://github.com/Khan/perseus/commit/08b401d34cd06ad5bdee7298a35d1adb1497f611) Thanks [@jeresig](https://github.com/jeresig)! - Fixes an error when accessing the blur method.

*   [#1204](https://github.com/Khan/perseus/pull/1204) [`87d12ad4a`](https://github.com/Khan/perseus/commit/87d12ad4afedafe70063715163d8f448b4d31b85) Thanks [@benchristel](https://github.com/benchristel)! - Fix bug where arrowheads on Mafs graph axes weren't visible

## 22.0.0

### Major Changes

-   [#1168](https://github.com/Khan/perseus/pull/1168) [`a9c2308f9`](https://github.com/Khan/perseus/commit/a9c2308f907178794cfe761240ae9d1bec839296) Thanks [@jeresig](https://github.com/jeresig)! - Remove wonder-blocks-i18n usage from perseus and perseus-editor packages.

*   [#1153](https://github.com/Khan/perseus/pull/1153) [`22709bd9b`](https://github.com/Khan/perseus/commit/22709bd9be3e7fa7965939c7dc6a548a6189d2af) Thanks [@jeresig](https://github.com/jeresig)! - Remove wonder-blocks-i18n from math-input, support multiple exports in rollup.

### Minor Changes

-   [#1186](https://github.com/Khan/perseus/pull/1186) [`d7fbe3e99`](https://github.com/Khan/perseus/commit/d7fbe3e99eaa8686144442b47c7b46cc9ace6c12) Thanks [@nishasy](https://github.com/nishasy)! - Add UI within InteractiveGraphEditor to add/edit locked lines

*   [#1192](https://github.com/Khan/perseus/pull/1192) [`e86ed507e`](https://github.com/Khan/perseus/commit/e86ed507e67beffb02f59c064f072b8e6fb9f484) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Display tooltip for movable point when option is indicated (Interactive Graph)

-   [#1195](https://github.com/Khan/perseus/pull/1195) [`9b5a9a40a`](https://github.com/Khan/perseus/commit/9b5a9a40a0d3453ccb4e7f2883815869c3d32f37) Thanks [@nishasy](https://github.com/nishasy)! - Use MathJax colors for Interactive Graph locked figures

*   [#1195](https://github.com/Khan/perseus/pull/1195) [`9b5a9a40a`](https://github.com/Khan/perseus/commit/9b5a9a40a0d3453ccb4e7f2883815869c3d32f37) Thanks [@nishasy](https://github.com/nishasy)! - View locked lines on Interactive Graph

### Patch Changes

-   [#1196](https://github.com/Khan/perseus/pull/1196) [`52b57c95d`](https://github.com/Khan/perseus/commit/52b57c95d3e0f8c1445e2a7e862d3a52041b26c2) Thanks [@nishasy](https://github.com/nishasy)! - Rename ColorCircle to ColorSwatch

*   [#1198](https://github.com/Khan/perseus/pull/1198) [`890587ef1`](https://github.com/Khan/perseus/commit/890587ef174007ac019a363874b2088f4b4ca9e9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add Storybook stories for visual regression testing of Mafs interactive graphs

*   Updated dependencies [[`a9c2308f9`](https://github.com/Khan/perseus/commit/a9c2308f907178794cfe761240ae9d1bec839296), [`22709bd9b`](https://github.com/Khan/perseus/commit/22709bd9be3e7fa7965939c7dc6a548a6189d2af)]:
    -   @khanacademy/math-input@18.0.0
    -   @khanacademy/pure-markdown@0.3.2

## 21.6.0

### Minor Changes

-   [#1182](https://github.com/Khan/perseus/pull/1182) [`066719c82`](https://github.com/Khan/perseus/commit/066719c82cbb934287082961de93abb427c7600e) Thanks [@nishasy](https://github.com/nishasy)! - View locked lines on Interactive Graph

*   [#1179](https://github.com/Khan/perseus/pull/1179) [`437bce7be`](https://github.com/Khan/perseus/commit/437bce7be32cbb03e0926719df0e03c193ba6df5) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

-   [#1178](https://github.com/Khan/perseus/pull/1178) [`ba0f36561`](https://github.com/Khan/perseus/commit/ba0f36561bf556b7bd0f85eb98be25c834643022) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Rename internal type `MafsFlags` to `MafsGraphTypeFlags`

*   [#1202](https://github.com/Khan/perseus/pull/1202) [`a1e3fdfee`](https://github.com/Khan/perseus/commit/a1e3fdfee5768209a9d96749e78c5fd0e05f7dfb) Thanks [@nishasy](https://github.com/nishasy)! - Update snapshots

-   [#1177](https://github.com/Khan/perseus/pull/1177) [`f419d18fb`](https://github.com/Khan/perseus/commit/f419d18fbc76ff87720d9d49562c0b43ed1c2b33) Thanks [@nishasy](https://github.com/nishasy)! - LockedPointSettings update: Allow toggleable points, refactor so that it's easy to add lines later

-   Updated dependencies [[`437bce7be`](https://github.com/Khan/perseus/commit/437bce7be32cbb03e0926719df0e03c193ba6df5)]:
    -   @khanacademy/math-input@17.5.0

## 21.5.0

### Minor Changes

-   [#1188](https://github.com/Khan/perseus/pull/1188) [`661964d40`](https://github.com/Khan/perseus/commit/661964d40ba86e6b477ab87224692361f7aaaa27) Thanks [@nedredmond](https://github.com/nedredmond)! - Expose `showSolutions` on ServerItemRenderer

## 21.4.0

### Minor Changes

-   [#1184](https://github.com/Khan/perseus/pull/1184) [`a3d724b86`](https://github.com/Khan/perseus/commit/a3d724b8657edd78266335e236f8eba5f5f1b9dd) Thanks [@nedredmond](https://github.com/nedredmond)! - Adds `showSolutions`, which adds the ability to show all rationales for the radio widget and will deprecate `showshowRationalesForCurrentlySelectedChoices`

*   [#1176](https://github.com/Khan/perseus/pull/1176) [`3da51638b`](https://github.com/Khan/perseus/commit/3da51638b513e10c42da421667c3d877c5dcc161) Thanks [@benchristel](https://github.com/benchristel)! - Style the arrowheads used on lines in Mafs graphs

-   [#1183](https://github.com/Khan/perseus/pull/1183) [`0f80f4089`](https://github.com/Khan/perseus/commit/0f80f4089a6000301fc63ceef24646bd05a26db6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Added new logic for conditionally rendering initial negative axis tick labels.

### Patch Changes

-   [#1185](https://github.com/Khan/perseus/pull/1185) [`dd97c422a`](https://github.com/Khan/perseus/commit/dd97c422a7d40a3786075d8c6988509fc2c43012) Thanks [@benchristel](https://github.com/benchristel)! - Internal: restructure the interactive graph React context to clarify its purpose

*   [#1175](https://github.com/Khan/perseus/pull/1175) [`e3063ddc7`](https://github.com/Khan/perseus/commit/e3063ddc76ad22469ca5a8557bee78216869f5d3) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Ensure that axis ticks are conditionally rendered based on the markings setting.

-   [#1169](https://github.com/Khan/perseus/pull/1169) [`ccead133f`](https://github.com/Khan/perseus/commit/ccead133fa30e1d93e02fd9a7c9e544c750e55ab) Thanks [@handeyeco](https://github.com/handeyeco)! - Add hairLines to MovablePoint for mobile UX

## 21.3.1

### Patch Changes

-   [#1171](https://github.com/Khan/perseus/pull/1171) [`53fa89b50`](https://github.com/Khan/perseus/commit/53fa89b50240309dcf56919b77715e135682e0ee) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Adjust movable point style while dragging

*   [#1170](https://github.com/Khan/perseus/pull/1170) [`9c5363795`](https://github.com/Khan/perseus/commit/9c53637953ff0267306bdc98175be9770bf2f098) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Remove Deprecated Widgets (`lights-puzzle` and `reaction-diagram`)

-   [#1173](https://github.com/Khan/perseus/pull/1173) [`ce547c5ec`](https://github.com/Khan/perseus/commit/ce547c5ec1ef0d17e0adebe24532c93007e82c4d) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change APIOptions.flags to be strongly typed

## 21.3.0

### Minor Changes

-   [#1157](https://github.com/Khan/perseus/pull/1157) [`163e650d4`](https://github.com/Khan/perseus/commit/163e650d47732f80395934761bc44714cd89d937) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Inclusion of new MathJax-rendered tick labels for interactive graph.

*   [#1162](https://github.com/Khan/perseus/pull/1162) [`754934486`](https://github.com/Khan/perseus/commit/754934486b89e3d308e75cd46acde823266ac588) Thanks [@benchristel](https://github.com/benchristel)! - Update the style of focused lines in Mafs interactive graphs

### Patch Changes

-   [#1163](https://github.com/Khan/perseus/pull/1163) [`98ae896e1`](https://github.com/Khan/perseus/commit/98ae896e1b4bb394f4776699e19b0eab020e14eb) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix: don't snap line midpoint in Mafs graph

*   [#1166](https://github.com/Khan/perseus/pull/1166) [`2ba54f4ba`](https://github.com/Khan/perseus/commit/2ba54f4ba2a3e0a447e0975f0a238a62250933ae) Thanks [@handeyeco](https://github.com/handeyeco)! - Split MafsGraph into MafsGraph and StatefulMafsGraph

-   [#1164](https://github.com/Khan/perseus/pull/1164) [`004a62e8e`](https://github.com/Khan/perseus/commit/004a62e8e71e41c7d2d9d86ff9606fdbe5893728) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Restore Padding Around Mafs Graph

*   [#1167](https://github.com/Khan/perseus/pull/1167) [`44f83a700`](https://github.com/Khan/perseus/commit/44f83a700779a0a8dd6b74ba79a99dfcecb47072) Thanks [@handeyeco](https://github.com/handeyeco)! - Bugfix for Mafs SVG positioning bug

## 21.2.2

### Patch Changes

-   [#1160](https://github.com/Khan/perseus/pull/1160) [`000ce4bff`](https://github.com/Khan/perseus/commit/000ce4bff9bc91d7e3adff289a32bea972c4e827) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Style adjustments for Explanation widget button

## 21.2.1

### Patch Changes

-   [#1146](https://github.com/Khan/perseus/pull/1146) [`369316014`](https://github.com/Khan/perseus/commit/369316014208e7bc941de77d65e77586cf9b4d9b) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix focus ring on movable points in interactive-graph widget

## 21.2.0

### Minor Changes

-   [#1142](https://github.com/Khan/perseus/pull/1142) [`f4f85583c`](https://github.com/Khan/perseus/commit/f4f85583c794cd6513914537baf0536e96855ff7) Thanks [@handeyeco](https://github.com/handeyeco)! - Make grid and tick steps act independently in Mafs charts

*   [#1141](https://github.com/Khan/perseus/pull/1141) [`d3faae5a2`](https://github.com/Khan/perseus/commit/d3faae5a25f1a21b72907ba4cd769105c1c2d43b) Thanks [@handeyeco](https://github.com/handeyeco)! - update Mafs store when certain props change

-   [#1143](https://github.com/Khan/perseus/pull/1143) [`df96d28c5`](https://github.com/Khan/perseus/commit/df96d28c5cb6f1503ab907582260edc2448fa8cf) Thanks [@nicolecomputer](https://github.com/nicolecomputer)! - Grid ticks for MAFS

### Patch Changes

-   [#1152](https://github.com/Khan/perseus/pull/1152) [`ab3c47f96`](https://github.com/Khan/perseus/commit/ab3c47f96de9ee42280def09f05429585b7c38b6) Thanks [@benchristel](https://github.com/benchristel)! - Fix hitbox size of movable points on Mafs interactive graphs, to match the legacy graphs

*   [#1155](https://github.com/Khan/perseus/pull/1155) [`3d29e9f8d`](https://github.com/Khan/perseus/commit/3d29e9f8d21bdc49c1c7c97ab3887dd818bcf6d0) Thanks [@benchristel](https://github.com/benchristel)! - Fixed a bug where the wrong point moved if you dragged the endpoint of an interactive line segment after grading the question

-   [#1154](https://github.com/Khan/perseus/pull/1154) [`e2165df84`](https://github.com/Khan/perseus/commit/e2165df84110a94c3ff5251a71da2b82905c36b2) Thanks [@handeyeco](https://github.com/handeyeco)! - Use snap in constrain callback for movable elements

*   [#1148](https://github.com/Khan/perseus/pull/1148) [`9195c4f28`](https://github.com/Khan/perseus/commit/9195c4f284842688f60985e901a8534a9e4ac0c9) Thanks [@nedredmond](https://github.com/nedredmond)! - Fix return type for callback function `onWidgetStartProps`

## 21.1.0

### Minor Changes

-   [#1137](https://github.com/Khan/perseus/pull/1137) [`6341541f4`](https://github.com/Khan/perseus/commit/6341541f44a217e69e5f2599704bb635bf33fb2e) Thanks [@handeyeco](https://github.com/handeyeco)! - Add arrows to axes in Mafs grids

*   [#1139](https://github.com/Khan/perseus/pull/1139) [`e36173d6a`](https://github.com/Khan/perseus/commit/e36173d6a125813f66ec4457d0cccdcba57d87dc) Thanks [@handeyeco](https://github.com/handeyeco)! - Provide graph state to onChange callback in Mafs

-   [#1127](https://github.com/Khan/perseus/pull/1127) [`8089ad435`](https://github.com/Khan/perseus/commit/8089ad43564044c59cad28428f4a744baaba7250) Thanks [@benchristel](https://github.com/benchristel)! - Port the Point interactive graph type to Mafs

### Patch Changes

-   [#1128](https://github.com/Khan/perseus/pull/1128) [`f7aa9a26d`](https://github.com/Khan/perseus/commit/f7aa9a26d5355e7e7e7e5229ca4bb8b71c3e967a) Thanks [@nedredmond](https://github.com/nedredmond)! - Injects SerializedState into prompt composition for radio widgets

*   [#1138](https://github.com/Khan/perseus/pull/1138) [`7ecc1dc64`](https://github.com/Khan/perseus/commit/7ecc1dc64f5c7c249c96c1dff17c884f1ecc442f) Thanks [@benchristel](https://github.com/benchristel)! - Refactor the InteractiveGraphState type to accommodate circle graphs

-   [#1131](https://github.com/Khan/perseus/pull/1131) [`7851bcb85`](https://github.com/Khan/perseus/commit/7851bcb85f5f09c2f93e5c8c435e59adef6afb40) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Adjust Explanation Widget to Handle Lots of Text in its Button

*   [#1132](https://github.com/Khan/perseus/pull/1132) [`3eb870e7a`](https://github.com/Khan/perseus/commit/3eb870e7a1fbcdd0cbec82568491fb9124037057) Thanks [@benchristel](https://github.com/benchristel)! - Internal: revise types used for interactive graph state

## 21.0.0

### Major Changes

-   [#1117](https://github.com/Khan/perseus/pull/1117) [`4a2117e86`](https://github.com/Khan/perseus/commit/4a2117e865b709cd0788c7ddfc0abd011b3d4bac) Thanks [@handeyeco](https://github.com/handeyeco)! - Stop deriving widget type from widget ID

### Patch Changes

-   [#1125](https://github.com/Khan/perseus/pull/1125) [`64fd65129`](https://github.com/Khan/perseus/commit/64fd65129cac78750b848f32e205cb46860ee24b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor getGradableGraph

*   [#1118](https://github.com/Khan/perseus/pull/1118) [`c56633482`](https://github.com/Khan/perseus/commit/c566334824faf9f6f90362bba0276e2ef7d59829) Thanks [@nedredmond](https://github.com/nedredmond)! - Add side length labels to polygon mafs graph

-   [#1122](https://github.com/Khan/perseus/pull/1122) [`ad392c7b1`](https://github.com/Khan/perseus/commit/ad392c7b12ac7a214b03f86b8e68503499aaa381) Thanks [@nedredmond](https://github.com/nedredmond)! - Fix angle-flipping bug on polygon mafs graph

## 20.8.1

### Patch Changes

-   [#1119](https://github.com/Khan/perseus/pull/1119) [`fc01f490f`](https://github.com/Khan/perseus/commit/fc01f490f6aabcfedca10e5833834488234e0efa) Thanks [@nedredmond](https://github.com/nedredmond)! - Show right angle square whether angles are shown or not in mafs polygon graphs

*   [#1112](https://github.com/Khan/perseus/pull/1112) [`0f1f3fdac`](https://github.com/Khan/perseus/commit/0f1f3fdaccd2ad52b660bac5fe691e8a64de728b) Thanks [@benchristel](https://github.com/benchristel)! - Internal: consolidate definition of Mafs-supported interactive graph types

-   [#1120](https://github.com/Khan/perseus/pull/1120) [`1ef9c7b67`](https://github.com/Khan/perseus/commit/1ef9c7b679e911880b77b22001a734be76c7f9a5) Thanks [@benchristel](https://github.com/benchristel)! - Internal: reduce console log noise in tests

*   [#1116](https://github.com/Khan/perseus/pull/1116) [`74c6efc6a`](https://github.com/Khan/perseus/commit/74c6efc6a185c62ab204e21a991012fde6eab12c) Thanks [@nedredmond](https://github.com/nedredmond)! - Fix grid rendering bug for new Mafs graphs

-   [#1105](https://github.com/Khan/perseus/pull/1105) [`76dc2394d`](https://github.com/Khan/perseus/commit/76dc2394dfd1dcdf389923997d104fa2e42e1b38) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Migrate to @khanacademy/wonder-blocks-tokens

*   [#1116](https://github.com/Khan/perseus/pull/1116) [`74c6efc6a`](https://github.com/Khan/perseus/commit/74c6efc6a185c62ab204e21a991012fde6eab12c) Thanks [@nedredmond](https://github.com/nedredmond)! - Add optional angle labels to polygon graph

-   [#1114](https://github.com/Khan/perseus/pull/1114) [`73bc6da07`](https://github.com/Khan/perseus/commit/73bc6da0789a59905590e15bcf8d0ec45f8853b5) Thanks [@benchristel](https://github.com/benchristel)! - Fix a rendering bug in Mafs interactive graphs that have unequal x and y ranges

*   [#1115](https://github.com/Khan/perseus/pull/1115) [`900e1cea8`](https://github.com/Khan/perseus/commit/900e1cea86610c8dab5a481f100ef1a89cb1cf7b) Thanks [@Myranae](https://github.com/Myranae)! - Refactor addWidget to use a string instead of WidgetType and number

-   [#1110](https://github.com/Khan/perseus/pull/1110) [`d2c6e3129`](https://github.com/Khan/perseus/commit/d2c6e3129e1a6488d24bddbc4f4638c9eba9047d) Thanks [@nedredmond](https://github.com/nedredmond)! - Bug fix: mafs grid should render when there is a legacy background and markings other than "none"

*   [#1111](https://github.com/Khan/perseus/pull/1111) [`9139a9246`](https://github.com/Khan/perseus/commit/9139a92468def2b0804ed30d0356b30c08854daf) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug in Mafs graphs where default segments were sometimes incorrectly positioned

*   Updated dependencies [[`76dc2394d`](https://github.com/Khan/perseus/commit/76dc2394dfd1dcdf389923997d104fa2e42e1b38), [`b53cf2a3a`](https://github.com/Khan/perseus/commit/b53cf2a3a3d2e59d95c9428561417a7789522cb6)]:
    -   @khanacademy/math-input@17.4.1

## 20.8.0

### Minor Changes

-   [#1092](https://github.com/Khan/perseus/pull/1092) [`e70d1701`](https://github.com/Khan/perseus/commit/e70d17010eb3943f114ea382025016e5ed68cde5) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fixes to ensure that users can properly focus a math input on mobile devices

### Patch Changes

-   [#1101](https://github.com/Khan/perseus/pull/1101) [`5ce75a23`](https://github.com/Khan/perseus/commit/5ce75a2357a7ab972028fd1fbf6d7378c65f48ec) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Exporting new extract perseus data functions

-   Updated dependencies [[`e70d1701`](https://github.com/Khan/perseus/commit/e70d17010eb3943f114ea382025016e5ed68cde5)]:
    -   @khanacademy/math-input@17.4.0

## 20.7.0

### Minor Changes

-   [#1086](https://github.com/Khan/perseus/pull/1086) [`08e4a422`](https://github.com/Khan/perseus/commit/08e4a4229f57bf5c1c029591fcf5dfa9ef9b4ee2) Thanks [@Myranae](https://github.com/Myranae)! - Add helper functions to remove snowman regexes from webapp

### Patch Changes

-   [#1094](https://github.com/Khan/perseus/pull/1094) [`ed9a9432`](https://github.com/Khan/perseus/commit/ed9a9432935183e3c7b9ec8f55e758e5820f156a) Thanks [@nedredmond](https://github.com/nedredmond)! - Polygon mafs graph behind feature flag

*   [#1096](https://github.com/Khan/perseus/pull/1096) [`c614a001`](https://github.com/Khan/perseus/commit/c614a001003b4a4be395ea86c7d785f967262c64) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Tooling: Upgrade ESLint to latest and apply fixes

*   Updated dependencies [[`c614a001`](https://github.com/Khan/perseus/commit/c614a001003b4a4be395ea86c7d785f967262c64)]:
    -   @khanacademy/kas@0.3.9

## 20.6.0

### Minor Changes

-   [#1090](https://github.com/Khan/perseus/pull/1090) [`20a23a39`](https://github.com/Khan/perseus/commit/20a23a3976a70378e86c8871e47d5497ddc9d51e) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Added new API methods to support our Coach Report Response view.

*   [#1058](https://github.com/Khan/perseus/pull/1058) [`a431883d`](https://github.com/Khan/perseus/commit/a431883d7d157160f07daa27c3d3d08eb07563f5) Thanks [@handeyeco](https://github.com/handeyeco)! - Move widget enum helpers from Webapp to Perseus

### Patch Changes

-   [#1095](https://github.com/Khan/perseus/pull/1095) [`11e04962`](https://github.com/Khan/perseus/commit/11e04962fee178c997ca50d96eaebc446d43e66c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Tooling: Upgrade projects to use TypeScript v5.4.2

*   [#1093](https://github.com/Khan/perseus/pull/1093) [`0cd66f88`](https://github.com/Khan/perseus/commit/0cd66f882e549d2bc3c9e6911a50656e07c549f2) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change APIOptions and APIOptionsWithDefaults comments to JSDoc comments for better tooling support

-   [#1088](https://github.com/Khan/perseus/pull/1088) [`47eade13`](https://github.com/Khan/perseus/commit/47eade137687d829b0ac46ac11218afe1c9308f4) Thanks [@benchristel](https://github.com/benchristel)! - Refactor the InteractiveGraph component to avoid mounting the legacy interactive graph when Mafs is enabled. This ensures that state from the legacy graph doesn't interfere with the Mafs graph

-   Updated dependencies [[`11e04962`](https://github.com/Khan/perseus/commit/11e04962fee178c997ca50d96eaebc446d43e66c)]:
    -   @khanacademy/simple-markdown@0.11.4
    -   @khanacademy/pure-markdown@0.3.1

## 20.5.0

### Minor Changes

-   [#1077](https://github.com/Khan/perseus/pull/1077) [`ab00539f`](https://github.com/Khan/perseus/commit/ab00539f8d9514dff92ba1abe179100038fd79d4) Thanks [@nishasy](https://github.com/nishasy)! - Add UI for adjusting the color of a locked point

## 20.4.1

### Patch Changes

-   [#1084](https://github.com/Khan/perseus/pull/1084) [`d1294120`](https://github.com/Khan/perseus/commit/d1294120fd62d8753aa5c85b3d789a2449739481) Thanks [@nedredmond](https://github.com/nedredmond)! - Migrate `ray` interactive graph type to mafs behind feature flag

## 20.4.0

### Minor Changes

-   [#1080](https://github.com/Khan/perseus/pull/1080) [`512265cc`](https://github.com/Khan/perseus/commit/512265cc5ae75e2ea658255291ef75539b1c1702) Thanks [@nedredmond](https://github.com/nedredmond)! - Migrate Linear and Linear System interactive graphs behind feature flag

### Patch Changes

-   [#1081](https://github.com/Khan/perseus/pull/1081) [`e03e2b03`](https://github.com/Khan/perseus/commit/e03e2b03c9b799f2f900c1f74f1a7b74bd5efe1f) Thanks [@benchristel](https://github.com/benchristel)! - Fix a bug in the Explanation widget that was causing SSR to error out.

## 20.3.1

### Patch Changes

-   [#1078](https://github.com/Khan/perseus/pull/1078) [`e1706bba`](https://github.com/Khan/perseus/commit/e1706bba2e5f38493301ff401d784e8777f4e48f) Thanks [@Myranae](https://github.com/Myranae)! - Move mathjax-renderer dependency from perseus package to root

## 20.3.0

### Minor Changes

-   [#1060](https://github.com/Khan/perseus/pull/1060) [`857ea95b`](https://github.com/Khan/perseus/commit/857ea95bba32b230bca6d43467995cbdc1b9dca9) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Accessibility and Usability Enhancements for Explanation Widget

## 20.2.0

### Minor Changes

-   [#1067](https://github.com/Khan/perseus/pull/1067) [`6196375a`](https://github.com/Khan/perseus/commit/6196375add76025fb1f30473912dd38cc001cca4) Thanks [@nishasy](https://github.com/nishasy)! - Can pass a point into `lockedFigures` into MafsGraph and a point will be displayed.

*   [#1074](https://github.com/Khan/perseus/pull/1074) [`a263e940`](https://github.com/Khan/perseus/commit/a263e940de35cc51a5be81ca507a4e9b6827b422) Thanks [@nishasy](https://github.com/nishasy)! - Add "add a locked figure" UI to interactive graph editor + adding points (mafs graphs only)

### Patch Changes

-   [#1068](https://github.com/Khan/perseus/pull/1068) [`881da724`](https://github.com/Khan/perseus/commit/881da724d36561b2a200af0258ab81523d4d236a) Thanks [@benchristel](https://github.com/benchristel)! - Adjust styling of the movable points and line segments on the Mafs segment graph

*   [#1071](https://github.com/Khan/perseus/pull/1071) [`eb637b35`](https://github.com/Khan/perseus/commit/eb637b3528b6ecaf1df83e53d429b6bdc89613d4) Thanks [@benchristel](https://github.com/benchristel)! - Add a "check answer" button to interactive graphs displayed in the dev flipbook UI

-   [#1073](https://github.com/Khan/perseus/pull/1073) [`ea0db7d9`](https://github.com/Khan/perseus/commit/ea0db7d9b2013637a27f1ea9fc36b46b0a7488a2) Thanks [@benchristel](https://github.com/benchristel)! - Fix color of Mafs line segments

## 20.1.0

### Minor Changes

-   [#1063](https://github.com/Khan/perseus/pull/1063) [`631af3a4`](https://github.com/Khan/perseus/commit/631af3a459e7ee54e552d011438bd7daa6dc9197) Thanks [@benchristel](https://github.com/benchristel)! - You can now move the movable line segments on Mafs graphs by dragging anywhere on the line.

### Patch Changes

-   [#1049](https://github.com/Khan/perseus/pull/1049) [`f5d5852c`](https://github.com/Khan/perseus/commit/f5d5852c4e6c4c7e701433f56ec82cd9fdf77684) Thanks [@nishasy](https://github.com/nishasy)! - Use Wonder Blocks + minor refactoring in interactive graph editor

## 20.0.2

### Patch Changes

-   [#1042](https://github.com/Khan/perseus/pull/1042) [`9ae993c8`](https://github.com/Khan/perseus/commit/9ae993c8beecb0419b2b461916ee704f8b12fb28) Thanks [@nishasy](https://github.com/nishasy)! - Update props in InteractiveGraphSettings and InteractiveGraphEditor to more accurately reflect how they are used. Minor refactoring.

*   [#1062](https://github.com/Khan/perseus/pull/1062) [`48cf0c07`](https://github.com/Khan/perseus/commit/48cf0c07895f66b3d868ce265befc17f316bb785) Thanks [@nedredmond](https://github.com/nedredmond)! - Added debounce to math input update

## 20.0.1

### Patch Changes

-   [#978](https://github.com/Khan/perseus/pull/978) [`881be46f`](https://github.com/Khan/perseus/commit/881be46fc75117d57bab30d1568b417cca5d6976) Thanks [@nishasy](https://github.com/nishasy)! - Update WB Clickable. Stop keypad button clicks from removing focus from the input.

-   Updated dependencies [[`881be46f`](https://github.com/Khan/perseus/commit/881be46fc75117d57bab30d1568b417cca5d6976)]:
    -   @khanacademy/math-input@17.3.0

## 20.0.0

### Major Changes

-   [#1046](https://github.com/Khan/perseus/pull/1046) [`18a2862a`](https://github.com/Khan/perseus/commit/18a2862ab5eb56bc69b527fcad0edf86ad91ba12) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Deprecation of Lights-Puzzle, Simulator, Reaction Diagram, and Sequence Widgets.

## 19.9.0

### Minor Changes

-   [#1055](https://github.com/Khan/perseus/pull/1055) [`bacbb3a2`](https://github.com/Khan/perseus/commit/bacbb3a2ccc06b54531a5a9537be709c165a8a61) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fixing the frequency that we're calling interactionCallback

## 19.8.0

### Minor Changes

-   [#1028](https://github.com/Khan/perseus/pull/1028) [`06abf394`](https://github.com/Khan/perseus/commit/06abf3946f044a7ebfdaddaa369f43f781cb091b) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Typescript improvements for Perseus Widget Options and Widget types

*   [#1047](https://github.com/Khan/perseus/pull/1047) [`ec31bc74`](https://github.com/Khan/perseus/commit/ec31bc74efe089f312895f4133d20440e19aebe9) Thanks [@benchristel](https://github.com/benchristel)! - Make whole segments draggable in Mafs segment graphs

## 19.7.3

### Patch Changes

-   Updated dependencies [[`54a301e9`](https://github.com/Khan/perseus/commit/54a301e9fa264310927c0909899706a786357c4b)]:
    -   @khanacademy/math-input@17.2.3

## 19.7.2

### Patch Changes

-   [#1051](https://github.com/Khan/perseus/pull/1051) [`4ef7b067`](https://github.com/Khan/perseus/commit/4ef7b06705bdab89298b8b36b5773cfdf8ce0bec) Thanks [@nedredmond](https://github.com/nedredmond)! - Remove font import from Mafs wrapper

-   Updated dependencies [[`16ca445c`](https://github.com/Khan/perseus/commit/16ca445cf138b82092518498159de2826b169ee8)]:
    -   @khanacademy/math-input@17.2.2

## 19.7.1

### Patch Changes

-   [#1043](https://github.com/Khan/perseus/pull/1043) [`1b1d0404`](https://github.com/Khan/perseus/commit/1b1d040461dc6c6b9d238a81be4d2d3e96c452d8) Thanks [@nedredmond](https://github.com/nedredmond)! - Bugfixes re: sizing props

## 19.7.0

### Minor Changes

-   [#1023](https://github.com/Khan/perseus/pull/1023) [`3901f863`](https://github.com/Khan/perseus/commit/3901f863f674fec614ec6422af45aa7ad96f0d6d) Thanks [@nedredmond](https://github.com/nedredmond)! - Adds new interactive graph experience behind feature flag

### Patch Changes

-   [#1033](https://github.com/Khan/perseus/pull/1033) [`a78cfc0f`](https://github.com/Khan/perseus/commit/a78cfc0f138fced4b1a465f8774be2c12b2fe789) Thanks [@nishasy](https://github.com/nishasy)! - Update InteractiveGraphSettings to React class. Update `markings` to be "graph" | "grid" | "none" instead of string.

## 19.6.3

### Patch Changes

-   [#1036](https://github.com/Khan/perseus/pull/1036) [`664b037f`](https://github.com/Khan/perseus/commit/664b037fd76e4406f21add1449fc56e90d742148) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add documentation for Widgets type in Renderer

## 19.6.2

### Patch Changes

-   [#1029](https://github.com/Khan/perseus/pull/1029) [`17d05e8e`](https://github.com/Khan/perseus/commit/17d05e8ec4edb417cff8007efd333b166ffdd139) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Migrate to @testing-library/user-event v14.

-   Updated dependencies [[`17d05e8e`](https://github.com/Khan/perseus/commit/17d05e8ec4edb417cff8007efd333b166ffdd139), [`7e4a65f0`](https://github.com/Khan/perseus/commit/7e4a65f0ea795ea004437099de4df8ca3cdbb171)]:
    -   @khanacademy/math-input@17.2.1

## 19.6.1

### Patch Changes

-   [#1014](https://github.com/Khan/perseus/pull/1014) [`b1552885`](https://github.com/Khan/perseus/commit/b155288568a3f13b3983515391cdbf4dd5092a51) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - Fix Spacebar Usage on Explanation Widget

## 19.6.0

### Minor Changes

-   [#1005](https://github.com/Khan/perseus/pull/1005) [`0562929c`](https://github.com/Khan/perseus/commit/0562929c03645028b68da497382489747f0fc2c6) Thanks [@mpolyak](https://github.com/mpolyak)! - In JIPT context rendering split sections into paragraphs in ArticleRenderer

*   [#996](https://github.com/Khan/perseus/pull/996) [`4e2b5100`](https://github.com/Khan/perseus/commit/4e2b51002e41c8f36051775a7ceff4fd1a564526) Thanks [@mpolyak](https://github.com/mpolyak)! - Revert disabling markdown parser list rule in JIPT context

### Patch Changes

-   Updated dependencies [[`0562929c`](https://github.com/Khan/perseus/commit/0562929c03645028b68da497382489747f0fc2c6), [`4e2b5100`](https://github.com/Khan/perseus/commit/4e2b51002e41c8f36051775a7ceff4fd1a564526)]:
    -   @khanacademy/pure-markdown@0.3.0

## 19.5.1

### Patch Changes

-   [#1020](https://github.com/Khan/perseus/pull/1020) [`30405816`](https://github.com/Khan/perseus/commit/3040581645a67f518920fdf6d94b4f78f2233f0c) Thanks [@nishasy](https://github.com/nishasy)! - Undo update to GraphSettings making it a class function

## 19.5.0

### Minor Changes

-   [#1000](https://github.com/Khan/perseus/pull/1000) [`7038c046`](https://github.com/Khan/perseus/commit/7038c046d3e869e4ad43e3805248f06d61a94af0) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Bug fixes to ensure that users can properly interact with the numberline widget

### Patch Changes

-   Updated dependencies [[`7038c046`](https://github.com/Khan/perseus/commit/7038c046d3e869e4ad43e3805248f06d61a94af0)]:
    -   @khanacademy/math-input@17.2.0

## 19.4.0

### Minor Changes

-   [#980](https://github.com/Khan/perseus/pull/980) [`7d4d098d`](https://github.com/Khan/perseus/commit/7d4d098dbdbc3f41e89d7e118c8cd83fbcaeb928) Thanks [@Myranae](https://github.com/Myranae)! - Create a helper function for generating correctly typed Perseus test items

### Patch Changes

-   [#1009](https://github.com/Khan/perseus/pull/1009) [`7c030e61`](https://github.com/Khan/perseus/commit/7c030e61613b67ba92d2fc4f0015c85e0af6b878) Thanks [@nishasy](https://github.com/nishasy)! - Update GraphSettings to React class. Update `markings` type to be "graph" | "grid" | "none" instead of string.

## 19.3.1

### Patch Changes

-   [#997](https://github.com/Khan/perseus/pull/997) [`6ef53d21`](https://github.com/Khan/perseus/commit/6ef53d213fae13977effbd28c784aa6cd91c6e7f) Thanks [@nishasy](https://github.com/nishasy)! - Add a type for LockedPoint

## 19.3.0

### Minor Changes

-   [#992](https://github.com/Khan/perseus/pull/992) [`955ae480`](https://github.com/Khan/perseus/commit/955ae480a822d875784fb2de65240fe1acd283a5) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Update of interactionCallback to return current user input data

*   [#1006](https://github.com/Khan/perseus/pull/1006) [`17c38bf7`](https://github.com/Khan/perseus/commit/17c38bf743da3675d8ce13d4dc3c0b8efaa93d89) Thanks [@benchristel](https://github.com/benchristel)! - Allow learners to type trig operators in any language in the Expression widget

### Patch Changes

-   Updated dependencies [[`17c38bf7`](https://github.com/Khan/perseus/commit/17c38bf743da3675d8ce13d4dc3c0b8efaa93d89)]:
    -   @khanacademy/math-input@17.1.0

## 19.2.1

### Patch Changes

-   [#1001](https://github.com/Khan/perseus/pull/1001) [`f30c6639`](https://github.com/Khan/perseus/commit/f30c663941a21189f3520b7e38beda0e38320ed3) Thanks [@nishasy](https://github.com/nishasy)! - Expression widget is marked as `accessible` internally. This will stop disabling the "requires screen or mouse" checkbox in the exercise editor for exercises that use expression widget.

## 19.2.0

### Minor Changes

-   [#989](https://github.com/Khan/perseus/pull/989) [`97b5bbfb`](https://github.com/Khan/perseus/commit/97b5bbfbea591d3b6d814ed4717135138fb30dec) Thanks [@aag](https://github.com/aag)! - Add a new python-program widget and its editor

### Patch Changes

-   [#995](https://github.com/Khan/perseus/pull/995) [`a4ead994`](https://github.com/Khan/perseus/commit/a4ead9940cddc09434b823039ff51b85ecd9e639) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor wrapped Raphael SVGs to be ES6 classes

*   [#995](https://github.com/Khan/perseus/pull/995) [`a4ead994`](https://github.com/Khan/perseus/commit/a4ead9940cddc09434b823039ff51b85ecd9e639) Thanks [@benchristel](https://github.com/benchristel)! - Update formatting for Prettier 2.8.8

*   Updated dependencies [[`a4ead994`](https://github.com/Khan/perseus/commit/a4ead9940cddc09434b823039ff51b85ecd9e639)]:
    -   @khanacademy/math-input@17.0.8
    -   @khanacademy/perseus-linter@0.3.12
    -   @khanacademy/pure-markdown@0.2.15

## 19.1.9

### Patch Changes

-   [#986](https://github.com/Khan/perseus/pull/986) [`585a3fe9`](https://github.com/Khan/perseus/commit/585a3fe9aaa26ee550d36768c36e626f626a3417) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Wrap some radio widget strings that a learner would see in `i18n._()` calls so they can be localized.

*   [#987](https://github.com/Khan/perseus/pull/987) [`e4ca3c53`](https://github.com/Khan/perseus/commit/e4ca3c5384e9a16e79e4fb2704c0a6dd3c4ebf54) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Move Graphie's addMouseLayer function directly onto class (avoid metaprogramming)

-   [#979](https://github.com/Khan/perseus/pull/979) [`9f2eafe4`](https://github.com/Khan/perseus/commit/9f2eafe4c4649fd1ee1a83611b53908eb9cf3468) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Improve types for Graphie's getMousePx and getMouseCoord functions

*   [#975](https://github.com/Khan/perseus/pull/975) [`36a5ebe1`](https://github.com/Khan/perseus/commit/36a5ebe1ef373058090841fc734778c06e318397) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add tests to cover Graphie's addMouseLayer() function - includes some related type improvements.

## 19.1.8

### Patch Changes

-   [#982](https://github.com/Khan/perseus/pull/982) [`279c3730`](https://github.com/Khan/perseus/commit/279c3730fba6a9854b1434ba7499f5c5cfd2151a) Thanks [@nedredmond](https://github.com/nedredmond)! - Inject localized MathSpeak into MathQuill

-   Updated dependencies [[`279c3730`](https://github.com/Khan/perseus/commit/279c3730fba6a9854b1434ba7499f5c5cfd2151a)]:
    -   @khanacademy/math-input@17.0.7

## 19.1.7

### Patch Changes

-   [#974](https://github.com/Khan/perseus/pull/974) [`ca0af2eb`](https://github.com/Khan/perseus/commit/ca0af2eb613ece0be8c59798d0e886577c9590c7) Thanks [@nishasy](https://github.com/nishasy)! - Stop keypad from closing when math input field is clicked

*   [#969](https://github.com/Khan/perseus/pull/969) [`3f718367`](https://github.com/Khan/perseus/commit/3f718367f82ecb8819b91220831e34becdbab8c9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor MovablePoint to be an ES6 class

*   Updated dependencies [[`cdf7c0aa`](https://github.com/Khan/perseus/commit/cdf7c0aa0f095b8afba429f2da5328cc11cdb7a3)]:
    -   @khanacademy/math-input@17.0.6

## 19.1.6

### Patch Changes

-   [#971](https://github.com/Khan/perseus/pull/971) [`90ff7a48`](https://github.com/Khan/perseus/commit/90ff7a483b01552a556c7852427e98153cc20417) Thanks [@benchristel](https://github.com/benchristel)! - Remove source files from the distributed NPM package

-   Updated dependencies [[`90ff7a48`](https://github.com/Khan/perseus/commit/90ff7a483b01552a556c7852427e98153cc20417)]:
    -   @khanacademy/kas@0.3.8
    -   @khanacademy/kmath@0.1.12
    -   @khanacademy/math-input@17.0.5
    -   @khanacademy/perseus-core@1.4.2
    -   @khanacademy/perseus-linter@0.3.11
    -   @khanacademy/pure-markdown@0.2.14
    -   @khanacademy/simple-markdown@0.11.3

## 19.1.5

### Patch Changes

-   [#964](https://github.com/Khan/perseus/pull/964) [`d8fbc251`](https://github.com/Khan/perseus/commit/d8fbc25170bd671ad984893553f79f44e3a0d048) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor Movable to be an ES6 class

-   Updated dependencies [[`d8fbc251`](https://github.com/Khan/perseus/commit/d8fbc25170bd671ad984893553f79f44e3a0d048), [`ba44dd40`](https://github.com/Khan/perseus/commit/ba44dd405272b066615099c8bd30033715305939)]:
    -   @khanacademy/kmath@0.1.11
    -   @khanacademy/math-input@17.0.4

## 19.1.4

### Patch Changes

-   [#958](https://github.com/Khan/perseus/pull/958) [`729b419a`](https://github.com/Khan/perseus/commit/729b419a5c31eaa6ac4da996a0683a2fdffc5997) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add tests for normalizeOptions function (used by Movable)

*   [#960](https://github.com/Khan/perseus/pull/960) [`ce0227c1`](https://github.com/Khan/perseus/commit/ce0227c1d7b432b6a9484c32542ddf23d27b1e95) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Add tests for Movable pseudo-class

*   Updated dependencies [[`a4a4dc44`](https://github.com/Khan/perseus/commit/a4a4dc447037eaea83423dc21a15076435c4b638)]:
    -   @khanacademy/math-input@17.0.3

## 19.1.3

### Patch Changes

-   [#957](https://github.com/Khan/perseus/pull/957) [`19114138`](https://github.com/Khan/perseus/commit/1911413844b59ef87d5b2329f6120e4568be9ae3) Thanks [@nedredmond](https://github.com/nedredmond)! - Updated tests

*   [#952](https://github.com/Khan/perseus/pull/952) [`6bebefcb`](https://github.com/Khan/perseus/commit/6bebefcb4ce54c3ed0d57707c34d4399f763368f) Thanks [@nedredmond](https://github.com/nedredmond)! - Screenreader reads Label Image Widget answer pills

-   [#961](https://github.com/Khan/perseus/pull/961) [`03e1461f`](https://github.com/Khan/perseus/commit/03e1461fe16d5dd31fd1f6d11669126dce96f088) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Ensure the deprecated-standin widget replaces the transformer widget which is now removed

-   Updated dependencies [[`19114138`](https://github.com/Khan/perseus/commit/1911413844b59ef87d5b2329f6120e4568be9ae3)]:
    -   @khanacademy/math-input@17.0.2

## 19.1.2

### Patch Changes

-   [#954](https://github.com/Khan/perseus/pull/954) [`43820ff9`](https://github.com/Khan/perseus/commit/43820ff9ce391682b951279a4c6fb9e3db966eb9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Fix @ts-expect-errors related to Graphie

*   [#956](https://github.com/Khan/perseus/pull/956) [`14e107f5`](https://github.com/Khan/perseus/commit/14e107f57c10fb3a442e55506810eb309caced24) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix bug when replacing transformer widget with deprecated-standin

*   Updated dependencies [[`43820ff9`](https://github.com/Khan/perseus/commit/43820ff9ce391682b951279a4c6fb9e3db966eb9)]:
    -   @khanacademy/kmath@0.1.10

## 19.1.1

### Patch Changes

-   Updated dependencies [[`8c8af142`](https://github.com/Khan/perseus/commit/8c8af1425a5cd257ca894b20bdb481f7148ffa7d)]:
    -   @khanacademy/math-input@17.0.1

## 19.1.0

### Minor Changes

-   [#895](https://github.com/Khan/perseus/pull/895) [`15b4bc02`](https://github.com/Khan/perseus/commit/15b4bc02d65fd1900e01ce7dd35863c1be579d73) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Export utility Range and Size types from package

*   [#942](https://github.com/Khan/perseus/pull/942) [`319e330e`](https://github.com/Khan/perseus/commit/319e330ed77d2145266a9b231693ac65320032a2) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Creation of a new callback that can return the WidgetsStartProps

-   [#937](https://github.com/Khan/perseus/pull/937) [`ef898f77`](https://github.com/Khan/perseus/commit/ef898f77f45f3494f5012d2db52a3461aad93c69) Thanks [@nishasy](https://github.com/nishasy)! - bumped mathquill version + minor type updates

### Patch Changes

-   [#935](https://github.com/Khan/perseus/pull/935) [`0b737502`](https://github.com/Khan/perseus/commit/0b7375023826ef5ee46eb5ae00136b2356e10be4) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor graphie.ts

*   [#945](https://github.com/Khan/perseus/pull/945) [`3bfd44e3`](https://github.com/Khan/perseus/commit/3bfd44e37643cdd13392fbaabb9fb4370378d2b3) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor graphie.ts

-   [#949](https://github.com/Khan/perseus/pull/949) [`59ce1e09`](https://github.com/Khan/perseus/commit/59ce1e0990cecd1123d7b9a671b032fcd03ce1b1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: use built-in JS functions instead of underscore

*   [#946](https://github.com/Khan/perseus/pull/946) [`f16e4184`](https://github.com/Khan/perseus/commit/f16e4184a24dcdaafc0cb4ebde5651f5bb135df9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve type coverage in graphie.ts and interactive.ts

-   [#951](https://github.com/Khan/perseus/pull/951) [`247f8b1b`](https://github.com/Khan/perseus/commit/247f8b1be0647c39a5cabd9ce72a216d750a707b) Thanks [@handeyeco](https://github.com/handeyeco)! - Rename helper that's not in-use yet.

*   [#943](https://github.com/Khan/perseus/pull/943) [`62e04cfa`](https://github.com/Khan/perseus/commit/62e04cfa3139c6417442cbb96f8012d098a7c279) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add tests for Graphie drawing tools

-   [#944](https://github.com/Khan/perseus/pull/944) [`583becef`](https://github.com/Khan/perseus/commit/583becefbf690e96df709bcb7f8150cf686deadf) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove unused code from Graphie drawing tools

-   Updated dependencies [[`ef898f77`](https://github.com/Khan/perseus/commit/ef898f77f45f3494f5012d2db52a3461aad93c69), [`59ce1e09`](https://github.com/Khan/perseus/commit/59ce1e0990cecd1123d7b9a671b032fcd03ce1b1)]:
    -   @khanacademy/math-input@17.0.0
    -   @khanacademy/kmath@0.1.9

## 19.0.0

### Major Changes

-   [#915](https://github.com/Khan/perseus/pull/915) [`98bf2106`](https://github.com/Khan/perseus/commit/98bf2106e0ae56f37f3c0c2d0a5563802e4db62d) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Remove Transformer widget and replace with a standin widget

## 18.0.1

### Patch Changes

-   [#940](https://github.com/Khan/perseus/pull/940) [`e970dfcc`](https://github.com/Khan/perseus/commit/e970dfcc51e7b535e94669e6ffe0cbdd6d9b7b89) Thanks [@nishasy](https://github.com/nishasy)! - Fixed the answer pill's height in Label Image widget to account for multi-line answers

-   Updated dependencies [[`e970dfcc`](https://github.com/Khan/perseus/commit/e970dfcc51e7b535e94669e6ffe0cbdd6d9b7b89)]:
    -   @khanacademy/math-input@16.5.1

## 18.0.0

### Major Changes

-   [#933](https://github.com/Khan/perseus/pull/933) [`851c2cb8`](https://github.com/Khan/perseus/commit/851c2cb8cd6f6c0d6a62343f9232cc618476b85e) Thanks [@handeyeco](https://github.com/handeyeco)! - Update external and internal facing Perseus types

### Minor Changes

-   [#925](https://github.com/Khan/perseus/pull/925) [`f7ac2929`](https://github.com/Khan/perseus/commit/f7ac2929ac18e6fd18b1e6c460350d5119762b42) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Design changes to the standin widget

*   [#938](https://github.com/Khan/perseus/pull/938) [`738aa661`](https://github.com/Khan/perseus/commit/738aa6613fdf752b8a4348c43690666fb5f0531f) Thanks [@handeyeco](https://github.com/handeyeco)! - export parsePerseusJSON helper

-   [#936](https://github.com/Khan/perseus/pull/936) [`d95e7044`](https://github.com/Khan/perseus/commit/d95e70444e2d038460a3b3fbe4e3c5aa4f4bd41d) Thanks [@Myranae](https://github.com/Myranae)! - Add helper functions for extracting perseus data

### Patch Changes

-   [#929](https://github.com/Khan/perseus/pull/929) [`87bfcc6f`](https://github.com/Khan/perseus/commit/87bfcc6f4a59a95027d76018625802726aa0d309) Thanks [@benchristel](https://github.com/benchristel)! - Internal: delete dead code from graphie.ts

*   [#934](https://github.com/Khan/perseus/pull/934) [`6c3b6afe`](https://github.com/Khan/perseus/commit/6c3b6afea87f95bc3dc1da78cc0ddd29418d14dc) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Refactor graphie.ts

-   [#927](https://github.com/Khan/perseus/pull/927) [`1e179194`](https://github.com/Khan/perseus/commit/1e179194e9674b267be11c280f80faa5cc671d91) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused code related to KaTeX and MathJax 2. It's no longer needed
    because all callers have upgraded to MathJax 3.

*   [#926](https://github.com/Khan/perseus/pull/926) [`4c2c2abc`](https://github.com/Khan/perseus/commit/4c2c2abc9c8dbe57a0036ff7873926ef5ecdd6e6) Thanks [@nedredmond](https://github.com/nedredmond)! - Upgrade MathJax

-   [#930](https://github.com/Khan/perseus/pull/930) [`544ca540`](https://github.com/Khan/perseus/commit/544ca540469b2d0b34a8d00de256872d32648fda) Thanks [@nedredmond](https://github.com/nedredmond)! - Remove centering style from image widget

*   [#931](https://github.com/Khan/perseus/pull/931) [`76ebdc76`](https://github.com/Khan/perseus/commit/76ebdc7620a2f1ffe28524f95a99a13393162951) Thanks [@benchristel](https://github.com/benchristel)! - Refactor graphie.ts and remove unused cartToPolar function

-   [#932](https://github.com/Khan/perseus/pull/932) [`237593b8`](https://github.com/Khan/perseus/commit/237593b8d5bd36148cb5adabf51a796acf8f81a4) Thanks [@benchristel](https://github.com/benchristel)! - Refactor graphie.ts to use modern JS/TS syntax. No external-facing changes intended.

## 17.8.0

### Minor Changes

-   [#917](https://github.com/Khan/perseus/pull/917) [`a5479339`](https://github.com/Khan/perseus/commit/a547933946b8be33b388fa4654d87289734848f0) Thanks [@Myranae](https://github.com/Myranae)! - Update Perseus' Storybook to use MathJax instead of KaTeX

## 17.7.0

### Minor Changes

-   [#921](https://github.com/Khan/perseus/pull/921) [`81b9a562`](https://github.com/Khan/perseus/commit/81b9a562d0fb8ff2cd82e708781432bff8437116) Thanks [@benchristel](https://github.com/benchristel)! - Make the Expression widget treat `sen` as equivalent to `sin`. The spelling
    `sen` is used in Portuguese.

### Patch Changes

-   Updated dependencies [[`81b9a562`](https://github.com/Khan/perseus/commit/81b9a562d0fb8ff2cd82e708781432bff8437116)]:
    -   @khanacademy/math-input@16.5.0

## 17.6.2

### Patch Changes

-   [#918](https://github.com/Khan/perseus/pull/918) [`21222f55`](https://github.com/Khan/perseus/commit/21222f55b1efd46acbc0fe1dcc8aa0399b8555ee) Thanks [@nedredmond](https://github.com/nedredmond)! - Fix bug that caused svg to be 300px wide

## 17.6.1

### Patch Changes

-   [#881](https://github.com/Khan/perseus/pull/881) [`f02eb991`](https://github.com/Khan/perseus/commit/f02eb991cec37dcff02056c0d6b54fc6dfd96948) Thanks [@nedredmond](https://github.com/nedredmond)! - Swap out Label Image custom dropdown for WonderBlocks

*   [#870](https://github.com/Khan/perseus/pull/870) [`9354fb55`](https://github.com/Khan/perseus/commit/9354fb55357f2441a2ca6198c52cca33edeba3c0) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Replace transformer widget with a deprecated-standin widget

*   Updated dependencies [[`f02eb991`](https://github.com/Khan/perseus/commit/f02eb991cec37dcff02056c0d6b54fc6dfd96948)]:
    -   @khanacademy/math-input@16.4.1

## 17.6.0

### Minor Changes

-   [#907](https://github.com/Khan/perseus/pull/907) [`83884550`](https://github.com/Khan/perseus/commit/83884550df8b394e9afa6e95947c987614e2d242) Thanks [@nishasy](https://github.com/nishasy)! - Display names have been updated to better match type names

## 17.5.0

### Minor Changes

-   [#909](https://github.com/Khan/perseus/pull/909) [`6c841f55`](https://github.com/Khan/perseus/commit/6c841f55027c87bfc8339816dac582f175a84193) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Reworked onFocusChange logic to solve a bug on initial render.

### Patch Changes

-   [#908](https://github.com/Khan/perseus/pull/908) [`29563723`](https://github.com/Khan/perseus/commit/29563723cf229a9169d0c78a0174a8dbc8029861) Thanks [@benchristel](https://github.com/benchristel)! - Lighten the background color for odd-numbered rows of Markdown tables on
    desktop-sized screens. Previously, the color was `#ededed`; it is now
    `#f7f8fa` (Wonder Blocks offWhite).

    This change ensures that color-coded math expressions will have accessible
    contrast with the background.

## 17.4.0

### Minor Changes

-   [#902](https://github.com/Khan/perseus/pull/902) [`c9db8185`](https://github.com/Khan/perseus/commit/c9db818510e2e0fd142c23298890dcad89a7549a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updated OnFocusChange method to return the keypadHeight rather than the DOMNode

### Patch Changes

-   [#887](https://github.com/Khan/perseus/pull/887) [`d09fdb98`](https://github.com/Khan/perseus/commit/d09fdb98963f23dbeb2009518513db671e0f09bb) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Export `PerseusItem` type which represents an exercise question

## 17.3.3

### Patch Changes

-   [#876](https://github.com/Khan/perseus/pull/876) [`fdc00c90`](https://github.com/Khan/perseus/commit/fdc00c90a19d3e241b3a5cdc2b1df5d761b24af3) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Adjust CSS to ensure all `code` and `pre` blocks rendered by Perseus have a monospace font and common styling

## 17.3.2

### Patch Changes

-   [#850](https://github.com/Khan/perseus/pull/850) [`f4cd2a76`](https://github.com/Khan/perseus/commit/f4cd2a7639556312af75b9ba9c6a97c41c94beac) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Widget rendering errors are now reported as distinct errors to the Perseus logging infrastructure.

## 17.3.1

### Patch Changes

-   [#873](https://github.com/Khan/perseus/pull/873) [`b7777865`](https://github.com/Khan/perseus/commit/b777786517afc289e92201e3fea876c30c493290) Thanks [@nedredmond](https://github.com/nedredmond)! - Prevent paragraph class from being added to answer pills component

-   Updated dependencies [[`610ebba2`](https://github.com/Khan/perseus/commit/610ebba29ab8b2ee4ddf4879f8c8b87993f29b20)]:
    -   @khanacademy/math-input@16.4.0

## 17.3.0

### Minor Changes

-   [#867](https://github.com/Khan/perseus/pull/867) [`378294da`](https://github.com/Khan/perseus/commit/378294da3d207839a861333175920b562773ee97) Thanks [@nedredmond](https://github.com/nedredmond)! - Update and export PerseusAnswerArea type

### Patch Changes

-   [#869](https://github.com/Khan/perseus/pull/869) [`57eeec68`](https://github.com/Khan/perseus/commit/57eeec681072591c64b633527833f3ab9f6e3f1a) Thanks [@nedredmond](https://github.com/nedredmond)! - Remove new unused field from PerseusAnswerArea API

## 17.2.0

### Minor Changes

-   [#863](https://github.com/Khan/perseus/pull/863) [`f910bd72`](https://github.com/Khan/perseus/commit/f910bd72fc5cbf88a1a00d57f8aefa8eea2c755d) Thanks [@handeyeco](https://github.com/handeyeco)! - Localize the multiplication symbol in MathInput

### Patch Changes

-   [#865](https://github.com/Khan/perseus/pull/865) [`347d6d15`](https://github.com/Khan/perseus/commit/347d6d15ee7989819852067e5916a86725e95def) Thanks [@nedredmond](https://github.com/nedredmond)! - Make label for hide answers switch in Label Image Widget into label tag

-   Updated dependencies [[`f910bd72`](https://github.com/Khan/perseus/commit/f910bd72fc5cbf88a1a00d57f8aefa8eea2c755d)]:
    -   @khanacademy/math-input@16.3.0

## 17.1.1

### Patch Changes

-   Updated dependencies [[`cbcc0e68`](https://github.com/Khan/perseus/commit/cbcc0e689b6d4640361c14ae112c476fb061d5f4), [`e7bec961`](https://github.com/Khan/perseus/commit/e7bec961bc5136bcaeb4ebb4b6744b0809f372ec)]:
    -   @khanacademy/math-input@16.2.0

## 17.1.0

### Minor Changes

-   [#804](https://github.com/Khan/perseus/pull/804) [`2c295e2c`](https://github.com/Khan/perseus/commit/2c295e2c26ff2bf15e1e8e82bcc34e04e4b9bab0) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Add pill that contains answer after selection in Label Image Widget

*   [#804](https://github.com/Khan/perseus/pull/804) [`6f530d58`](https://github.com/Khan/perseus/commit/6f530d58b4368fb3c38d62d4dcf1f63cecf67d90) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Use WB Pill + `react-popper` to get hovering answer pill in Label Image Widget

-   [#804](https://github.com/Khan/perseus/pull/804) [`cccf1897`](https://github.com/Khan/perseus/commit/cccf1897da294e4b1fec804f2639c1c56bd68201) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Adds "hide answers" toggle to hide answer pills on label image widget

### Patch Changes

-   [#804](https://github.com/Khan/perseus/pull/804) [`ce343147`](https://github.com/Khan/perseus/commit/ce343147f558c2f2a1dcbabae20bdba22c0de86d) Thanks [@nixterrimus](https://github.com/nixterrimus)! - For wide image, label image popovers only go above or below marker

*   [#804](https://github.com/Khan/perseus/pull/804) [`1c8f2753`](https://github.com/Khan/perseus/commit/1c8f275391b02bef8e14d1daccef8fadea9066cd) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Implement hover on label image pills

-   [#856](https://github.com/Khan/perseus/pull/856) [`6c323dc3`](https://github.com/Khan/perseus/commit/6c323dc37e7cc972fe5a1ab7cbf90a23bf4dd3a0) Thanks [@nedredmond](https://github.com/nedredmond)! - Upgrade WB

*   [#858](https://github.com/Khan/perseus/pull/858) [`7433c91b`](https://github.com/Khan/perseus/commit/7433c91bb05ad0441475f40bcd05a3076e7e19f1) Thanks [@nedredmond](https://github.com/nedredmond)! - Remove custom event listeners from label image widget and use WB's built-in functionality to achieve the same thing. Fixes a bug where answer choices were not dismissing as expected.

-   [#804](https://github.com/Khan/perseus/pull/804) [`dd41dd0e`](https://github.com/Khan/perseus/commit/dd41dd0e8bc76a414bb5906bba4648f57547f188) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Reverts Perseus global mobile styles for answer pill in label image widget

*   [#804](https://github.com/Khan/perseus/pull/804) [`53612027`](https://github.com/Khan/perseus/commit/536120272b8cae3b01cdbe09a59488cc4704329d) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Label image dot styles

-   [#861](https://github.com/Khan/perseus/pull/861) [`bb9cd667`](https://github.com/Khan/perseus/commit/bb9cd667dbb4a38724ae174063021fdf18040f9b) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Bug fix: dont hide chevron in label image on focus

*   [#862](https://github.com/Khan/perseus/pull/862) [`4553af79`](https://github.com/Khan/perseus/commit/4553af79a26fc0e635d7dc03be74f39cb00a05f6) Thanks [@nedredmond](https://github.com/nedredmond)! - Darken green to match accessible pill color

-   [#804](https://github.com/Khan/perseus/pull/804) [`07537aae`](https://github.com/Khan/perseus/commit/07537aae870866f4418055b5956e9387f85f72c4) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Add periodicTableWithKey to `perseus-types`

*   [#804](https://github.com/Khan/perseus/pull/804) [`bb81559e`](https://github.com/Khan/perseus/commit/bb81559e02359092ba4d48107010c476b5ae09d5) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Give label image widget switch an accessible label.

-   [#804](https://github.com/Khan/perseus/pull/804) [`fd09014c`](https://github.com/Khan/perseus/commit/fd09014c26e33d2c83a1e6ae3672027ac9583d41) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Minor CSS change to label image

*   [#860](https://github.com/Khan/perseus/pull/860) [`1f4e17ba`](https://github.com/Khan/perseus/commit/1f4e17ba77e1491523813655af18a70285a25989) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Add hover states in label-image widget

-   [#804](https://github.com/Khan/perseus/pull/804) [`f6be48a9`](https://github.com/Khan/perseus/commit/f6be48a96795858e009bea18cc1092d150f98b71) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Change marker styles in label image widget

*   [#804](https://github.com/Khan/perseus/pull/804) [`34f7696b`](https://github.com/Khan/perseus/commit/34f7696b537d28c4b2054a3995f567a9a6834f73) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Allows a manually set direction to be used for label image, if and only if there's space

-   [#848](https://github.com/Khan/perseus/pull/848) [`8857950b`](https://github.com/Khan/perseus/commit/8857950bdeeb6e13bc3766b1c6545289b21cbe2a) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Add analytics for label image

*   [#804](https://github.com/Khan/perseus/pull/804) [`ded7af48`](https://github.com/Khan/perseus/commit/ded7af488d57e6309f7244ca4b897ac680754d74) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Update dot styling in label image widget

-   [#804](https://github.com/Khan/perseus/pull/804) [`1906ec5a`](https://github.com/Khan/perseus/commit/1906ec5afb7fd7332a6cabc6afc79ee1f779f8ec) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Match marker color after checking answers

*   [#851](https://github.com/Khan/perseus/pull/851) [`5e4c21bd`](https://github.com/Khan/perseus/commit/5e4c21bda5717fb793386a810be3144d7b9a9011) Thanks [@nedredmond](https://github.com/nedredmond)! - Fix label image answer pill padding when correct answer registered

-   [#804](https://github.com/Khan/perseus/pull/804) [`30ce593a`](https://github.com/Khan/perseus/commit/30ce593a2f1d552338ce0818cf754c13c22af281) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Reduce motion on dot animation when option is enabled

-   Updated dependencies [[`6c323dc3`](https://github.com/Khan/perseus/commit/6c323dc37e7cc972fe5a1ab7cbf90a23bf4dd3a0), [`2c295e2c`](https://github.com/Khan/perseus/commit/2c295e2c26ff2bf15e1e8e82bcc34e04e4b9bab0), [`1f4e17ba`](https://github.com/Khan/perseus/commit/1f4e17ba77e1491523813655af18a70285a25989), [`8857950b`](https://github.com/Khan/perseus/commit/8857950bdeeb6e13bc3766b1c6545289b21cbe2a)]:
    -   @khanacademy/math-input@16.1.2
    -   @khanacademy/perseus-core@1.4.1
    -   @khanacademy/kas@0.3.7
    -   @khanacademy/kmath@0.1.8
    -   @khanacademy/perseus-linter@0.3.10
    -   @khanacademy/pure-markdown@0.2.13
    -   @khanacademy/simple-markdown@0.11.2

## 17.0.0

### Major Changes

-   [#852](https://github.com/Khan/perseus/pull/852) [`204788f8`](https://github.com/Khan/perseus/commit/204788f8f583bda5ff94d74fd70ec542fedd3d6e) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove ItemRenderer again

*   [#838](https://github.com/Khan/perseus/pull/838) [`233fc9fc`](https://github.com/Khan/perseus/commit/233fc9fcd4c65d2ff0c8f1ebd1cb1b17b76cbe0c) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove TexButtons and update ExpressionEditor

### Patch Changes

-   [#854](https://github.com/Khan/perseus/pull/854) [`2e2f2cc1`](https://github.com/Khan/perseus/commit/2e2f2cc1afe99613eb688ab1e4e1fccad0c8df57) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused CSS images for next/prev steps

-   Updated dependencies [[`41d3cd93`](https://github.com/Khan/perseus/commit/41d3cd93f78d4649c8a57b6fa4964c0c9f2c45b0), [`27f691aa`](https://github.com/Khan/perseus/commit/27f691aa11f061b54db487b5b35222431776260f), [`3803452b`](https://github.com/Khan/perseus/commit/3803452b0593649faf4043bf6e1d7681a14078e4), [`ef32b88f`](https://github.com/Khan/perseus/commit/ef32b88f5027154784fb496506d7c96ee3765eac), [`820febc5`](https://github.com/Khan/perseus/commit/820febc5814a5a10d7c1743be8aa9d220f2d9bd8), [`67a09051`](https://github.com/Khan/perseus/commit/67a09051c61df98b697349ad75760193e4228bfe)]:
    -   @khanacademy/math-input@16.1.1

## 16.0.0

### Major Changes

-   [#847](https://github.com/Khan/perseus/pull/847) [`45350a24`](https://github.com/Khan/perseus/commit/45350a2458cd3f816bc87af40997e426feb4b13b) Thanks [@handeyeco](https://github.com/handeyeco)! - Add back ItemRenderer temporarily

## 15.0.0

### Major Changes

-   [#833](https://github.com/Khan/perseus/pull/833) [`3cf5ac4c`](https://github.com/Khan/perseus/commit/3cf5ac4c3f9d51dbcddc6f75bfbf0f8778b20f78) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove export of ItemRenderer

### Minor Changes

-   [#794](https://github.com/Khan/perseus/pull/794) [`a91c84fe`](https://github.com/Khan/perseus/commit/a91c84fe53827ff4333220777a9918882b7fe9f0) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removing the useV2Keypad apiOption as the V1 keypad is no longer in use.

### Patch Changes

-   [#839](https://github.com/Khan/perseus/pull/839) [`3e176246`](https://github.com/Khan/perseus/commit/3e176246025ba237682569481dd9960f7a0dabf4) Thanks [@nedredmond](https://github.com/nedredmond)! - Wrap string in internationalization function

*   [#814](https://github.com/Khan/perseus/pull/814) [`105d2060`](https://github.com/Khan/perseus/commit/105d20603d935d35cff237b17f0bfb57ca751e4c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor build change to how we provide Typescript type definitions (should be no change to build output).

*   Updated dependencies [[`a91c84fe`](https://github.com/Khan/perseus/commit/a91c84fe53827ff4333220777a9918882b7fe9f0), [`105d2060`](https://github.com/Khan/perseus/commit/105d20603d935d35cff237b17f0bfb57ca751e4c)]:
    -   @khanacademy/math-input@16.1.0
    -   @khanacademy/perseus-core@1.4.0
    -   @khanacademy/kas@0.3.6
    -   @khanacademy/kmath@0.1.7
    -   @khanacademy/perseus-linter@0.3.9
    -   @khanacademy/pure-markdown@0.2.12
    -   @khanacademy/simple-markdown@0.11.1

## 14.0.0

### Major Changes

-   [#825](https://github.com/Khan/perseus/pull/825) [`7cb40e4c`](https://github.com/Khan/perseus/commit/7cb40e4c919be50e5ced41e4937178bbf849ec74) Thanks [@benchristel](https://github.com/benchristel)! - We've removed the deprecated `useV2Keypad` prop from the MobileKeypad component.

    The V2 keypad is now the default, and the old keypad has been removed.

    Additionally, the mobile keypad no longer accepts the `keypadActive` or
    `setKeypadActive` props. It now gets those values itself from the `KeypadContext`.

### Minor Changes

-   [#816](https://github.com/Khan/perseus/pull/816) [`cdcd162e`](https://github.com/Khan/perseus/commit/cdcd162ea0902d3ff1d77b1b66ad15f2d55a86cd) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Wrap all SvgImage instances in AssetContext (ensures that host applications can correctly wait for all images to load in a renderer before proceeding).

*   [#788](https://github.com/Khan/perseus/pull/788) [`8f1f0208`](https://github.com/Khan/perseus/commit/8f1f0208fcc08e137053bfd05d330b6f8bf3522d) Thanks [@jeanettehead](https://github.com/jeanettehead)! - create randomized storybook stories for some widgets

### Patch Changes

-   Updated dependencies [[`7cb40e4c`](https://github.com/Khan/perseus/commit/7cb40e4c919be50e5ced41e4937178bbf849ec74)]:
    -   @khanacademy/math-input@16.0.0

## 13.2.0

### Minor Changes

-   [#797](https://github.com/Khan/perseus/pull/797) [`021f9462`](https://github.com/Khan/perseus/commit/021f946255f423de8df13f6872b0664f79408484) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Change the rational color in radio widget

*   [#811](https://github.com/Khan/perseus/pull/811) [`bca527ab`](https://github.com/Khan/perseus/commit/bca527abc4d8b29942efec12509f9cf8be401e75) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Bump all Wonder Blocks dependencies to latest

### Patch Changes

-   [#808](https://github.com/Khan/perseus/pull/808) [`8358da80`](https://github.com/Khan/perseus/commit/8358da8010dcb8976d8cfb542afa7e303ce4971a) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removing unnecessary conflicting CSS for #problemarea.

*   [#813](https://github.com/Khan/perseus/pull/813) [`691d29b4`](https://github.com/Khan/perseus/commit/691d29b4224a523a3dd8d53a7aab28c80118e7ac) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Removing unused CSS from #problemarea.

-   [#812](https://github.com/Khan/perseus/pull/812) [`6d31e044`](https://github.com/Khan/perseus/commit/6d31e044d6f5b304e63602795e9bbd7ba443dac5) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix 'focus' parameter on Renderer's setInputValue function to be optional.

-   Updated dependencies [[`57e0e18b`](https://github.com/Khan/perseus/commit/57e0e18bd3729cde2e35cfa4ec40b67a5700049c), [`57e0e18b`](https://github.com/Khan/perseus/commit/57e0e18bd3729cde2e35cfa4ec40b67a5700049c), [`bca527ab`](https://github.com/Khan/perseus/commit/bca527abc4d8b29942efec12509f9cf8be401e75)]:
    -   @khanacademy/simple-markdown@0.11.0
    -   @khanacademy/math-input@15.1.0
    -   @khanacademy/pure-markdown@0.2.11

## 13.1.0

### Minor Changes

-   [#795](https://github.com/Khan/perseus/pull/795) [`2adb82b2`](https://github.com/Khan/perseus/commit/2adb82b22ac17a31aef403b7562191cac06cc13b) Thanks [@ioanacrant](https://github.com/ioanacrant)! - Add "do not track" query parameter to vimeo links in the video widget to ensure tracking/analytics cookies don't get set.

### Patch Changes

-   Updated dependencies [[`1d58b887`](https://github.com/Khan/perseus/commit/1d58b887179b129b5027e20484fde5169170f052)]:
    -   @khanacademy/math-input@15.0.1

## 13.0.0

### Major Changes

-   [#786](https://github.com/Khan/perseus/pull/786) [`af4ebf37`](https://github.com/Khan/perseus/commit/af4ebf37dfed15ffd93a8cf2a20d0be464120dd7) Thanks [@handeyeco](https://github.com/handeyeco)! - Added a new required dep in Perseus and MathInput (required by WB)

### Minor Changes

-   [#670](https://github.com/Khan/perseus/pull/670) [`88616529`](https://github.com/Khan/perseus/commit/88616529c70f6c03529c26c2a4f04e5bb9f92b38) Thanks [@handeyeco](https://github.com/handeyeco)! - Update types for Plotter widget

*   [#796](https://github.com/Khan/perseus/pull/796) [`c26fbdde`](https://github.com/Khan/perseus/commit/c26fbdde0d0bce0e7e88046eaddf88307f722eb9) Thanks [@nedredmond](https://github.com/nedredmond)! - Add option to show key on periodic table

### Patch Changes

-   [#799](https://github.com/Khan/perseus/pull/799) [`847b0568`](https://github.com/Khan/perseus/commit/847b0568bd5bb23ef08ddd8cbbe24f7158eeaaca) Thanks [@nedredmond](https://github.com/nedredmond)! - Add string for translation for label image changes

-   Updated dependencies [[`3eb0e158`](https://github.com/Khan/perseus/commit/3eb0e15860224cc595d5b7e78d2a5d60e808561c), [`af4ebf37`](https://github.com/Khan/perseus/commit/af4ebf37dfed15ffd93a8cf2a20d0be464120dd7)]:
    -   @khanacademy/math-input@15.0.0

## 12.4.0

### Minor Changes

-   [#784](https://github.com/Khan/perseus/pull/784) [`cfff6ad1`](https://github.com/Khan/perseus/commit/cfff6ad16a3923418a3c75816af7c99689b94da4) Thanks [@nedredmond](https://github.com/nedredmond)! - Graded Group Set indicator dots now have a 24x24 clickable area as well as hover/focus states. Stretching issue on mobile resolved as well.

*   [#783](https://github.com/Khan/perseus/pull/783) [`79403e06`](https://github.com/Khan/perseus/commit/79403e06eedb597d7818d6c858bbba6f51ff3fe1) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Adds 'widgetId' to the 'perseus:widget-rendering-error' analytics event.

### Patch Changes

-   Updated dependencies [[`79403e06`](https://github.com/Khan/perseus/commit/79403e06eedb597d7818d6c858bbba6f51ff3fe1), [`ed00ee59`](https://github.com/Khan/perseus/commit/ed00ee59dcdeb20a66709c6b7d3474da55d58e4d)]:
    -   @khanacademy/perseus-core@1.3.0
    -   @khanacademy/math-input@14.2.2
    -   @khanacademy/kas@0.3.5
    -   @khanacademy/kmath@0.1.6
    -   @khanacademy/perseus-linter@0.3.8
    -   @khanacademy/pure-markdown@0.2.10
    -   @khanacademy/simple-markdown@0.10.4

## 12.3.0

### Minor Changes

-   [#780](https://github.com/Khan/perseus/pull/780) [`376eb0e4`](https://github.com/Khan/perseus/commit/376eb0e4aaaa4c7a90fd6107a84bb74d382b077c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Adds an `onError` callback prop to the ErrorBoundary component. Uses this new callback in the WidgetContainer component to report all widget rendering failures through the analytics API.

### Patch Changes

-   [#759](https://github.com/Khan/perseus/pull/759) [`c431c4b8`](https://github.com/Khan/perseus/commit/c431c4b8147ae0630df2d2b19b0f5a5b5f04d4bf) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove references to unused font families

*   [#775](https://github.com/Khan/perseus/pull/775) [`cb529549`](https://github.com/Khan/perseus/commit/cb5295497fe74e3f4cc00eef0f99da9f83f58e4d) Thanks [@nedredmond](https://github.com/nedredmond)! - Added flag to `simpleValidate` call from Renderer to ensure we call analytics on MathInputEvaluated only when the answer is submitted

-   [#781](https://github.com/Khan/perseus/pull/781) [`9b9dfd4f`](https://github.com/Khan/perseus/commit/9b9dfd4f6779d129040d9afcf3205f1863a64c25) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Fix for broken dilation tool in the Transformer Widget

-   Updated dependencies [[`c431c4b8`](https://github.com/Khan/perseus/commit/c431c4b8147ae0630df2d2b19b0f5a5b5f04d4bf), [`fb84640d`](https://github.com/Khan/perseus/commit/fb84640de911a8e8817829985fe9956e83a7f7d1), [`376eb0e4`](https://github.com/Khan/perseus/commit/376eb0e4aaaa4c7a90fd6107a84bb74d382b077c), [`33cc24c3`](https://github.com/Khan/perseus/commit/33cc24c33f62cd87de7594ba575d311fd465e2e0)]:
    -   @khanacademy/math-input@14.2.1
    -   @khanacademy/perseus-core@1.2.0
    -   @khanacademy/kas@0.3.4
    -   @khanacademy/kmath@0.1.5
    -   @khanacademy/perseus-linter@0.3.7
    -   @khanacademy/pure-markdown@0.2.9
    -   @khanacademy/simple-markdown@0.10.3

## 12.2.0

### Minor Changes

-   [#773](https://github.com/Khan/perseus/pull/773) [`809823e4`](https://github.com/Khan/perseus/commit/809823e490f65cbcbaa05b548de985035810ba8d) Thanks [@nixterrimus](https://github.com/nixterrimus)! - Fix text overlap in interactive graph widget

*   [#755](https://github.com/Khan/perseus/pull/755) [`6d9e31a4`](https://github.com/Khan/perseus/commit/6d9e31a4ea4a1ed29bef2d9812d21e5b2fd41af6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Adding logic to ArticleRenderer so that it can return our currently focused element.

## 12.1.0

### Minor Changes

-   6dbc58c6: Fix image centering for widget

### Patch Changes

-   c4ae088f: Upgrades MathQuill to fix Android keyboard error
-   Updated dependencies [c4ae088f]
-   Updated dependencies [aea0387f]
    -   @khanacademy/math-input@14.2.0

## 12.0.1

### Patch Changes

-   Updated dependencies [22a9c408]
    -   @khanacademy/perseus-core@1.1.2
    -   @khanacademy/kas@0.3.3
    -   @khanacademy/kmath@0.1.4
    -   @khanacademy/math-input@14.1.1
    -   @khanacademy/perseus-linter@0.3.6
    -   @khanacademy/pure-markdown@0.2.8
    -   @khanacademy/simple-markdown@0.10.2

## 12.0.0

### Major Changes

-   5bcf118c: # Update MathInput

    -   `buttonSets` is now deprecated in favor of `keypadButtonSets`, but currently maps to the new prop for backwards compatability.
    -   `buttonsVisible` is now a bit misleading: "focused" is the default state with a toggle-able keypad and "always" shows the keypad by default.

### Minor Changes

-   5bcf118c: Desktop Expression Widget now uses v2 keypad

### Patch Changes

-   Updated dependencies [5bcf118c]
    -   @khanacademy/math-input@14.1.0

## 11.6.1

### Patch Changes

-   1721c05c: Fix broken Expression Mobile test
-   55d4cd00: Print package name and version when loaded in the page
-   Updated dependencies [4f8afadd]
-   Updated dependencies [7d8905b6]
-   Updated dependencies [55d4cd00]
    -   @khanacademy/math-input@14.0.1
    -   @khanacademy/kas@0.3.2
    -   @khanacademy/kmath@0.1.3
    -   @khanacademy/perseus-core@1.1.1
    -   @khanacademy/perseus-linter@0.3.5
    -   @khanacademy/pure-markdown@0.2.7
    -   @khanacademy/simple-markdown@0.10.1

## 11.6.0

### Minor Changes

-   0761377a: Ensured we're still validating against pi when strict is set to false and pi is in the answerforms.

### Patch Changes

-   14138bb0: Move StatefulKeypadContextProvider into math-input
-   14138bb0: Hoist keypad active state into keypad context
-   332d5d6d: Fix list item rendering in exercises and HintRenderer (LC-1022 & LC-1225)
-   Updated dependencies [14138bb0]
-   Updated dependencies [14138bb0]
    -   @khanacademy/math-input@14.0.0

## 11.5.1

### Patch Changes

-   7e2ae0ef: Bugfix for fraction button in v2 fraction keypad
-   1dc460c7: Add tests for mobile MathInput
-   Updated dependencies [7e2ae0ef]
-   Updated dependencies [1dc460c7]
-   Updated dependencies [3b19a1bf]
    -   @khanacademy/math-input@13.1.0

## 11.5.0

### Minor Changes

-   609aeb0a: Ensured that the multiplication symbol in our keypad matches the selected symbol from content.

### Patch Changes

-   Updated dependencies [91f88d0b]
-   Updated dependencies [609aeb0a]
-   Updated dependencies [4aac71b3]
    -   @khanacademy/math-input@13.0.0

## 11.4.0

### Minor Changes

-   6751a680: Make article image widget behave more like other image widgets

### Patch Changes

-   Updated dependencies [388b6506]
-   Updated dependencies [4f4fe4f9]
-   Updated dependencies [388b6506]
    -   @khanacademy/perseus-linter@0.3.4
    -   @khanacademy/perseus-core@1.1.0
    -   @khanacademy/pure-markdown@0.2.6
    -   @khanacademy/math-input@12.1.1

## 11.3.0

### Minor Changes

-   26fc0b41: Updated ErrorBoundary logging to include the componentStack as well as the widget type as metadata.

### Patch Changes

-   Updated dependencies [a5a60852]
    -   @khanacademy/math-input@12.1.0

## 11.2.1

### Patch Changes

-   a383823d: Bump @khanacademy/wonder-stuff-core to v1.5.1 (which adds needed support for `isTruthy` helper function)
-   Updated dependencies [a383823d]
    -   @khanacademy/math-input@12.0.1
    -   @khanacademy/perseus-linter@0.3.3
    -   @khanacademy/pure-markdown@0.2.5

## 11.2.0

### Minor Changes

-   9ff8a575: Fix image widget caption styling
-   1b618343: Add new Perseus analytics event: 'perseus:expression-focused'. This event is fired any time the expression widget input box receives focus.

### Patch Changes

-   Updated dependencies [fa5f463b]
-   Updated dependencies [fa1bb6b4]
-   Updated dependencies [6d8ede65]
-   Updated dependencies [3afc0da2]
    -   @khanacademy/math-input@12.0.0

## 11.1.0

### Minor Changes

-   8dc86906: Ensure that radio widget choices can scroll horizontally, but not vertically.
    Previously, unnecessary vertical scrollbars appeared on some choices containing
    MathJax elements.

## 11.0.0

### Major Changes

-   2af4f9fa: Switch from using ProvideKeypad in ArticleRenderer to passing the keypad element down instead

### Patch Changes

-   Updated dependencies [2af4f9fa]
    -   @khanacademy/math-input@11.0.0
    -   @khanacademy/perseus-core@1.0.0

## 10.1.0

### Minor Changes

-   3078825a: Remove animation when math is first drawn on a page
-   100fb7e5: Update design of image widget's caption

### Patch Changes

-   Updated dependencies [3f7be05a]
-   Updated dependencies [810c7bd9]
-   Updated dependencies [b161d004]
-   Updated dependencies [a99a9ca4]
    -   @khanacademy/math-input@10.1.1

## 10.0.1

### Patch Changes

-   5f33560b: Revert type changes made in #694
-   0f95281c: Restore static methods on `Expression` widget component
-   Updated dependencies [781551f9]
    -   @khanacademy/math-input@10.1.0

## 10.0.0

### Major Changes

-   9eb50ae1: Removed `LinterContextProps` type. Moved to `@khanacademy/perseus-linter` in a previous release, but wasn't deleted from this package.

### Patch Changes

-   aea86eec: Convert all usages of JSX.LibraryManagedAttributes to WB Core's PropsFor type
-   Updated dependencies [7b11736e]
    -   @khanacademy/math-input@10.0.1

## 9.0.0

### Major Changes

-   dd800c22: Rename analytics prop from onEvent to onAnalyticsEvent
-   2b99fbda: Remove 'analytics' key from PerseusDependencies

### Minor Changes

-   ec50a510: Switch `virtualKeypadVersion` on `perseus:expression-evaluated` event to be non-optional
-   673f61b3: Introduce `dependencies` on ArticleRenderer, ItemRenderer, MultiRenderer, and ServerItemRenderer.

### Patch Changes

-   2c69b0dc: Fix APIOptions `trackInteraction` type for better Flow type generation
-   Updated dependencies [dd800c22]
-   Updated dependencies [5352d512]
-   Updated dependencies [673f61b3]
    -   @khanacademy/math-input@10.0.0
    -   @khanacademy/perseus-core@0.2.0

## 8.0.0

### Major Changes

-   0993a46b: Don't generate Flow types

### Patch Changes

-   afb14cff: Add eslint rule to make type imports consistent
-   ce5e6297: Upgrade wonder-blocks deps to package versions without Flow types
-   410d490d: Improve Typescript types for the ArticleRenderer and ProvideKeypad mixin
-   Updated dependencies [302ca7f7]
-   Updated dependencies [0993a46b]
-   Updated dependencies [87aadc43]
-   Updated dependencies [afb14cff]
-   Updated dependencies [19054322]
-   Updated dependencies [ce5e6297]
-   Updated dependencies [0993a46b]
-   Updated dependencies [196d2a39]
-   Updated dependencies [b93f9f74]
    -   @khanacademy/math-input@9.0.0
    -   @khanacademy/simple-markdown@0.10.0
    -   @khanacademy/kmath@0.1.2
    -   @khanacademy/perseus-linter@0.3.2
    -   @khanacademy/pure-markdown@0.2.4

## 7.2.1

### Patch Changes

-   89f54569: Types and tests for Plotter and Plotter-Editor
-   ea9dac75: Bugfix: allow legacy keypad to be positioned absolutely in column
-   89f54569: Bugfix to hide drag instructions in static plotter
-   Updated dependencies [ea9dac75]
-   Updated dependencies [30a99b82]
-   Updated dependencies [3fa556a3]
    -   @khanacademy/math-input@8.1.2

## 7.2.0

### Minor Changes

-   e08f85ee: Add testing and improve error logging in the image editor

## 7.1.1

### Patch Changes

-   fc70e558: Fix the font size of inline MathJax 3 math in paragraphs, making it the same as KaTeX math.

## 7.1.0

### Minor Changes

-   2fb66a97: Remove functionality of `useNewStyles` prop on `ArticleRenderer`

## 7.0.2

### Patch Changes

-   Updated dependencies [57f75510]
    -   @khanacademy/perseus-core@0.1.1
    -   @khanacademy/math-input@8.1.1

## 7.0.1

### Patch Changes

-   5611204a: Adds back the export of the unwrapped keypad for Khanmigo
-   Updated dependencies [b4c06409]
-   Updated dependencies [5611204a]
-   Updated dependencies [b4430dce]
    -   @khanacademy/perseus-core@0.1.0
    -   @khanacademy/math-input@8.1.0

## 7.0.0

### Major Changes

-   f9ee9d24: Move KeypadContext from Perseus to MathInput

### Minor Changes

-   b18986d3: Adds useV2Keypad API option for switching between new and legacy keypads

### Patch Changes

-   b18986d3: Replace Legacy/Mobile keypads with a component that switches between them
-   Updated dependencies [f9ee9d24]
-   Updated dependencies [b18986d3]
    -   @khanacademy/math-input@8.0.0

## 6.7.0

### Minor Changes

-   a0c71567: Make KaTeX CSS styles also apply to MathJax 3

## 6.6.0

### Minor Changes

-   d0f28dbd: Add story for ExpressionEditor
-   077b125e: Extend argument object type for APIOptions.trackInteraction callback to support the arbitrary data each widget may add

### Patch Changes

-   Updated dependencies [04e68d1c]
-   Updated dependencies [d0f28dbd]
-   Updated dependencies [acafa72d]
-   Updated dependencies [54590cc7]
    -   @khanacademy/math-input@7.0.0

## 6.5.1

### Patch Changes

-   6ec8d96e: Clarify parameter type for APIOptions.trackInteraction
-   a022ff6c: Switch from `classname` to `id` for passage wrappers.

## 6.5.0

### Minor Changes

-   cc4bfe06: Switches out wrapped code blocks for horizontally-scrolling code blocks to account for python indentation syntax.
-   9916bce4: Changed radio widget instruction font.

### Patch Changes

-   Updated dependencies [037a2db6]
    -   @khanacademy/math-input@6.0.3

## 6.4.4

### Patch Changes

-   Updated dependencies [71c631ea]
    -   @khanacademy/math-input@6.0.2
    -   @khanacademy/perseus-core@0.0.2

## 6.4.3

### Patch Changes

-   12b65f5e: Fix an issue where Graphie labels were sometimes incorrectly positioned when
    MathJax 3 was injected as the TeX renderer.
-   Updated dependencies [8d1745c1]
    -   @khanacademy/math-input@6.0.1

## 6.4.2

### Patch Changes

-   Updated dependencies [36e3a212]
-   Updated dependencies [fa735526]
    -   @khanacademy/math-input@6.0.0

## 6.4.1

### Patch Changes

-   Updated dependencies [0cd9f3c4]
    -   @khanacademy/math-input@5.0.1

## 6.4.0

### Minor Changes

-   1f3fdc6c: Introduce analytics API

### Patch Changes

-   Updated dependencies [1f3fdc6c]
-   Updated dependencies [d609230e]
-   Updated dependencies [0b37940d]
-   Updated dependencies [bfe68075]
-   Updated dependencies [1bad1cbe]
-   Updated dependencies [1f3fdc6c]
-   Updated dependencies [5f71cd01]
    -   @khanacademy/perseus-core@0.0.1
    -   @khanacademy/math-input@5.0.0

## 6.3.2

### Patch Changes

-   Updated dependencies [bec7c91c]
    -   @khanacademy/math-input@4.3.1

## 6.3.1

### Patch Changes

-   Updated dependencies [cf29ed88]
    -   @khanacademy/math-input@4.3.0

## 6.3.0

### Minor Changes

-   d497118e: MathInput exports tools for generating MathFields, replacing the need for direct MathQuill access

### Patch Changes

-   Updated dependencies [e7d21b67]
-   Updated dependencies [d497118e]
-   Updated dependencies [eceb4510]
    -   @khanacademy/math-input@4.2.0

## 6.2.2

### Patch Changes

-   5fba7c60: Remove pi as a default answerForm for numeric-input
-   Updated dependencies [31ed8380]
-   Updated dependencies [937d2308]
    -   @khanacademy/math-input@4.1.1

## 6.2.1

### Patch Changes

-   Updated dependencies [a7f56710]
-   Updated dependencies [a7f56710]
    -   @khanacademy/math-input@4.1.0

## 6.2.0

### Minor Changes

-   e900688e: Centralize Key2MathQuill translator. TeXButtons send keypresses, not strings/functions anymore.

### Patch Changes

-   83d93e8f: Remove the use of Record<string, never> which is unsafe
-   3a3c317d: Refactor MathWrapper to use shared key2MathQuill translator
-   Updated dependencies [0d352105]
-   Updated dependencies [c4b8d862]
-   Updated dependencies [47055ffc]
-   Updated dependencies [e900688e]
-   Updated dependencies [3a3c317d]
    -   @khanacademy/math-input@4.0.0

## 6.1.0

### Minor Changes

-   e86cc72f: Keypad API: Button sets on keypad switched to optional booleans. Added all designed button sets as props, but not all are yet implemented.

### Patch Changes

-   ec37eb3d: Export v2 keypad, rename v1 keypad to ProvidedKeypad
-   Updated dependencies [46417c53]
-   Updated dependencies [97438065]
-   Updated dependencies [85d9132a]
-   Updated dependencies [42297993]
-   Updated dependencies [1ffbe3ef]
-   Updated dependencies [e86cc72f]
-   Updated dependencies [ec37eb3d]
-   Updated dependencies [c0a15907]
-   Updated dependencies [d9759ea6]
    -   @khanacademy/math-input@3.0.0

## 6.0.0

### Major Changes

-   4a368030: Remove getKaTeX from the PerseusDependencies type

    perseus-editor now detects KaTeX rendering errors by calling KaTeX directly,
    rather than using getKaTeX from PerseusDependencies.

    The logKaTeXError method, which was unused by Perseus, has been removed from
    the PerseusDependencies type as well.

    Clients should update their code by removing the getKaTeX and logKaTeXError
    properties from their PerseusDependencies object. If they want to log an error
    when TeX fails to render, they should do so in their TeX component.

-   9c4a6c96: Remove obsolete properties from the PerseusDependencies type

    We are in the process of migrating the webapp and mobile repos to use
    MathJax 3 as their math renderer instead of KaTeX. This change removes some of
    Perseus's dependencies on KaTeX.

    Clients should update their code by removing the `getRenderA11yString`,
    `loadMathjax`, `KatexProvider`, and `shouldUseFutureKaTeX` properties from
    their PerseusDependencies object.

### Patch Changes

-   5cc23179: Upgraded <Lint> component to use TypeScript types for props
-   e0a087d0: Upgraded <InlineIcon> component to use TypeScript types for props
-   b062ad47: Upgraded <MathOutput> component to use TypeScript types for props
-   8a47076d: Upgraded <Tooltip> component to use TypeScript types for props
-   09ab3260: Upgraded HUD component to use TypeScript types for props
-   5432857d: Upgraded <Sortable> component (not widget) to use TypeScript types for props
-   40c2736d: Upgraded Graphie component to use TypeScript types for props
-   b585fe29: Switch most @khanacademy/math-input psuedo-enums to enums
-   91617cfa: Upgraded FixedToResponsive component to use TypeScript types for props
-   e284e7c1: Upgraded Graph component to use TypeScript types for props
-   Updated dependencies [b585fe29]
-   Updated dependencies [0c1cf562]
    -   @khanacademy/math-input@2.0.0

## 5.0.0

### Major Changes

-   472e20e1: Remove all references to multipleNumberInput (ie. Ask for (one|all) correct solution)

### Patch Changes

-   22c5d564: Remove the use of React.FC<> and use types named Props/State in more components
-   Updated dependencies [4c03a43d]
-   Updated dependencies [22c5d564]
    -   @khanacademy/math-input@1.0.0
    -   @khanacademy/simple-markdown@0.9.3
    -   @khanacademy/pure-markdown@0.2.3

## 4.0.2

### Patch Changes

-   90c1833e: Fix lint
-   Updated dependencies [8e8d85cd]
-   Updated dependencies [77391aa8]
    -   @khanacademy/math-input@0.7.2
    -   @khanacademy/simple-markdown@0.9.2
    -   @khanacademy/pure-markdown@0.2.2

## 4.0.1

### Patch Changes

-   1f062e98: Bump all package versions since the build settings have been updated
-   df820619: Update TS to 5.0 and @babel/preset-env settings to match other repos
-   406edf6b: Extract strings to dist/string.js instead of dist/strings.
-   Updated dependencies [1f062e98]
-   Updated dependencies [406edf6b]
    -   @khanacademy/kas@0.3.1
    -   @khanacademy/kmath@0.1.1
    -   @khanacademy/math-input@0.7.1
    -   @khanacademy/perseus-linter@0.3.1
    -   @khanacademy/pure-markdown@0.2.1
    -   @khanacademy/simple-markdown@0.9.1

## 4.0.0

### Major Changes

-   53fd3768: Migrate source code to TypeScript

### Patch Changes

-   Updated dependencies [53fd3768]
    -   @khanacademy/kas@0.3.0
    -   @khanacademy/kmath@0.1.0
    -   @khanacademy/math-input@0.7.0
    -   @khanacademy/perseus-linter@0.3.0
    -   @khanacademy/pure-markdown@0.2.0
    -   @khanacademy/simple-markdown@0.9.0

## 3.0.0

### Major Changes

-   8ca2a1a6: API change: remove staticRender from ApiOptions

## 2.1.0

### Minor Changes

-   2c843b38: Update to use wonder-blocks deps after migrating wonder-blocks to TS

### Patch Changes

-   Updated dependencies [2c843b38]
    -   @khanacademy/math-input@0.6.8

## 2.0.1

### Patch Changes

-   6272dfbe: Bugfix for definition prompt size in articles

## 2.0.0

### Major Changes

-   b850ebee: Remove `satStyling` from `APIOptions`
-   b850ebee: Remove `styling` from `APIOptions`

### Patch Changes

-   55841525: Fix graphie font-size to a specific size
-   a325f740: Switch Definition's prompt from Button to Clickable to resolve text not matching

## 1.4.1

### Patch Changes

-   a1b4ab3c: Update wonder-blocks and wonder-stuff deps to fix an issue with wonder-stuff's generated flow types
-   Updated dependencies [a1b4ab3c]
    -   @khanacademy/math-input@0.6.7
    -   @khanacademy/perseus-linter@0.2.5
    -   @khanacademy/pure-markdown@0.1.5

## 1.4.0

### Minor Changes

-   324a197c: Quick font fixup
-   f5693311: Indicators on exercises are now accessible via the keyboard! Additionally, they use explicit list markup! 🟢⚪⚪

### Patch Changes

-   6a7f36be: Update wonder-stuff and wonder-blocks dependencies
-   7b94ca05: Update categorizer to have no empty "th" cells per a11y audit
-   Updated dependencies [6a7f36be]
    -   @khanacademy/math-input@0.6.6
    -   @khanacademy/perseus-linter@0.2.4
    -   @khanacademy/pure-markdown@0.1.4

## 1.3.7

### Patch Changes

-   c238d540: Wrap all ReactDOM.render() calls in `<RenderStateRoot>` to ensure it propagates properly
-   Updated dependencies [c238d540]
    -   @khanacademy/math-input@0.6.5

## 1.3.6

### Patch Changes

-   859d3c28: Fixes styling of input-number when answer is incorrect in review mode

## 1.3.5

### Patch Changes

-   c4feda94: allow users to select text in radio choice
-   6f79dc58: Fix regression in input-number widget to respect `size` and `rightAlign` options again.

## 1.3.4

### Patch Changes

-   5a565227: bugfix for Radio editor selection and deletion

## 1.3.3

### Patch Changes

-   47d2afc0: Force radio text to be dark for contrast

## 1.3.2

### Patch Changes

-   1454c80a: Change to shape/space Radio Choice's "cross out" button

## 1.3.1

### Patch Changes

-   9b3bf30f: CSS bug fixes for SAT Radio widget
-   Updated dependencies [113953e8]
    -   @khanacademy/math-input@0.6.4

## 1.3.0

### Minor Changes

-   e783be76: Fix passage fonts because content depends on it being an exact size

### Patch Changes

-   ec92d308: Fix bug with Passage where line numbers stopped abruptly
-   dd55b5e4: Update gutter line numbers in passage

## 1.2.0

### Minor Changes

-   cede09bd: Fix passage widget bug bug where highlight is immediately lost when tooltip appears

### Patch Changes

-   5ba90816: CSS fix to remove gradient background on math
-   96ddd9b7: Update package.json with yarn start command
-   a90a52c6: Update body fonts

## 1.1.2

### Patch Changes

-   b8b0ff7e: Update graded-group widget title to use a darker gray to meet a11y requirements
-   1dad999d: bugfix: add indention back to Passage widget
-   cc5103be: Small fix to communicate the "current" state of graded-group-sets to screen readers.

## 1.1.1

### Patch Changes

-   5b86aba4: bugfix: add size and rightAlign back to numeric-input widget
-   5b86aba4: bugfix for Matrix styles not getting passed through
-   6b48ca35: A tiny change that adds some aria labels to our message container so that the content will be read to screen readers upon update.

## 1.1.0

### Minor Changes

-   178987d6: Creates a native accessibility experience for Radio widget

### Patch Changes

-   f046585a: add shared PerseusNumericInputAnswerForm and MathFormat types to perseus-types
-   e342e6b2: Update CSS to match wonderblocks, round I

## 1.0.0

### Major Changes

-   f9e0cda6: Change API shape: remove radioStyleVersion, add primaryProductColor to styling

### Minor Changes

-   61a7084e: make multi-select options look more like checkboxes

### Patch Changes

-   2a3ac714: adds better flow coverage to base-radio.jsx
-   28170809: refactors base-radio to be a functional component
-   ea104d1c: Delete original choice icon now that it's been refactored and moved
-   8c6c60f5: Converts OptionStatus component to a functional component
-   80e2cafc: refactor focus-ring to functional component
-   f567f660: Update the eslint config to look at both the package.json for the package and the one from the root
-   e8a60745: increase story/test coverage of base-radio
-   61a7084e: code cleanup for the choice-icon radio sub-component
-   16eccaea: convert Radio's Choice component into a functional component
-   eeaa9010: Add more Flow typing to passage and passage-markdown widgets
-   d4d2b3a6: removes unused crossOutButton component
-   46859806: Increases flow coverage for Radio's Widget component to 100%
-   f5682ad6: fixes a bug in the multiselect radio widget to allow selected choices to be unselected
-   Updated dependencies [f567f660]
-   Updated dependencies [eeaa9010]
    -   @khanacademy/kas@0.2.7
    -   @khanacademy/kmath@0.0.8
    -   @khanacademy/math-input@0.6.3
    -   @khanacademy/perseus-linter@0.2.3
    -   @khanacademy/pure-markdown@0.1.3
    -   @khanacademy/simple-markdown@0.8.6

## 0.4.3

### Patch Changes

-   bf180fe1: Fix our use of import/no-extraneous-dependencies
-   Updated dependencies [bf180fe1]
    -   @khanacademy/kas@0.2.6
    -   @khanacademy/kmath@0.0.7
    -   @khanacademy/math-input@0.6.2
    -   @khanacademy/perseus-linter@0.2.2
    -   @khanacademy/pure-markdown@0.1.2
    -   @khanacademy/simple-markdown@0.8.5

## 0.4.2

### Patch Changes

-   b317b553: Update tooltip design
-   1a91b6c2: Adds missing wonder-blocks deps, makes wonder-blocks peerDeps
-   Updated dependencies [1a91b6c2]
    -   @khanacademy/math-input@0.6.1

## 0.4.1

### Patch Changes

-   Updated dependencies [8fcd2a28]
    -   @khanacademy/math-input@0.6.0

## 0.4.0

### Minor Changes

-   fe5fedeb: Fix bug: 2 definitions displayed at once
-   c13a5c93: Wonderblock numeric-input
-   7f92fd27: Remove JIPT.domInsertChecks from `PerseusDependencies` as its no longer used/needed by Perseus
-   8a49423f: Update radio widget with KA styling
-   988726bd: Change default "preloader" for `SvgImage` to use a WonderBlocks spinner. This avoids the need to deal with a bundled spinner GIF entirely.

### Patch Changes

-   8a53d9e0: removes unused function from numeric-input.jsx named getClasses
-   23662202: Remove `isPhone` and `isTablet` from `PerseusDependencies`
-   98d283ff: Fix storybook
-   Updated dependencies [98d283ff]
    -   @khanacademy/kas@0.2.5
    -   @khanacademy/kmath@0.0.6
    -   @khanacademy/math-input@0.5.6
    -   @khanacademy/perseus-linter@0.2.1
    -   @khanacademy/pure-markdown@0.1.1
    -   @khanacademy/simple-markdown@0.8.4

## 0.3.4

### Patch Changes

-   397c3660: Fix: remove gap between popover and popover anchor in definition widget
-   Updated dependencies [6f8f1ac9]
    -   @khanacademy/math-input@0.5.5

## 0.3.3

### Patch Changes

-   Updated dependencies [f29b4975]
    -   @khanacademy/math-input@0.5.4

## 0.3.2

### Patch Changes

-   Updated dependencies [96288b87]
    -   @khanacademy/math-input@0.5.3

## 0.3.1

### Patch Changes

-   bfbcf273: Export new type: VideoKind (a parameter for the `useVideo` hook)

## 0.3.0

### Minor Changes

-   2578bd16: Rename NotGorgon to TranslationLinter
-   2578bd16: Rename Gorgon to PerseusLinter

### Patch Changes

-   4fb18745: Consume math-input .less directly instead of post-compilation
-   Updated dependencies [2578bd16]
-   Updated dependencies [2578bd16]
    -   @khanacademy/perseus-linter@0.2.0

## 0.2.8

### Patch Changes

-   a4f10ace: Move Gorgon, PerseusError, PureMarkdown into their own packages
-   Updated dependencies [a4f10ace]
    -   @khanacademy/perseus-linter@0.1.0
    -   @khanacademy/pure-markdown@0.1.0

## 0.2.7

### Patch Changes

-   3921a385: Fix bug where JIPT integration parsing rules returned incorrect type
-   Updated dependencies [3921a385]
    -   @khanacademy/simple-markdown@0.8.3

## 0.2.6

### Patch Changes

-   5d67bb03: Add missing deps to peer/dev deps in package.json files

## 0.2.5

### Patch Changes

-   Updated dependencies [a15b0e86]
    -   @khanacademy/kas@0.2.4
    -   @khanacademy/math-input@0.5.2
    -   @khanacademy/simple-markdown@0.8.2

## 0.2.4

### Patch Changes

-   5d86a625: Remove all unused fields from `Dependencies.InitialRequestUrl`

## 0.2.3

### Patch Changes

-   73095170: Add `VideoData` to set of exported Perseus types.

## 0.2.2

### Patch Changes

-   591420a6: Add @flow comment to math-input's index.js and missing props to ProvidedKeypad
-   Updated dependencies [591420a6]
    -   @khanacademy/math-input@0.5.1

## 0.2.1

### Patch Changes

-   e56ab24b: Exclude all deps from bundle except for vendored deps
-   Updated dependencies [ca76baa3]
    -   @khanacademy/simple-markdown@0.8.1

## 0.2.0

### Minor Changes

-   116df39b: Extract math-input strings from source and save them to packages/math-input/dist

### Patch Changes

-   Updated dependencies [ea57be17]
-   Updated dependencies [116df39b]
-   Updated dependencies [570c5800]
    -   @khanacademy/math-input@0.5.0
    -   @khanacademy/kas@0.2.3

## 0.1.0

### Minor Changes

-   21ee944a: Code from webapp has been copied over and all checks are passing.
