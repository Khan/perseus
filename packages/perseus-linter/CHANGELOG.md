# @khanacademy/perseus-linter

## 8.4.1

### Patch Changes

-   [#4655](https://github.com/Khan/perseus/pull/4655) [`629b72c`](https://github.com/Khan/perseus/commit/629b72cd4e57a9d1966a4328e00916cd24c1b6a2) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove lint rule regarding duplicate Sorter cards

-   Updated dependencies [[`77f765e`](https://github.com/Khan/perseus/commit/77f765e75ede3543c25fdc7cc502efe79fb65822), [`091a0a5`](https://github.com/Khan/perseus/commit/091a0a598898d27a49498c4693eb68f683b57edd), [`1fe6b04`](https://github.com/Khan/perseus/commit/1fe6b04f146eb4e7cf2694bcf020462709ded581)]:
    -   @khanacademy/perseus-core@44.1.0
    -   @khanacademy/kmath@3.1.15

## 8.4.0

### Minor Changes

-   [#4647](https://github.com/Khan/perseus/pull/4647) [`b41ce6e`](https://github.com/Khan/perseus/commit/b41ce6e359168784c324e47cb213caca3963cadf) Thanks [@handeyeco](https://github.com/handeyeco)! - Add lint rule to prevent Sorter from having duplicate cards

## 8.3.4

### Patch Changes

-   Updated dependencies [[`c58b240`](https://github.com/Khan/perseus/commit/c58b2406462355f730c6455d4b978a48a8ccf0a5), [`580ec32`](https://github.com/Khan/perseus/commit/580ec3204c0b00068c6a43ddcd27a2481b8d7cfa)]:
    -   @khanacademy/perseus-core@44.0.0
    -   @khanacademy/kmath@3.1.14

## 8.3.3

### Patch Changes

-   Updated dependencies [[`3af6d9d`](https://github.com/Khan/perseus/commit/3af6d9d0013f308a995b56bacc652b7dac96e95c)]:
    -   @khanacademy/perseus-core@43.0.2
    -   @khanacademy/kmath@3.1.13

## 8.3.2

### Patch Changes

-   Updated dependencies [[`7f5842f`](https://github.com/Khan/perseus/commit/7f5842f16c8505474f169a6f590c56f5b1a6eaaa)]:
    -   @khanacademy/perseus-core@43.0.1
    -   @khanacademy/kmath@3.1.12

## 8.3.1

### Patch Changes

-   Updated dependencies [[`e3599bd`](https://github.com/Khan/perseus/commit/e3599bd512385bcd677b82e3557f2baef189d292)]:
    -   @khanacademy/perseus-core@43.0.0
    -   @khanacademy/kmath@3.1.11

## 8.3.0

### Minor Changes

-   [#4562](https://github.com/Khan/perseus/pull/4562) [`dacdf56`](https://github.com/Khan/perseus/commit/dacdf564b46060ff15132f27fd88cf98a144e754) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Add a `table-empty-column-header` lint warning for markdown tables with an empty column header, skipping row header and layout tables. Move `tableHasRowHeaders` to perseus-core so the renderer and linter share it.

-   [#4607](https://github.com/Khan/perseus/pull/4607) [`ced0334`](https://github.com/Khan/perseus/commit/ced03342e6cf0005355544b3f0a9dd22785394ec) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Add optional `helpLink` to lint rules so the editor's issues panel can link to rule-specific docs; table rules now link to the table notation guide

### Patch Changes

-   Updated dependencies [[`dacdf56`](https://github.com/Khan/perseus/commit/dacdf564b46060ff15132f27fd88cf98a144e754)]:
    -   @khanacademy/perseus-core@42.6.0
    -   @khanacademy/kmath@3.1.10

## 8.2.1

### Patch Changes

-   Updated dependencies [[`f1e953e`](https://github.com/Khan/perseus/commit/f1e953ebce191080630bb42e318c0e6aab5ec2b0)]:
    -   @khanacademy/perseus-core@42.5.1
    -   @khanacademy/kmath@3.1.9

## 8.2.0

### Minor Changes

-   [#4441](https://github.com/Khan/perseus/pull/4441) [`79c4ac2`](https://github.com/Khan/perseus/commit/79c4ac24ad2c927cd109181b55248884be1961b2) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Add legend fields to the sorter editor, with linter warnings for missing or incomplete legends, and a sorter legend test generator

### Patch Changes

-   Updated dependencies [[`18aabdc`](https://github.com/Khan/perseus/commit/18aabdcfcbe7a753263514143c1af7711de1f474), [`a0b8db9`](https://github.com/Khan/perseus/commit/a0b8db913a3497f8344610791635a4489ed68800), [`894ed72`](https://github.com/Khan/perseus/commit/894ed729bff8e27ea338eca3a11dca91c213a82a), [`79c4ac2`](https://github.com/Khan/perseus/commit/79c4ac24ad2c927cd109181b55248884be1961b2)]:
    -   @khanacademy/perseus-core@42.5.0
    -   @khanacademy/kmath@3.1.8

## 8.1.0

### Minor Changes

-   [#4532](https://github.com/Khan/perseus/pull/4532) [`874f1a8`](https://github.com/Khan/perseus/commit/874f1a8bb4678411437be2d6fbdf844be0ef9271) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Add a `table-single-cell` lint warning for 1x1 tables

### Patch Changes

-   [#4546](https://github.com/Khan/perseus/pull/4546) [`d3ef535`](https://github.com/Khan/perseus/commit/d3ef535f47ca46f64dc9b55d2abcbd6c0850a1f7) Thanks [@benchristel](https://github.com/benchristel)! - Removed the unused `blockHighlight` concept from the linting system.

-   Updated dependencies [[`b65a0f6`](https://github.com/Khan/perseus/commit/b65a0f62fd6d2a2d4d636b872111188bc7f2602c), [`e86e304`](https://github.com/Khan/perseus/commit/e86e30436b76b90c8acaa529d1525b0339d06bd1)]:
    -   @khanacademy/perseus-core@42.4.0
    -   @khanacademy/kmath@3.1.7

## 8.0.1

### Patch Changes

-   [#4505](https://github.com/Khan/perseus/pull/4505) [`0782684`](https://github.com/Khan/perseus/commit/0782684495ed6a2a588248f67b0a569193f51009) Thanks [@benchristel](https://github.com/benchristel)! - Fixed a bug where an invalid numeric input widget would cause the issues panel to show a nonsensical message like "numeric-input 1: undefined". The correct message is now shown.

-   [#4461](https://github.com/Khan/perseus/pull/4461) [`3d90cad`](https://github.com/Khan/perseus/commit/3d90cade198d395d563f01332d4d9788e3251f78) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Fixing missing table header lint.

-   Updated dependencies [[`aa65a1f`](https://github.com/Khan/perseus/commit/aa65a1f73488da6067c5a82bfac225c23e744074), [`d5d3257`](https://github.com/Khan/perseus/commit/d5d3257f6c7b83b1b907ab1ae3a0b6dcd5d0a44b)]:
    -   @khanacademy/pure-markdown@4.0.0
    -   @khanacademy/perseus-core@42.3.0
    -   @khanacademy/kmath@3.1.6

## 8.0.0

### Major Changes

-   [#4469](https://github.com/Khan/perseus/pull/4469) [`ab4be27`](https://github.com/Khan/perseus/commit/ab4be2718fe891ff4485623f67675e25ebff07ea) Thanks [@benchristel](https://github.com/benchristel)! - The `Rule` constructor and static methods `Rule.makeRule()` and `Rule.widgetRule()` no longer accept a severity level. The issues returned by lint functions must now include a severity level.

### Minor Changes

-   [#4476](https://github.com/Khan/perseus/pull/4476) [`d0a30fd`](https://github.com/Khan/perseus/commit/d0a30fd32b2be0a9b7e56f3439acb78c997045dd) Thanks [@benchristel](https://github.com/benchristel)! - The content of explanation widgets is now linted recursively.

-   [#4471](https://github.com/Khan/perseus/pull/4471) [`cb3f878`](https://github.com/Khan/perseus/commit/cb3f878314870df2299fab42ee772e73127ca218) Thanks [@benchristel](https://github.com/benchristel)! - Add a linter rule to recursively lint the content of Graded Group widgets and aggregate the resulting issues.

-   [#4473](https://github.com/Khan/perseus/pull/4473) [`c5af770`](https://github.com/Khan/perseus/commit/c5af770a0d201230568e47677d6a300c885efab4) Thanks [@benchristel](https://github.com/benchristel)! - Add a lint rule that runs the markdown and widget linters on the content of each group in a Graded Group Set.

-   [#4477](https://github.com/Khan/perseus/pull/4477) [`3cc554f`](https://github.com/Khan/perseus/commit/3cc554f63495651b9181aee97216c4bf73e80111) Thanks [@benchristel](https://github.com/benchristel)! - Fill-in-the-blank widgets are now linted recursively.

-   [#4475](https://github.com/Khan/perseus/pull/4475) [`c5e9fd8`](https://github.com/Khan/perseus/commit/c5e9fd8c9ac031e536c6d610ad91ff103601e124) Thanks [@benchristel](https://github.com/benchristel)! - Group widgets are now linted recursively.

### Patch Changes

-   [#4467](https://github.com/Khan/perseus/pull/4467) [`a410c69`](https://github.com/Khan/perseus/commit/a410c692a8acdd512fa6bdee20ba1ff9abff79ba) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The `message` option to `Rule.makeRule()` has been removed, and the `lint` option is now required.

-   Updated dependencies [[`d477ac6`](https://github.com/Khan/perseus/commit/d477ac65fcd6b05ee9d538c015134a97573e0f85)]:
    -   @khanacademy/perseus-core@42.2.0
    -   @khanacademy/kmath@3.1.5

## 7.0.2

### Patch Changes

-   [#4456](https://github.com/Khan/perseus/pull/4456) [`de3f186`](https://github.com/Khan/perseus/commit/de3f186628f1cf0bedaa40286a787622f086cb34) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Renamed `LinterWarning` to `LinterIssue`, and updated names of variables and functions to match.

-   [#4446](https://github.com/Khan/perseus/pull/4446) [`2b9fa74`](https://github.com/Khan/perseus/commit/2b9fa743061dc27dfbe79392d232f712f7686216) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Linter rules can now return an array of issues instead of only one.

-   [#4460](https://github.com/Khan/perseus/pull/4460) [`645b55f`](https://github.com/Khan/perseus/commit/645b55fcc87f40c8b920f2ed0046e04b000515e9) Thanks [@benchristel](https://github.com/benchristel)! - Internal: We now use `Rule.makeWidgetRule()` to define linter rules for specific widget types.

-   [#4453](https://github.com/Khan/perseus/pull/4453) [`00d20b8`](https://github.com/Khan/perseus/commit/00d20b86648e27e2e4a53b159078a3d802152668) Thanks [@benchristel](https://github.com/benchristel)! - Internal: removed unnecessary `as Rule` casts from linter rules.

-   Updated dependencies []:
    -   @khanacademy/pure-markdown@3.1.2
    -   @khanacademy/perseus-core@42.1.1
    -   @khanacademy/kmath@3.1.4

## 7.0.1

### Patch Changes

-   Updated dependencies [[`29c19fd`](https://github.com/Khan/perseus/commit/29c19fd709b24776d10d64bdff23c3ccb6114ff4), [`4ea106b`](https://github.com/Khan/perseus/commit/4ea106be0fe054843917515c717270d006e78e77), [`5041a65`](https://github.com/Khan/perseus/commit/5041a65fc41837ddd09f447a9694ca5acefe122e)]:
    -   @khanacademy/perseus-core@42.1.0
    -   @khanacademy/kas@3.1.1
    -   @khanacademy/kmath@3.1.3

## 7.0.0

### Major Changes

-   [#4430](https://github.com/Khan/perseus/pull/4430) [`2153e64`](https://github.com/Khan/perseus/commit/2153e645f949c5bb156dc534e0ebd7b8850ec00b) Thanks [@benchristel](https://github.com/benchristel)! - Removed `Rule.Severity.BULK_WARNING` and the four lint rules that used it (`double-spacing-after-terminal`, `extra-content-spacing`, `image-in-table`, `widget-in-table`). These rules were always filtered out of the exported rule list, so they never ran. Breaking change: `severity` is now a required parameter of `Rule.makeRule`, `Rule.makeWidgetRule`, and the `Rule` constructor.

### Patch Changes

-   [#4428](https://github.com/Khan/perseus/pull/4428) [`30e081d`](https://github.com/Khan/perseus/commit/30e081d2cf5c9cd180b336c3270aad18f507a25e) Thanks [@benchristel](https://github.com/benchristel)! - Replace the `expression-widget-error` lint rule with `expression-widget-answer-forms`, which checks that each expression widget answer is non-empty, parseable, and simplified when required

-   [#4433](https://github.com/Khan/perseus/pull/4433) [`8fce9ef`](https://github.com/Khan/perseus/commit/8fce9ef1fa6fe741ff131116a0f04372c1ebbdfa) Thanks [@benchristel](https://github.com/benchristel)! - Internal: The explanation-in-graded-group and explanation-in-graded-group-set linter rules are now defined using `Rule.makeWidgetRule`.

-   [#4421](https://github.com/Khan/perseus/pull/4421) [`f77aa0e`](https://github.com/Khan/perseus/commit/f77aa0eb74afca6d2b815555db675c3d0e48ea77) Thanks [@benchristel](https://github.com/benchristel)! - The expression widget linter now includes the ID of the offending widget in its lint messages.

-   [#4321](https://github.com/Khan/perseus/pull/4321) [`8d621d5`](https://github.com/Khan/perseus/commit/8d621d5be504f9253064b1f21fe3d3a1270845be) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Build packages with Vite (Rolldown and Oxc) instead of Rollup and SWC. Packages now import `react/jsx-runtime` and `react-dom/client` from their React peer dependencies instead of bundling copies. CSS is now built for Chrome 144 and Safari 16.6, which expands nested rules so they apply in Safari versions before 17.2.

-   Updated dependencies [[`7e34ae2`](https://github.com/Khan/perseus/commit/7e34ae28f3ab30981d36798780241bedc32eadb1), [`7e34ae2`](https://github.com/Khan/perseus/commit/7e34ae28f3ab30981d36798780241bedc32eadb1), [`ced3262`](https://github.com/Khan/perseus/commit/ced3262bd5fbb41d2979522d87497e45916009d4), [`8d621d5`](https://github.com/Khan/perseus/commit/8d621d5be504f9253064b1f21fe3d3a1270845be)]:
    -   @khanacademy/perseus-core@42.0.2
    -   @khanacademy/kas@3.1.0
    -   @khanacademy/kmath@3.1.2
    -   @khanacademy/perseus-utils@3.0.2
    -   @khanacademy/pure-markdown@3.1.1

## 6.2.0

### Minor Changes

-   [#4341](https://github.com/Khan/perseus/pull/4341) [`1b2519f`](https://github.com/Khan/perseus/commit/1b2519ff904a2e7a8d917bc5cce448c213e12890) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Add a `table-missing-caption` lint rule that warns when a markdown table has no caption, or has a caption line with no text in it. Also fix the `|| Caption ||` syntax so it works above tables written with surrounding pipes, which previously failed to parse as a table at all.

### Patch Changes

-   [#4402](https://github.com/Khan/perseus/pull/4402) [`d12619d`](https://github.com/Khan/perseus/commit/d12619d59d1b368ac1a4d651a2b12e36e4ff4ac6) Thanks [@nishasy](https://github.com/nishasy)! - [Interactive Graph] Add lint warning for locked figures with all defining points out of range

-   Updated dependencies [[`e31cb71`](https://github.com/Khan/perseus/commit/e31cb71241854670efe12d058489d735dda48aed), [`1b2519f`](https://github.com/Khan/perseus/commit/1b2519ff904a2e7a8d917bc5cce448c213e12890)]:
    -   @khanacademy/perseus-core@42.0.1
    -   @khanacademy/pure-markdown@3.1.0
    -   @khanacademy/kmath@3.1.1

## 6.1.5

### Patch Changes

-   Updated dependencies [[`574a740`](https://github.com/Khan/perseus/commit/574a7401b35398433ba1cd49aa1f108ed0acbca2), [`0c44951`](https://github.com/Khan/perseus/commit/0c44951edd1d95353cc55b9e551bad26e727fc7f), [`2a931f0`](https://github.com/Khan/perseus/commit/2a931f0e9b28d5ab83822e01c1cc3bb1dadc3225), [`51932bc`](https://github.com/Khan/perseus/commit/51932bc05dbcd85fa3dd66d00085426f03e17b2b)]:
    -   @khanacademy/perseus-core@42.0.0
    -   @khanacademy/kmath@3.1.0
    -   @khanacademy/kas@3.0.2

## 6.1.4

### Patch Changes

-   [#4262](https://github.com/Khan/perseus/pull/4262) [`2d8bbca`](https://github.com/Khan/perseus/commit/2d8bbca1b09a2be0721306773497fbbace8c826e) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Upgraded tooling - pnpm v12

-   Updated dependencies [[`2d8bbca`](https://github.com/Khan/perseus/commit/2d8bbca1b09a2be0721306773497fbbace8c826e)]:
    -   @khanacademy/kas@3.0.1
    -   @khanacademy/kmath@3.0.7
    -   @khanacademy/perseus-core@41.2.2
    -   @khanacademy/perseus-utils@3.0.1
    -   @khanacademy/pure-markdown@3.0.1

## 6.1.3

### Patch Changes

-   Updated dependencies [[`f450f74`](https://github.com/Khan/perseus/commit/f450f74509e0e757ba73c3449bf66ceb654c7e0d)]:
    -   @khanacademy/perseus-core@41.2.1
    -   @khanacademy/kmath@3.0.6

## 6.1.2

### Patch Changes

-   Updated dependencies [[`c7b27f6`](https://github.com/Khan/perseus/commit/c7b27f6ea6d51e3d06d48f7eb07fb0e69a42d1c4)]:
    -   @khanacademy/perseus-core@41.2.0
    -   @khanacademy/kmath@3.0.5

## 6.1.1

### Patch Changes

-   Updated dependencies [[`1c610e4`](https://github.com/Khan/perseus/commit/1c610e4bd481bb5c5cb76801a3093b86c7068640)]:
    -   @khanacademy/perseus-core@41.1.0
    -   @khanacademy/kmath@3.0.4

## 6.1.0

### Minor Changes

-   [#4326](https://github.com/Khan/perseus/pull/4326) [`0b744b8`](https://github.com/Khan/perseus/commit/0b744b812341c31a2b21f7294d1dc6e465b3ef6d) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Add a linter warning for Explanation widgets inside a Graded Group or Graded Group Set

## 6.0.3

### Patch Changes

-   Updated dependencies [[`999df5b`](https://github.com/Khan/perseus/commit/999df5bcd7958788e486b5cf72fb8fba1a612b1a), [`b50edb9`](https://github.com/Khan/perseus/commit/b50edb961335264c17acc1fe8176597b54796854), [`b7087f8`](https://github.com/Khan/perseus/commit/b7087f8b69deb2c7f9e023f8d6a4d31cfe7d06b7), [`97c15c4`](https://github.com/Khan/perseus/commit/97c15c4c4d951dc6ee05ad10cafb6ec0d08b3a51)]:
    -   @khanacademy/perseus-core@41.0.0
    -   @khanacademy/kmath@3.0.3

## 6.0.2

### Patch Changes

-   Updated dependencies [[`4608173`](https://github.com/Khan/perseus/commit/46081733b9995aa840286b16e82216e45e0a0be6), [`460483d`](https://github.com/Khan/perseus/commit/460483d3ad269330fd9dae3d9198cabc6df16245), [`a4372f8`](https://github.com/Khan/perseus/commit/a4372f860833f4954b32d007f26bbf8720c7db94)]:
    -   @khanacademy/perseus-core@40.1.0
    -   @khanacademy/kmath@3.0.2

## 6.0.1

### Patch Changes

-   Updated dependencies [[`bf02601`](https://github.com/Khan/perseus/commit/bf02601f17fc0c11844b0d077b60cafd2c8e1a37)]:
    -   @khanacademy/perseus-core@40.0.1
    -   @khanacademy/kmath@3.0.1

## 6.0.0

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

-   Updated dependencies [[`324add8`](https://github.com/Khan/perseus/commit/324add8b5e2cf5752fd3bee882caffbcbd84238c)]:
    -   @khanacademy/kas@3.0.0
    -   @khanacademy/kmath@3.0.0
    -   @khanacademy/perseus-core@40.0.0
    -   @khanacademy/perseus-utils@3.0.0
    -   @khanacademy/pure-markdown@3.0.0

## 5.4.4

### Patch Changes

-   Updated dependencies [[`e86d317`](https://github.com/Khan/perseus/commit/e86d317c25e791739ff7c9cae6cbb1c0331cfd3d)]:
    -   @khanacademy/perseus-core@39.2.3
    -   @khanacademy/kmath@2.4.54

## 5.4.3

### Patch Changes

-   Updated dependencies [[`6b422ce`](https://github.com/Khan/perseus/commit/6b422ce7aeb04b9928fd21dabf42d2edbe048886)]:
    -   @khanacademy/perseus-core@39.2.2
    -   @khanacademy/kmath@2.4.53

## 5.4.2

### Patch Changes

-   Updated dependencies [[`284ac95`](https://github.com/Khan/perseus/commit/284ac95dce32e3d3ddbe2287106ad253b16ffadb)]:
    -   @khanacademy/perseus-core@39.2.1
    -   @khanacademy/kmath@2.4.52

## 5.4.1

### Patch Changes

-   [#4209](https://github.com/Khan/perseus/pull/4209) [`e114416`](https://github.com/Khan/perseus/commit/e11441600e2b4c9efe6ec008d387ee245f11470d) Thanks [@nishasy](https://github.com/nishasy)! - [Sorter] Add linter error for cards with image and other content type

-   Updated dependencies [[`995aa68`](https://github.com/Khan/perseus/commit/995aa68d04bdc95f7b463406d797ed6a24107cad)]:
    -   @khanacademy/perseus-core@39.2.0
    -   @khanacademy/kmath@2.4.51

## 5.4.0

### Minor Changes

-   [#4204](https://github.com/Khan/perseus/pull/4204) [`dc12384`](https://github.com/Khan/perseus/commit/dc123845614fae331d8517a524212fc1dbbe110f) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Makes max sorter card count a const in perseus core and consumes it

### Patch Changes

-   Updated dependencies [[`dc12384`](https://github.com/Khan/perseus/commit/dc123845614fae331d8517a524212fc1dbbe110f)]:
    -   @khanacademy/perseus-core@39.1.0
    -   @khanacademy/kmath@2.4.50

## 5.3.1

### Patch Changes

-   Updated dependencies [[`cf56830`](https://github.com/Khan/perseus/commit/cf568308a7ac5601af0afbc386832000c7f8cae5)]:
    -   @khanacademy/perseus-core@39.0.0
    -   @khanacademy/kmath@2.4.49

## 5.3.0

### Minor Changes

-   [#4171](https://github.com/Khan/perseus/pull/4171) [`b9df1a4`](https://github.com/Khan/perseus/commit/b9df1a4bb9ef2d0b2cc1ac2a3e648396bce4fb05) Thanks [@nishasy](https://github.com/nishasy)! - [Sorter] Add more lint rules for Sorter widget

### Patch Changes

-   [#4172](https://github.com/Khan/perseus/pull/4172) [`8fe153e`](https://github.com/Khan/perseus/commit/8fe153ebde6a97f8500e21cf1410e6cf9cabae7d) Thanks [@nishasy](https://github.com/nishasy)! - Disable issues panel CTA buttons when editing is disabled

## 5.2.2

### Patch Changes

-   Updated dependencies [[`1f6424a`](https://github.com/Khan/perseus/commit/1f6424a4a34123a1e9609ae8499ac6e8138c589d)]:
    -   @khanacademy/perseus-core@38.1.1
    -   @khanacademy/kmath@2.4.48

## 5.2.1

### Patch Changes

-   Updated dependencies [[`68e3230`](https://github.com/Khan/perseus/commit/68e32306819a52d9d2ade1f11a3b5f9f4167c9e3)]:
    -   @khanacademy/perseus-core@38.1.0
    -   @khanacademy/kmath@2.4.47

## 5.2.0

### Minor Changes

-   [#4136](https://github.com/Khan/perseus/pull/4136) [`6136694`](https://github.com/Khan/perseus/commit/61366941590e0134bcf796eda4979cda83bc1f6b) Thanks [@handeyeco](https://github.com/handeyeco)! - Modernize Sorter editor and add some lint rules to make sure content is reasonable

### Patch Changes

-   Updated dependencies [[`6136694`](https://github.com/Khan/perseus/commit/61366941590e0134bcf796eda4979cda83bc1f6b)]:
    -   @khanacademy/perseus-core@38.0.1
    -   @khanacademy/kmath@2.4.46

## 5.1.26

### Patch Changes

-   Updated dependencies [[`d06c9ec`](https://github.com/Khan/perseus/commit/d06c9ecce4e62079e94870d17506ae92e016f0f6), [`20d11be`](https://github.com/Khan/perseus/commit/20d11be077ad6df8053a77759b97ffab1b3d535f), [`88eeb3a`](https://github.com/Khan/perseus/commit/88eeb3a2146c391bccd18dfd9a5d3467d10b2556)]:
    -   @khanacademy/perseus-core@38.0.0
    -   @khanacademy/kmath@2.4.45

## 5.1.25

### Patch Changes

-   Updated dependencies [[`fe85d50`](https://github.com/Khan/perseus/commit/fe85d503ec26f124dd62447428bc5aad5dd414dd), [`0767712`](https://github.com/Khan/perseus/commit/07677120b27fa61507e31d13bdc3eb45fbd0206e), [`77f6c96`](https://github.com/Khan/perseus/commit/77f6c962b11298f662de5258081d9b41649f40c1)]:
    -   @khanacademy/perseus-core@37.0.0
    -   @khanacademy/kmath@2.4.44

## 5.1.24

### Patch Changes

-   Updated dependencies [[`92722a7`](https://github.com/Khan/perseus/commit/92722a76d91c9e5c41b870341b44efbe45bf8318)]:
    -   @khanacademy/perseus-core@36.1.0
    -   @khanacademy/kmath@2.4.43

## 5.1.23

### Patch Changes

-   Updated dependencies [[`191e07b`](https://github.com/Khan/perseus/commit/191e07b481b15cdcec127b9ae8c09eadde38480a), [`93f5fbe`](https://github.com/Khan/perseus/commit/93f5fbea09bcd58f9d8e8a746a0085292a9707ba), [`a08ebf6`](https://github.com/Khan/perseus/commit/a08ebf6af33ca492601b9bb4d860f9553ec92e98)]:
    -   @khanacademy/perseus-core@36.0.0
    -   @khanacademy/kmath@2.4.42

## 5.1.22

### Patch Changes

-   Updated dependencies [[`bbf8a63`](https://github.com/Khan/perseus/commit/bbf8a63287d1137e64b58f4902fae06c43042dc0)]:
    -   @khanacademy/perseus-core@35.0.0
    -   @khanacademy/kmath@2.4.41

## 5.1.21

### Patch Changes

-   Updated dependencies [[`4639d92`](https://github.com/Khan/perseus/commit/4639d927508f40a0aeb43e31beac46ba266355dd)]:
    -   @khanacademy/perseus-core@34.1.0
    -   @khanacademy/kmath@2.4.40

## 5.1.20

### Patch Changes

-   [#4024](https://github.com/Khan/perseus/pull/4024) [`c38df95`](https://github.com/Khan/perseus/commit/c38df95f089b31c4338fbbcb88600bff4b5ab859) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused Eslint exceptions

-   Updated dependencies [[`c38df95`](https://github.com/Khan/perseus/commit/c38df95f089b31c4338fbbcb88600bff4b5ab859), [`41f38b0`](https://github.com/Khan/perseus/commit/41f38b0fac2795472c3234ad91fd15508fdd4674)]:
    -   @khanacademy/perseus-core@34.0.2
    -   @khanacademy/kas@2.2.6
    -   @khanacademy/pure-markdown@2.3.2
    -   @khanacademy/kmath@2.4.39
    -   @khanacademy/perseus-utils@2.1.5

## 5.1.19

### Patch Changes

-   Updated dependencies [[`ed25029`](https://github.com/Khan/perseus/commit/ed2502933fd0bd14b7de545c7ea1c70ad6eef6a8), [`233204b`](https://github.com/Khan/perseus/commit/233204bb0df329cfa0e0818605c362ec8e89687c), [`273c61a`](https://github.com/Khan/perseus/commit/273c61a2e9cc8fdade8356da66cd5d0d358e8c47), [`8c52c56`](https://github.com/Khan/perseus/commit/8c52c568d5911cdb08ae98cf0247cc53da47e15a), [`ddfd715`](https://github.com/Khan/perseus/commit/ddfd715fef24e29d088d16a6b61e2b51fd773c26)]:
    -   @khanacademy/perseus-core@34.0.1
    -   @khanacademy/kas@2.2.5
    -   @khanacademy/kmath@2.4.38

## 5.1.18

### Patch Changes

-   Updated dependencies [[`b9f7019`](https://github.com/Khan/perseus/commit/b9f7019c3f11680a1bd189456924293bd63ee950), [`024094b`](https://github.com/Khan/perseus/commit/024094b0a0ad114aa6180e725a3a9cfa8050af2d), [`9e23342`](https://github.com/Khan/perseus/commit/9e233429b719b3956cd9a77166565826f0b08f8f), [`d03effd`](https://github.com/Khan/perseus/commit/d03effdad6888177671a53741f3a2134569b5f05), [`bc68abe`](https://github.com/Khan/perseus/commit/bc68abeb361923464a61edb5a3fcda2b816cf6ba), [`bb842c0`](https://github.com/Khan/perseus/commit/bb842c0756783bc0e90d6a1ebbfe4b55d5867e95)]:
    -   @khanacademy/perseus-core@34.0.0
    -   @khanacademy/kas@2.2.4
    -   @khanacademy/kmath@2.4.37

## 5.1.17

### Patch Changes

-   Updated dependencies [[`bfa51eb`](https://github.com/Khan/perseus/commit/bfa51ebe859e0b88afe21063295eaa95656d85d2)]:
    -   @khanacademy/perseus-core@33.0.1
    -   @khanacademy/kmath@2.4.36

## 5.1.16

### Patch Changes

-   [#3930](https://github.com/Khan/perseus/pull/3930) [`e50990e`](https://github.com/Khan/perseus/commit/e50990e172e0c6a28c69384a3a0f01240694efc6) Thanks [@EmiliaPalaghita](https://github.com/EmiliaPalaghita)! - Interactive graph: lint rule warns on mis-sized `pointLabels` arrays, and the correct-answer preview hides point labels when the widget is static.

-   Updated dependencies [[`2a0da4f`](https://github.com/Khan/perseus/commit/2a0da4f190dce68d12b04eef13f84698b18b4ebd), [`853d839`](https://github.com/Khan/perseus/commit/853d83947bb84692610d7691c9f8b1156f5187e0), [`0e0abbc`](https://github.com/Khan/perseus/commit/0e0abbc84f4c65a3b1750102f76823a7746f97c0), [`0c19685`](https://github.com/Khan/perseus/commit/0c196858400547eb3180747fc4bfc34aee9dd684)]:
    -   @khanacademy/perseus-core@33.0.0
    -   @khanacademy/kmath@2.4.35

## 5.1.15

### Patch Changes

-   Updated dependencies []:
    -   @khanacademy/pure-markdown@2.3.1
    -   @khanacademy/perseus-core@32.0.1
    -   @khanacademy/kmath@2.4.34

## 5.1.14

### Patch Changes

-   Updated dependencies [[`f40cca4`](https://github.com/Khan/perseus/commit/f40cca4a1ca6edf04620bb9b700cd07d617a08cf)]:
    -   @khanacademy/perseus-core@32.0.0
    -   @khanacademy/kmath@2.4.33

## 5.1.13

### Patch Changes

-   Updated dependencies [[`b5f7a73`](https://github.com/Khan/perseus/commit/b5f7a73e2fa7a75ded9abf73ab7d037153b0ed61), [`47f9f11`](https://github.com/Khan/perseus/commit/47f9f1167452aa9d91ca49f5525a22f0d01bbd13)]:
    -   @khanacademy/perseus-core@31.0.0
    -   @khanacademy/kmath@2.4.32

## 5.1.12

### Patch Changes

-   Updated dependencies [[`5e27b11`](https://github.com/Khan/perseus/commit/5e27b112bdeaabd6f4f2d0587838a7706eb0ef71)]:
    -   @khanacademy/perseus-core@30.1.1
    -   @khanacademy/kmath@2.4.31

## 5.1.11

### Patch Changes

-   Updated dependencies [[`eec5371`](https://github.com/Khan/perseus/commit/eec537190369c6c428aa96f715c6f46fa2a1c41a), [`4306c90`](https://github.com/Khan/perseus/commit/4306c9056d5ca6b5cc788e11ada2e1f1d4e5c669), [`8d25dbd`](https://github.com/Khan/perseus/commit/8d25dbd2ac07b8584c0e6b81938cca63ba1b3059)]:
    -   @khanacademy/perseus-core@30.1.0
    -   @khanacademy/kmath@2.4.30

## 5.1.10

### Patch Changes

-   Updated dependencies [[`6dd4cb8`](https://github.com/Khan/perseus/commit/6dd4cb8d009d541cb40ca1c4498065cf9c3c0abf)]:
    -   @khanacademy/perseus-core@30.0.2
    -   @khanacademy/kmath@2.4.29

## 5.1.9

### Patch Changes

-   Updated dependencies [[`ea9fec7`](https://github.com/Khan/perseus/commit/ea9fec7d8682830f77adace875b9f2f2f0055ec1), [`3d2c95c`](https://github.com/Khan/perseus/commit/3d2c95c68056c859619dfd9d53000ae5c2868ab8)]:
    -   @khanacademy/perseus-core@30.0.1
    -   @khanacademy/kmath@2.4.28

## 5.1.8

### Patch Changes

-   [#3819](https://github.com/Khan/perseus/pull/3819) [`8dafe47`](https://github.com/Khan/perseus/commit/8dafe47147be7394c473aae1a6a275baf06b9dd0) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update the behavior of the Interactive Graph showPointLabels toggle enabling it when at least one custom label is provided

-   Updated dependencies [[`e2c9785`](https://github.com/Khan/perseus/commit/e2c97852f2507c32906b5bd5a51e70cd0ee711fe)]:
    -   @khanacademy/perseus-core@30.0.0
    -   @khanacademy/kmath@2.4.27

## 5.1.7

### Patch Changes

-   Updated dependencies [[`e3a00c9f19`](https://github.com/Khan/perseus/commit/e3a00c9f1913cdfa4735a1999120cfcf525555a1)]:
    -   @khanacademy/kmath@2.4.26

## 5.1.6

### Patch Changes

-   Updated dependencies [[`c363a6d0c8`](https://github.com/Khan/perseus/commit/c363a6d0c8be15d4a41c4000678c89a08658cca5)]:
    -   @khanacademy/perseus-core@29.0.0
    -   @khanacademy/kmath@2.4.25

## 5.1.5

### Patch Changes

-   Updated dependencies [[`c04bfdc6f7`](https://github.com/Khan/perseus/commit/c04bfdc6f74056d439803b0a2ae2fc03ac5615f4), [`a2c520acb9`](https://github.com/Khan/perseus/commit/a2c520acb9b05f99ce6455a2871b71fbd081deb1), [`8d6ed38862`](https://github.com/Khan/perseus/commit/8d6ed3886288b5fb511c83dc17efeb965ca2692a), [`c9f6ab2e24`](https://github.com/Khan/perseus/commit/c9f6ab2e2478c8be5c9a729c2fd5c0c4e7612ec3)]:
    -   @khanacademy/perseus-core@28.3.0
    -   @khanacademy/pure-markdown@2.3.0
    -   @khanacademy/kmath@2.4.24

## 5.1.4

### Patch Changes

-   Updated dependencies [[`115a086eaa`](https://github.com/Khan/perseus/commit/115a086eaa3f042c654682a7df153e2437d7bdee)]:
    -   @khanacademy/perseus-core@28.2.0
    -   @khanacademy/kmath@2.4.23

## 5.1.3

### Patch Changes

-   Updated dependencies [[`2202d565ab`](https://github.com/Khan/perseus/commit/2202d565ab15e953cb386f764a74cddd6f93774b), [`8c93ca9a97`](https://github.com/Khan/perseus/commit/8c93ca9a979c5769c8b961ffa9f1baf0353a22f2), [`dd8d25c7df`](https://github.com/Khan/perseus/commit/dd8d25c7df584b86f96d1011125a5eba9d423b79)]:
    -   @khanacademy/perseus-core@28.1.0
    -   @khanacademy/kmath@2.4.22

## 5.1.2

### Patch Changes

-   [#3751](https://github.com/Khan/perseus/pull/3751) [`1174386773`](https://github.com/Khan/perseus/commit/1174386773fa0bf7fffd479951278141cccba4b1) Thanks [@handeyeco](https://github.com/handeyeco)! - Replace how expectWarning and expectPass work so that they no longer contain `it` blocks

-   Updated dependencies [[`0f5e14e2c9`](https://github.com/Khan/perseus/commit/0f5e14e2c9be14dfe5fea3aa328b2c9649b9cbf4), [`18aba08759`](https://github.com/Khan/perseus/commit/18aba087593846209979e85c07c79959893f2ca0)]:
    -   @khanacademy/perseus-core@28.0.1
    -   @khanacademy/kmath@2.4.21

## 5.1.1

### Patch Changes

-   Updated dependencies [[`444c57276e`](https://github.com/Khan/perseus/commit/444c57276e241bc9193a62d06655b955d3b0888a), [`7bf9c46454`](https://github.com/Khan/perseus/commit/7bf9c46454af953213ac8bdceba0bbda9e31e70d), [`9c8873aab0`](https://github.com/Khan/perseus/commit/9c8873aab0b04775ff4aa45cabff8e1368254933)]:
    -   @khanacademy/perseus-core@28.0.0
    -   @khanacademy/kmath@2.4.20

## 5.1.0

### Minor Changes

-   [#3725](https://github.com/Khan/perseus/pull/3725) [`9c601da23f`](https://github.com/Khan/perseus/commit/9c601da23fb67a0de9af0694fe0f877998b70c88) Thanks [@EmiliaPalaghita](https://github.com/EmiliaPalaghita)! - Add new JSON field "showPointLabels" for interactive graphs. When set, every movable point gets a visible on-canvas label driven by the matching `pointLabels[i]` entry. `pointLabels` is required whenever `showPointLabels` is true (enforced by the interactive-graph-widget-error lint rule).

### Patch Changes

-   Updated dependencies [[`d15912407c`](https://github.com/Khan/perseus/commit/d15912407c8bac67bbd68a13487d7ad453da2f81), [`9c601da23f`](https://github.com/Khan/perseus/commit/9c601da23fb67a0de9af0694fe0f877998b70c88), [`ec0ce8d61a`](https://github.com/Khan/perseus/commit/ec0ce8d61a8f8565acba672fe249723d025f88fc)]:
    -   @khanacademy/perseus-core@27.4.0
    -   @khanacademy/kmath@2.4.19

## 5.0.15

### Patch Changes

-   [#3693](https://github.com/Khan/perseus/pull/3693) [`b8145a718b`](https://github.com/Khan/perseus/commit/b8145a718b43e6ce78f304296e953ed07341c207) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding a new linter warning for legacy gif urls

-   Updated dependencies [[`219272532b`](https://github.com/Khan/perseus/commit/219272532b64194d6a0f4fda235a2c90e3163f72), [`c27fb0f232`](https://github.com/Khan/perseus/commit/c27fb0f232d030c8a232191ccfaa2f63386f86ba)]:
    -   @khanacademy/perseus-core@27.3.0
    -   @khanacademy/kmath@2.4.18

## 5.0.14

### Patch Changes

-   Updated dependencies [[`981288fe1e`](https://github.com/Khan/perseus/commit/981288fe1e389a306b58ded8f29a392f016cb224), [`3b3cf95a25`](https://github.com/Khan/perseus/commit/3b3cf95a25ebb57c36166bbe3ad76f34bf543dcf)]:
    -   @khanacademy/perseus-core@27.2.0
    -   @khanacademy/kmath@2.4.17

## 5.0.13

### Patch Changes

-   [#3650](https://github.com/Khan/perseus/pull/3650) [`202290e1f7`](https://github.com/Khan/perseus/commit/202290e1f7bd4666a5a65be4e77fdae6157e661f) Thanks [@handeyeco](https://github.com/handeyeco)! - Refactor interactive-graph-widget-error.test.ts to use IG generators

-   Updated dependencies [[`3d273354ee`](https://github.com/Khan/perseus/commit/3d273354ee034abfbda4fa395bdbae2ae097c3e2), [`2c1a5a4a7b`](https://github.com/Khan/perseus/commit/2c1a5a4a7b690258f9537a33154ef2f7f8090aa6), [`471e3f65ef`](https://github.com/Khan/perseus/commit/471e3f65ef07ad4d09d886e77aa271d61b304237)]:
    -   @khanacademy/perseus-core@27.1.0
    -   @khanacademy/kmath@2.4.16

## 5.0.12

### Patch Changes

-   Updated dependencies [[`c69e69a523`](https://github.com/Khan/perseus/commit/c69e69a523b942628b6c1cbe824c1521e878646f)]:
    -   @khanacademy/perseus-core@27.0.3
    -   @khanacademy/kmath@2.4.15

## 5.0.11

### Patch Changes

-   Updated dependencies [[`33e55752df`](https://github.com/Khan/perseus/commit/33e55752df5dcec46ed53f73fa85d07d96ba6cce)]:
    -   @khanacademy/perseus-core@27.0.2
    -   @khanacademy/kmath@2.4.14

## 5.0.10

### Patch Changes

-   Updated dependencies [[`e8ee170764`](https://github.com/Khan/perseus/commit/e8ee170764aad3efc6c67867cabf43bdcf4b0606)]:
    -   @khanacademy/perseus-core@27.0.1
    -   @khanacademy/kmath@2.4.13

## 5.0.9

### Patch Changes

-   Updated dependencies [[`20281f8c3d`](https://github.com/Khan/perseus/commit/20281f8c3d4652e8673fcf2ccda7b8ca58f6e02f), [`135eaf6c33`](https://github.com/Khan/perseus/commit/135eaf6c330bd3b5092bda458d2b90d450e7d9a5), [`0238831094`](https://github.com/Khan/perseus/commit/02388310944ab6bd959d465014d15386bcf9854d)]:
    -   @khanacademy/perseus-core@27.0.0
    -   @khanacademy/kmath@2.4.12

## 5.0.8

### Patch Changes

-   Updated dependencies [[`1a7796fb62`](https://github.com/Khan/perseus/commit/1a7796fb626834f3f1f4f40c7feba543530b45c9)]:
    -   @khanacademy/perseus-core@26.3.1
    -   @khanacademy/kmath@2.4.11

## 5.0.7

### Patch Changes

-   Updated dependencies [[`8f1e3b582e`](https://github.com/Khan/perseus/commit/8f1e3b582edd92f57eb4855891f62a5ed51b2224), [`1557738e37`](https://github.com/Khan/perseus/commit/1557738e377f63638bccee26c9d7e2f339998b34)]:
    -   @khanacademy/perseus-core@26.3.0
    -   @khanacademy/kmath@2.4.10

## 5.0.6

### Patch Changes

-   Updated dependencies [[`bb59b5af6a`](https://github.com/Khan/perseus/commit/bb59b5af6a86cea2c63697d58dd4b1247ee5c9e4)]:
    -   @khanacademy/perseus-core@26.2.0
    -   @khanacademy/kmath@2.4.9

## 5.0.5

### Patch Changes

-   Updated dependencies [[`48afa54cfa`](https://github.com/Khan/perseus/commit/48afa54cfad3237bbaaa852f554e3018a05c2920)]:
    -   @khanacademy/perseus-core@26.1.1
    -   @khanacademy/kmath@2.4.8

## 5.0.4

### Patch Changes

-   Updated dependencies [[`94707116a8`](https://github.com/Khan/perseus/commit/94707116a8292c9b7133cf32083f60b231543285), [`24bfee48d6`](https://github.com/Khan/perseus/commit/24bfee48d6b80a106de4024cb55151ba65d8544b), [`dd984a32ff`](https://github.com/Khan/perseus/commit/dd984a32ff17d05fc65cb6499dbc9fb5fa199781), [`c0761657b2`](https://github.com/Khan/perseus/commit/c0761657b216b445f729eca57804bc2ce6df298c), [`b90d73bcb1`](https://github.com/Khan/perseus/commit/b90d73bcb1fe9a6d1ecb2d91ac33a8302fdf00b4), [`2e48593131`](https://github.com/Khan/perseus/commit/2e48593131e519e7868739d98405c5ca41a66cc2)]:
    -   @khanacademy/perseus-core@26.1.0
    -   @khanacademy/kmath@2.4.7

## 5.0.3

### Patch Changes

-   [#3546](https://github.com/Khan/perseus/pull/3546) [`651efcc50b`](https://github.com/Khan/perseus/commit/651efcc50bbd7c03549ba4b62a53b49c0dbff12e) Thanks [@nishasy](https://github.com/nishasy)! - Add new lint rule to avoid using `as` and suppress lint errors for existing instances of `as`

-   Updated dependencies [[`651efcc50b`](https://github.com/Khan/perseus/commit/651efcc50bbd7c03549ba4b62a53b49c0dbff12e), [`51dd982ad9`](https://github.com/Khan/perseus/commit/51dd982ad90de4e3ba52dc2cc0443ca3d60b805b)]:
    -   @khanacademy/kas@2.2.3
    -   @khanacademy/perseus-core@26.0.3
    -   @khanacademy/pure-markdown@2.2.8
    -   @khanacademy/kmath@2.4.6

## 5.0.2

### Patch Changes

-   Updated dependencies [[`1f4e2b5105`](https://github.com/Khan/perseus/commit/1f4e2b510579ef49811044af56170d7770c447af), [`e5e93e1dab`](https://github.com/Khan/perseus/commit/e5e93e1dab22c2f4f77d351f8cf425e827fc4783)]:
    -   @khanacademy/perseus-core@26.0.2
    -   @khanacademy/kmath@2.4.5

## 5.0.1

### Patch Changes

-   Updated dependencies [[`9a1fd15302`](https://github.com/Khan/perseus/commit/9a1fd15302854ba39943a1474d3d44bb32b20f79)]:
    -   @khanacademy/perseus-core@26.0.1
    -   @khanacademy/kmath@2.4.4

## 5.0.0

### Major Changes

-   [#3568](https://github.com/Khan/perseus/pull/3568) [`896e869ef5`](https://github.com/Khan/perseus/commit/896e869ef551ad64b1fcfd5ab3e175a2edb5fc32) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove unused `paths` field from `LinterContextProps` and the corresponding `contentPaths` prop from `EditorPage`, `ArticleEditor`, and `HintEditor`. The field was never read by any linter rule or renderer.

### Patch Changes

-   Updated dependencies [[`957970dfdb`](https://github.com/Khan/perseus/commit/957970dfdb8da4ee41f73f42af39c2ee4b12fa3b), [`e21c523f5d`](https://github.com/Khan/perseus/commit/e21c523f5dc6d8b90ecf741e536a5556d340b64c), [`cf5147d61c`](https://github.com/Khan/perseus/commit/cf5147d61c7cab40f9f987ca952cca0b28e0bbd5)]:
    -   @khanacademy/perseus-core@26.0.0
    -   @khanacademy/kmath@2.4.3

## 4.9.5

### Patch Changes

-   [#3496](https://github.com/Khan/perseus/pull/3496) [`4d923417cd`](https://github.com/Khan/perseus/commit/4d923417cdf60113e3dbd057361e3e9c8c1747a6) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Add fallback label to Numeric Inputs and a linter warning for missing labels in the editor.

-   Updated dependencies [[`de45286302`](https://github.com/Khan/perseus/commit/de45286302fa65dc387e5572d38cde5e0aff7aae), [`15b0193db5`](https://github.com/Khan/perseus/commit/15b0193db5345a94a44b588a32529bbe32c23ef6), [`b4bb6e2f42`](https://github.com/Khan/perseus/commit/b4bb6e2f42f5deaf72a249407fe7f97ddfa69d3d), [`a5b9105c28`](https://github.com/Khan/perseus/commit/a5b9105c288f29181b4ca82eb9f8495f757a9088), [`de2dda0258`](https://github.com/Khan/perseus/commit/de2dda02585321a890cf9dfe0cea367a835df92c)]:
    -   @khanacademy/perseus-core@25.0.0
    -   @khanacademy/kas@2.2.2
    -   @khanacademy/kmath@2.4.2

## 4.9.4

### Patch Changes

-   Updated dependencies [[`2f2724d244`](https://github.com/Khan/perseus/commit/2f2724d244d3d066608523598602f74012f1a0ff)]:
    -   @khanacademy/perseus-core@24.1.1
    -   @khanacademy/kmath@2.4.1

## 4.9.3

### Patch Changes

-   [#3477](https://github.com/Khan/perseus/pull/3477) [`4827549d92`](https://github.com/Khan/perseus/commit/4827549d921c6c7d44931495758c3fe2edac7b65) Thanks [@catandthemachines](https://github.com/catandthemachines)! - [Image] Downgrade linter severity for markdown images.

## 4.9.2

### Patch Changes

-   Updated dependencies [[`a72f7db4a3`](https://github.com/Khan/perseus/commit/a72f7db4a3ea9eb7c5fa38f67a667a77514c2f79), [`9099a40a4e`](https://github.com/Khan/perseus/commit/9099a40a4e101f6fe3fa51771409577bbe7161de)]:
    -   @khanacademy/perseus-core@24.1.0
    -   @khanacademy/kmath@2.4.0

## 4.9.1

### Patch Changes

-   [#3419](https://github.com/Khan/perseus/pull/3419) [`2d8df47440`](https://github.com/Khan/perseus/commit/2d8df474405e7d1bfe00d35affba06f17ebac9ce) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - changes return types of linter functions to not be readonly array; exports linterwarningitem

-   Updated dependencies [[`6267d162b4`](https://github.com/Khan/perseus/commit/6267d162b45244628df7f40cb2fa0532a8d40b7d), [`669ed4e6b1`](https://github.com/Khan/perseus/commit/669ed4e6b13729373678964b341df2427f038085)]:
    -   @khanacademy/perseus-core@24.0.0
    -   @khanacademy/kmath@2.3.1

## 4.9.0

### Minor Changes

-   [#3381](https://github.com/Khan/perseus/pull/3381) [`f18c0d9b6f`](https://github.com/Khan/perseus/commit/f18c0d9b6fabaca207aebbee8e82053aa0251ad4) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Adds new linters for parsed objects

*   [#3395](https://github.com/Khan/perseus/pull/3395) [`97223334ea`](https://github.com/Khan/perseus/commit/97223334ea25199bb0f7ed21ed66ed6b710c550c) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Implementation of Editor support for Exponential Graph

### Patch Changes

-   [#3396](https://github.com/Khan/perseus/pull/3396) [`35fa9133db`](https://github.com/Khan/perseus/commit/35fa9133db344d2f291b483e82744171218c570b) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Add a linter warning for images with no size

-   Updated dependencies [[`54db3fd4bd`](https://github.com/Khan/perseus/commit/54db3fd4bd1d43b3d06a7ab82c0cae8a075255fe), [`ae0538d0a7`](https://github.com/Khan/perseus/commit/ae0538d0a7c20f854d7084e72cf95f0bf37ca438), [`005e13d784`](https://github.com/Khan/perseus/commit/005e13d784ff62573f7128febbbc38bcb39608e5), [`d99f1c0259`](https://github.com/Khan/perseus/commit/d99f1c0259ef916ea3187a3f8ef0c73d017eaed3), [`b1557c2a73`](https://github.com/Khan/perseus/commit/b1557c2a73f7e8d1910d01ba9c6b9a4dd5b04b0b), [`dde985f3b5`](https://github.com/Khan/perseus/commit/dde985f3b56e3b8647f56006e0fe9624e8a5b7d0), [`8aa0a77886`](https://github.com/Khan/perseus/commit/8aa0a7788611d2b55f10d5eb868735805dd07603)]:
    -   @khanacademy/perseus-core@23.7.0
    -   @khanacademy/kmath@2.3.0

## 4.8.7

### Patch Changes

-   [#3339](https://github.com/Khan/perseus/pull/3339) [`55267b7fc8`](https://github.com/Khan/perseus/commit/55267b7fc816cc48695931f1994852198e6c8229) Thanks [@Myranae](https://github.com/Myranae)! - Upgrade pnpm from 10.22.0 to 10.32.1.

-   Updated dependencies [[`55267b7fc8`](https://github.com/Khan/perseus/commit/55267b7fc816cc48695931f1994852198e6c8229)]:
    -   @khanacademy/kas@2.2.1
    -   @khanacademy/kmath@2.2.39
    -   @khanacademy/perseus-core@23.6.1
    -   @khanacademy/perseus-utils@2.1.5
    -   @khanacademy/pure-markdown@2.2.7

## 4.8.6

### Patch Changes

-   Updated dependencies [[`21c516936a`](https://github.com/Khan/perseus/commit/21c516936a927a1fba1e29c12b54547ad7b5e85a), [`3289699e70`](https://github.com/Khan/perseus/commit/3289699e70f33bb2c27c6b2f6109c678c40e157c)]:
    -   @khanacademy/kas@2.2.0
    -   @khanacademy/perseus-core@23.6.0
    -   @khanacademy/kmath@2.2.38

## 4.8.5

### Patch Changes

-   Updated dependencies [[`75d06c5a69`](https://github.com/Khan/perseus/commit/75d06c5a69d70d9783df34f26d5d5575f0068602), [`a325571174`](https://github.com/Khan/perseus/commit/a325571174c4421963a17411930d18014851dba0)]:
    -   @khanacademy/perseus-core@23.5.0
    -   @khanacademy/kmath@2.2.37

## 4.8.4

### Patch Changes

-   Updated dependencies [[`1ed915b32b`](https://github.com/Khan/perseus/commit/1ed915b32b279518d35de9517ed33b497ebc5468)]:
    -   @khanacademy/perseus-core@23.4.0
    -   @khanacademy/kmath@2.2.36

## 4.8.3

### Patch Changes

-   [#3305](https://github.com/Khan/perseus/pull/3305) [`810a8d419c`](https://github.com/Khan/perseus/commit/810a8d419ca937a5682753f548fcbebbfa368479) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (a11y) | Update alt text limit to 125 characters

-   Updated dependencies [[`83402a8bf5`](https://github.com/Khan/perseus/commit/83402a8bf5e89153e7681ea03adb77b50e6c8975)]:
    -   @khanacademy/perseus-core@23.3.0
    -   @khanacademy/kmath@2.2.35

## 4.8.2

### Patch Changes

-   [#3285](https://github.com/Khan/perseus/pull/3285) [`b2ffc7be66`](https://github.com/Khan/perseus/commit/b2ffc7be66e17decbea43f958dc979b9e19bbcc2) Thanks [@benchristel](https://github.com/benchristel)! - Internal: improve type safety.

*   [#3289](https://github.com/Khan/perseus/pull/3289) [`3470a01283`](https://github.com/Khan/perseus/commit/3470a0128332c5e550bab2478f960f3d293bb016) Thanks [@benchristel](https://github.com/benchristel)! - Internal: replace a use of `any` with a real type.

-   [#3286](https://github.com/Khan/perseus/pull/3286) [`368ba4d699`](https://github.com/Khan/perseus/commit/368ba4d6999924f4e47e70f603724d88f5fba3ae) Thanks [@benchristel](https://github.com/benchristel)! - Internal: fix TypeScript suppressions.

-   Updated dependencies [[`d2a99133a2`](https://github.com/Khan/perseus/commit/d2a99133a2c049a2e6cff2bc686ac865798fbc1a), [`54e9348cd9`](https://github.com/Khan/perseus/commit/54e9348cd9146354a97619b9009b2098c1d50237), [`26d50e95ec`](https://github.com/Khan/perseus/commit/26d50e95ec10cea5ab67d0836162f6dc77d620b8), [`7eb47d9613`](https://github.com/Khan/perseus/commit/7eb47d9613dbf474be38aff01667ca82ce6ab7b5), [`585522ca24`](https://github.com/Khan/perseus/commit/585522ca241ee4aa41556df821cfb93f0baef2af), [`3fe7442a33`](https://github.com/Khan/perseus/commit/3fe7442a3378cf59563ab49a6c1ea4cb3aee5ff6)]:
    -   @khanacademy/perseus-core@23.2.0
    -   @khanacademy/kas@2.1.8
    -   @khanacademy/kmath@2.2.34

## 4.8.1

### Patch Changes

-   [#3267](https://github.com/Khan/perseus/pull/3267) [`46e100430a`](https://github.com/Khan/perseus/commit/46e100430a3f2519df7549d6c68f9f6176702d9c) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Make image-markdown linter rule an error instead of a warning

-   Updated dependencies [[`0ea9b7fe1c`](https://github.com/Khan/perseus/commit/0ea9b7fe1c802c1a987fcc46e872de9c9621a373), [`876dd96e74`](https://github.com/Khan/perseus/commit/876dd96e74f92a4cc895bfd79510ac7175e189fe), [`7023b4dae0`](https://github.com/Khan/perseus/commit/7023b4dae02a49a146f8ef645b87c3d1008c41ee), [`8cc27db79a`](https://github.com/Khan/perseus/commit/8cc27db79add9e108959f7f8872ac57b9f29edf1)]:
    -   @khanacademy/perseus-core@23.1.0
    -   @khanacademy/kmath@2.2.33

## 4.8.0

### Minor Changes

-   [#3248](https://github.com/Khan/perseus/pull/3248) [`1cd9b4d66a`](https://github.com/Khan/perseus/commit/1cd9b4d66a839acc99f377ee6081530ed920d4e9) Thanks [@nishasy](https://github.com/nishasy)! - Export LinterWarning type

## 4.7.2

### Patch Changes

-   [#3238](https://github.com/Khan/perseus/pull/3238) [`53938664e9`](https://github.com/Khan/perseus/commit/53938664e98915af4b970b3d2c07d80bc25e940e) Thanks [@benchristel](https://github.com/benchristel)! - Internal: remove unnecessary escaping in regular expressions.

-   Updated dependencies [[`10d2e0850e`](https://github.com/Khan/perseus/commit/10d2e0850e1e84540ddb6868c82f98092bd606e7)]:
    -   @khanacademy/perseus-core@23.0.2
    -   @khanacademy/kmath@2.2.32
    -   @khanacademy/pure-markdown@2.2.6

## 4.7.1

### Patch Changes

-   Updated dependencies [[`748d3bf4e8`](https://github.com/Khan/perseus/commit/748d3bf4e8c641f09479908ddf74be09de3f1e8c), [`d7ffa5cbb6`](https://github.com/Khan/perseus/commit/d7ffa5cbb64e9befc4a014eac041c9faccc82797)]:
    -   @khanacademy/perseus-core@23.0.1
    -   @khanacademy/kmath@2.2.31

## 4.7.0

### Minor Changes

-   [#3214](https://github.com/Khan/perseus/pull/3214) [`3fad723caf`](https://github.com/Khan/perseus/commit/3fad723caf42432d394607093c553fc6fa76b200) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Move @khanacadey/pure-markdown dependency to 'dependencies'

## 4.6.12

### Patch Changes

-   [#2921](https://github.com/Khan/perseus/pull/2921) [`29c3c697fb`](https://github.com/Khan/perseus/commit/29c3c697fb1e90dd16df59cf1e5a7b6adcc8c85f) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Add issues panel warning for long alt text

*   [#3183](https://github.com/Khan/perseus/pull/3183) [`779c55b0c3`](https://github.com/Khan/perseus/commit/779c55b0c36f2bc5cbf83c0603344d831057e65b) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - adds linter to radio editor - triggered when NOTA and another choice are marked as correct

*   Updated dependencies [[`2d57e51583`](https://github.com/Khan/perseus/commit/2d57e515833b78d95c8a53ebce7ef60ce7affd4c), [`ea593fef51`](https://github.com/Khan/perseus/commit/ea593fef511c4ed974c70b77d6b035ebcdce2d9c), [`9cba5197a2`](https://github.com/Khan/perseus/commit/9cba5197a28f6ab0a783c2bb4f57c12590281048)]:
    -   @khanacademy/perseus-core@23.0.0
    -   @khanacademy/kmath@2.2.30

## 4.6.11

### Patch Changes

-   Updated dependencies [[`2500753a99`](https://github.com/Khan/perseus/commit/2500753a99198b0e3966db2b00099061c40c2032), [`201c19d8ac`](https://github.com/Khan/perseus/commit/201c19d8ac0fa70177c967d211005444bb3d32ed)]:
    -   @khanacademy/perseus-core@22.1.0
    -   @khanacademy/kas@2.1.7
    -   @khanacademy/kmath@2.2.29

## 4.6.10

### Patch Changes

-   Updated dependencies [[`47ea66e85a`](https://github.com/Khan/perseus/commit/47ea66e85a5dc4fbe66eea2b125b73008cf14faf), [`800c03e92e`](https://github.com/Khan/perseus/commit/800c03e92e141d3c78486ce477946700ff9ac669)]:
    -   @khanacademy/perseus-core@22.0.0
    -   @khanacademy/kmath@2.2.28

## 4.6.9

### Patch Changes

-   [#3155](https://github.com/Khan/perseus/pull/3155) [`9574a1edc1`](https://github.com/Khan/perseus/commit/9574a1edc1b1d8b4e0eca803f236990932697502) Thanks [@nishasy](https://github.com/nishasy)! - Warn content editors to add the correct keypad for expression widgets with exponents

*   [#3168](https://github.com/Khan/perseus/pull/3168) [`85efea21c3`](https://github.com/Khan/perseus/commit/85efea21c3cf3a1faebd4f1f6add9e87b1076641) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Fix infinite loop in SvgImage component when loading graphie images. This fixes the "Maximum update depth exceeded" error (React error # 185) that was occurring when rendering graphie images (web+graphie:// URLs) in production.

*   Updated dependencies [[`1c7a39281b`](https://github.com/Khan/perseus/commit/1c7a39281be6773e41115f8fd5eaf774d19b626e), [`85efea21c3`](https://github.com/Khan/perseus/commit/85efea21c3cf3a1faebd4f1f6add9e87b1076641)]:
    -   @khanacademy/perseus-core@21.2.1
    -   @khanacademy/kmath@2.2.27

## 4.6.8

### Patch Changes

-   Updated dependencies [[`0e833ec4b5`](https://github.com/Khan/perseus/commit/0e833ec4b5e3f8dd7fdc1e948138c7fc7e250d72)]:
    -   @khanacademy/perseus-core@21.2.0
    -   @khanacademy/kmath@2.2.26

## 4.6.7

### Patch Changes

-   Updated dependencies [[`ad36c9195e`](https://github.com/Khan/perseus/commit/ad36c9195e68031b37e529c3cd1fe81e5c159cfd), [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6), [`12ec59f0fe`](https://github.com/Khan/perseus/commit/12ec59f0fea0055ad1310d1b407994256f0c3897), [`693b63d445`](https://github.com/Khan/perseus/commit/693b63d445d0fa71b9a7cbea79a34d6860dcfef6), [`e8247e65b4`](https://github.com/Khan/perseus/commit/e8247e65b482b24f18f85c6a5ee5fce3afadc383), [`ef79632da5`](https://github.com/Khan/perseus/commit/ef79632da5e595672320e1cd1abeb9661362b7c5)]:
    -   @khanacademy/perseus-core@21.1.0
    -   @khanacademy/kmath@2.2.25

## 4.6.6

### Patch Changes

-   Updated dependencies [[`8f8bcd1c37`](https://github.com/Khan/perseus/commit/8f8bcd1c37c3119d27401ef088ca33d0b1ee7705)]:
    -   @khanacademy/perseus-core@21.0.2
    -   @khanacademy/kmath@2.2.24

## 4.6.5

### Patch Changes

-   Updated dependencies [[`86ecef3f5c`](https://github.com/Khan/perseus/commit/86ecef3f5cf2609dd3522a8b4f125bba086c34a3)]:
    -   @khanacademy/perseus-core@21.0.1
    -   @khanacademy/kmath@2.2.23

## 4.6.4

### Patch Changes

-   Updated dependencies [[`c674007016`](https://github.com/Khan/perseus/commit/c6740070169dedaac85056d6b972ad1f2145bc3c), [`75eb53092c`](https://github.com/Khan/perseus/commit/75eb53092c04c85224ab6d586888a4ed0bf8300f), [`5efb2b5f25`](https://github.com/Khan/perseus/commit/5efb2b5f259994be85af04967371638a4a91bda6)]:
    -   @khanacademy/perseus-core@21.0.0
    -   @khanacademy/kmath@2.2.22

## 4.6.3

### Patch Changes

-   Updated dependencies [[`5027aca0ac`](https://github.com/Khan/perseus/commit/5027aca0ac9cde4a6c00cc4535b1dee819f52dea), [`71908ba4a3`](https://github.com/Khan/perseus/commit/71908ba4a3d4377e3f8a16b537248ade13d7b753), [`2d84e2094c`](https://github.com/Khan/perseus/commit/2d84e2094c2a62047779c37a39a9f03cca24071b), [`5c3578f34f`](https://github.com/Khan/perseus/commit/5c3578f34f4e439c9905a7c9ab265635d9f219a3), [`8425937fa6`](https://github.com/Khan/perseus/commit/8425937fa608a5ea163f2501391d435b5c0f735c), [`de07b91b0e`](https://github.com/Khan/perseus/commit/de07b91b0e36c623709d6a4f35c1869582b49a32)]:
    -   @khanacademy/perseus-core@20.4.1
    -   @khanacademy/kmath@2.2.21

## 4.6.2

### Patch Changes

-   Updated dependencies [[`27ab0dba64`](https://github.com/Khan/perseus/commit/27ab0dba6491476adf0412126392a426a316b266), [`0d1d39b563`](https://github.com/Khan/perseus/commit/0d1d39b563eaba5549d3d732b3fefce7d6697108)]:
    -   @khanacademy/perseus-core@20.4.0
    -   @khanacademy/kmath@2.2.20

## 4.6.1

### Patch Changes

-   [#3069](https://github.com/Khan/perseus/pull/3069) [`c112928d3d`](https://github.com/Khan/perseus/commit/c112928d3d9dd51b03a7a328148ef1d625da2a66) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Upgrade to pnpm@10.22.0

-   Updated dependencies [[`a7bc025971`](https://github.com/Khan/perseus/commit/a7bc025971f3c5548fb5dac80f82afe0c262f102), [`29cd960359`](https://github.com/Khan/perseus/commit/29cd960359660b5eacadf82f54e4a0d78ee6317f), [`889b0b3aff`](https://github.com/Khan/perseus/commit/889b0b3affff534ca5a6d9e067290fa7c4fb684b), [`c112928d3d`](https://github.com/Khan/perseus/commit/c112928d3d9dd51b03a7a328148ef1d625da2a66)]:
    -   @khanacademy/perseus-core@20.3.0
    -   @khanacademy/kas@2.1.6
    -   @khanacademy/kmath@2.2.19
    -   @khanacademy/perseus-utils@2.1.4

## 4.6.0

### Minor Changes

-   [#3053](https://github.com/Khan/perseus/pull/3053) [`c9066e6ac0`](https://github.com/Khan/perseus/commit/c9066e6ac0d30eaae47b9568766751039d734db0) Thanks [@nishasy](https://github.com/nishasy)! - Add Numeric Input widget save warnings to perseus linter

*   [#3060](https://github.com/Khan/perseus/pull/3060) [`bae4cfa6f1`](https://github.com/Khan/perseus/commit/bae4cfa6f10410b2e2b5ea558a56c1231fa4e744) Thanks [@nishasy](https://github.com/nishasy)! - Add Label Image widget save warnings to perseus linter

-   [#3052](https://github.com/Khan/perseus/pull/3052) [`5f01d377f4`](https://github.com/Khan/perseus/commit/5f01d377f4d91e4ec66405aef8ea8cef7f1d4200) Thanks [@nishasy](https://github.com/nishasy)! - Add Matcher widget save warnings to perseus linter

*   [#3058](https://github.com/Khan/perseus/pull/3058) [`58f942cb9c`](https://github.com/Khan/perseus/commit/58f942cb9cfb04638f74c79aad444ccfb6b7ce97) Thanks [@nishasy](https://github.com/nishasy)! - Add Python Program widget save warnings to perseus linter

-   [#3061](https://github.com/Khan/perseus/pull/3061) [`022624f6f6`](https://github.com/Khan/perseus/commit/022624f6f682a18529b0c381746e3b7d8beb77f2) Thanks [@nishasy](https://github.com/nishasy)! - Add Interactive Graph widget save warnings to perseus linter

*   [#3057](https://github.com/Khan/perseus/pull/3057) [`723d2101e7`](https://github.com/Khan/perseus/commit/723d2101e76509d7557d2a4745a9bbc7ecd55cc7) Thanks [@nishasy](https://github.com/nishasy)! - Add Phet Simulation widget save warnings to perseus linter

### Patch Changes

-   [#3006](https://github.com/Khan/perseus/pull/3006) [`01d273fcfb`](https://github.com/Khan/perseus/commit/01d273fcfb00f707412832138952220f66585dfb) Thanks [@Myranae](https://github.com/Myranae)! - Add catalog hash system for dependency tracking

-   Updated dependencies [[`bae4cfa6f1`](https://github.com/Khan/perseus/commit/bae4cfa6f10410b2e2b5ea558a56c1231fa4e744), [`58f942cb9c`](https://github.com/Khan/perseus/commit/58f942cb9cfb04638f74c79aad444ccfb6b7ce97), [`022624f6f6`](https://github.com/Khan/perseus/commit/022624f6f682a18529b0c381746e3b7d8beb77f2), [`01d273fcfb`](https://github.com/Khan/perseus/commit/01d273fcfb00f707412832138952220f66585dfb), [`723d2101e7`](https://github.com/Khan/perseus/commit/723d2101e76509d7557d2a4745a9bbc7ecd55cc7)]:
    -   @khanacademy/perseus-core@20.2.1
    -   @khanacademy/kas@2.1.5
    -   @khanacademy/kmath@2.2.18
    -   @khanacademy/perseus-utils@2.1.3

## 4.5.0

### Minor Changes

-   [#2992](https://github.com/Khan/perseus/pull/2992) [`fc6273b10d`](https://github.com/Khan/perseus/commit/fc6273b10de94819d41880eba9848a0ff50e618a) Thanks [@nishasy](https://github.com/nishasy)! - Add radio and expression save wanrnings to the perseus linter. Add a callback for issues changed to item-editor.tsx.

*   [#3049](https://github.com/Khan/perseus/pull/3049) [`18261c3294`](https://github.com/Khan/perseus/commit/18261c3294bb5f0175e6d44e0c0bb61e75212192) Thanks [@nishasy](https://github.com/nishasy)! - Add Free Response widget save warnings to perseus linter

## 4.4.7

### Patch Changes

-   Updated dependencies [[`9201e1887b`](https://github.com/Khan/perseus/commit/9201e1887bdacdcc8982a114bd903be8d1d9d015), [`099aeff249`](https://github.com/Khan/perseus/commit/099aeff249a3af7b060b9c36f5a2d36488d7ee84)]:
    -   @khanacademy/perseus-core@20.2.0

## 4.4.6

### Patch Changes

-   [#3030](https://github.com/Khan/perseus/pull/3030) [`9a3d65a370`](https://github.com/Khan/perseus/commit/9a3d65a3709f6db4de8f2c4ec3972ebe770a6480) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Re-publish to enable trusted publishing

-   Updated dependencies [[`9a3d65a370`](https://github.com/Khan/perseus/commit/9a3d65a3709f6db4de8f2c4ec3972ebe770a6480), [`8859e97f01`](https://github.com/Khan/perseus/commit/8859e97f0140a18e8924d13f6b18a6d38206dbf2)]:
    -   @khanacademy/perseus-core@20.1.4
    -   @khanacademy/perseus-utils@2.1.2

## 4.4.5

### Patch Changes

-   [#2990](https://github.com/Khan/perseus/pull/2990) [`b843ed6113`](https://github.com/Khan/perseus/commit/b843ed6113bb4feed5c5bc7ff49434eb3b546465) Thanks [@handeyeco](https://github.com/handeyeco)! - Run knip to clean up unused code and exports

-   Updated dependencies [[`b843ed6113`](https://github.com/Khan/perseus/commit/b843ed6113bb4feed5c5bc7ff49434eb3b546465)]:
    -   @khanacademy/perseus-core@20.1.3

## 4.4.4

### Patch Changes

-   Updated dependencies [[`1ddcb6b800`](https://github.com/Khan/perseus/commit/1ddcb6b800ebc19fce4665598f20817200330123)]:
    -   @khanacademy/perseus-core@20.1.2

## 4.4.3

### Patch Changes

-   [#2982](https://github.com/Khan/perseus/pull/2982) [`24d025b7c7`](https://github.com/Khan/perseus/commit/24d025b7c7c472ba68469a761cced16315f7a374) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Include provenance information when publishing to npmjs

*   [#2968](https://github.com/Khan/perseus/pull/2968) [`f5fa5d5203`](https://github.com/Khan/perseus/commit/f5fa5d520333e747ae65a0d3b5bc6bda79b3e7f1) Thanks [@ivyolamit](https://github.com/ivyolamit)! - Update issues panel warning for ImageWidget, decorative images don't need alt text validation

*   Updated dependencies [[`24d025b7c7`](https://github.com/Khan/perseus/commit/24d025b7c7c472ba68469a761cced16315f7a374)]:
    -   @khanacademy/perseus-core@20.1.1
    -   @khanacademy/perseus-utils@2.1.1

## 4.4.2

### Patch Changes

-   Updated dependencies [[`3d5bb1b0b5`](https://github.com/Khan/perseus/commit/3d5bb1b0b5c5cbd2b78974ddf826d93752f5bd66), [`47ba785e06`](https://github.com/Khan/perseus/commit/47ba785e06a85b7592c55da19ffa3656bea710b7)]:
    -   @khanacademy/perseus-core@20.1.0

## 4.4.1

### Patch Changes

-   Updated dependencies [[`b3a751707c`](https://github.com/Khan/perseus/commit/b3a751707c44437875efc16a21b505a7ec7879c6)]:
    -   @khanacademy/perseus-core@20.0.0

## 4.4.0

### Minor Changes

-   [#2939](https://github.com/Khan/perseus/pull/2939) [`18c925f3e0`](https://github.com/Khan/perseus/commit/18c925f3e057dcb0c3f970af5e78a62591c4ce55) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Add a warning in editor if markdown images are detected

### Patch Changes

-   Updated dependencies [[`658b772c88`](https://github.com/Khan/perseus/commit/658b772c88f519b15006962bf5f27b91711e57c6)]:
    -   @khanacademy/perseus-core@19.5.0

## 4.3.10

### Patch Changes

-   [#2927](https://github.com/Khan/perseus/pull/2927) [`e62fd04eb1`](https://github.com/Khan/perseus/commit/e62fd04eb14ddb7fd7ab258ae77b8c995f5f1735) Thanks [@nishasy](https://github.com/nishasy)! - [Image] | (CX) | Remove "math in caption" linter error

## 4.3.9

### Patch Changes

-   Updated dependencies [[`42c456d99e`](https://github.com/Khan/perseus/commit/42c456d99e0002589c088c721f09cbb26ea57b2c)]:
    -   @khanacademy/perseus-core@19.4.0

## 4.3.8

### Patch Changes

-   Updated dependencies [[`4e9b6f012d`](https://github.com/Khan/perseus/commit/4e9b6f012d18bb00a6077c077f49063b11f24cd3), [`55769ff4da`](https://github.com/Khan/perseus/commit/55769ff4da8020e8a9a8bdbbd11d09dc03fc97f8)]:
    -   @khanacademy/perseus-core@19.3.0

## 4.3.7

### Patch Changes

-   Updated dependencies [[`d0eff84625`](https://github.com/Khan/perseus/commit/d0eff846251ca73a881950d88c9ff08ed54ba726)]:
    -   @khanacademy/perseus-core@19.2.0

## 4.3.6

### Patch Changes

-   Updated dependencies [[`8775764175`](https://github.com/Khan/perseus/commit/877576417507a011d3e6a975f0101b3afafc78a6), [`abd72b25fa`](https://github.com/Khan/perseus/commit/abd72b25fae24a2233c9da8de1541fbe86280419)]:
    -   @khanacademy/perseus-core@19.1.0

## 4.3.5

### Patch Changes

-   Updated dependencies [[`e1ab9b541d`](https://github.com/Khan/perseus/commit/e1ab9b541d2558e1c7e95650a06d50035aadc1b7), [`a31ee79a46`](https://github.com/Khan/perseus/commit/a31ee79a46a82ee487d88c145b65f7de60af1059)]:
    -   @khanacademy/perseus-core@19.0.3

## 4.3.4

### Patch Changes

-   Updated dependencies [[`876be8cde6`](https://github.com/Khan/perseus/commit/876be8cde6aa2936612b2e9a60bf20626440b16c)]:
    -   @khanacademy/perseus-core@19.0.2

## 4.3.3

### Patch Changes

-   Updated dependencies [[`655f8994b8`](https://github.com/Khan/perseus/commit/655f8994b869a9eb34c4f9436cfc32bd59916d37)]:
    -   @khanacademy/perseus-core@19.0.1

## 4.3.2

### Patch Changes

-   Updated dependencies [[`b4aef654c1`](https://github.com/Khan/perseus/commit/b4aef654c1844f2d322a37229a209edeff545035), [`59cbb43106`](https://github.com/Khan/perseus/commit/59cbb431069caf66f63672f223da34cf063e7932)]:
    -   @khanacademy/perseus-core@19.0.0

## 4.3.1

### Patch Changes

-   Updated dependencies [[`245de4eba5`](https://github.com/Khan/perseus/commit/245de4eba5b1d8e055cf0d8793c3ad18d55aea8f)]:
    -   @khanacademy/perseus-core@18.9.1

## 4.3.0

### Minor Changes

-   [#2799](https://github.com/Khan/perseus/pull/2799) [`8b18b38b31`](https://github.com/Khan/perseus/commit/8b18b38b31866582cb101d29ea3dbfd2dbe756bf) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Changes the output of radio score from boolean array to string array that represent the user's selected choice ids

### Patch Changes

-   Updated dependencies [[`8b18b38b31`](https://github.com/Khan/perseus/commit/8b18b38b31866582cb101d29ea3dbfd2dbe756bf)]:
    -   @khanacademy/perseus-core@18.9.0

## 4.2.5

### Patch Changes

-   Updated dependencies [[`aab0bf4b8b`](https://github.com/Khan/perseus/commit/aab0bf4b8bcb10347f24854403ee27581212df5c), [`9a5605b82c`](https://github.com/Khan/perseus/commit/9a5605b82ca6038f326bf70c6d0959bb2227b754)]:
    -   @khanacademy/perseus-core@18.8.0

## 4.2.4

### Patch Changes

-   Updated dependencies [[`52b2b3ae54`](https://github.com/Khan/perseus/commit/52b2b3ae54953ff6969e8962858d46d025661be8), [`62029ee700`](https://github.com/Khan/perseus/commit/62029ee700db45a646a0addf0e90ff4df73aef3a)]:
    -   @khanacademy/perseus-core@18.7.0

## 4.2.3

### Patch Changes

-   Updated dependencies [[`78f7c512a4`](https://github.com/Khan/perseus/commit/78f7c512a4cd35e2416952fccb480e1821fcef8a), [`a9ff068196`](https://github.com/Khan/perseus/commit/a9ff0681963836fbc70c606eb880e3464e60c03e)]:
    -   @khanacademy/perseus-core@18.6.0

## 4.2.2

### Patch Changes

-   Updated dependencies [[`dde65d357c`](https://github.com/Khan/perseus/commit/dde65d357c5553d3e384079f9b9459302aab8216), [`1bc1464852`](https://github.com/Khan/perseus/commit/1bc14648527864d17640e0818ef6ec38a13f90ab), [`962f89a95f`](https://github.com/Khan/perseus/commit/962f89a95f238b48586da2b566c7b0ad6f40e3de)]:
    -   @khanacademy/perseus-core@18.5.0

## 4.2.1

### Patch Changes

-   Updated dependencies [[`bfe4e50e9`](https://github.com/Khan/perseus/commit/bfe4e50e968e1b34dec685ec81c05d252cd07e49), [`17f57db9c`](https://github.com/Khan/perseus/commit/17f57db9c9cbf3fdaf735c87853d2156de253bd2)]:
    -   @khanacademy/perseus-core@18.4.0

## 4.2.0

### Minor Changes

-   [#2737](https://github.com/Khan/perseus/pull/2737) [`77e095f86`](https://github.com/Khan/perseus/commit/77e095f8660618b9476a50094872821c7a9184e8) Thanks [@SonicScrewdriver](https://github.com/SonicScrewdriver)! - Updating all packages to newest version of wonderblocks

### Patch Changes

-   Updated dependencies [[`77e095f86`](https://github.com/Khan/perseus/commit/77e095f8660618b9476a50094872821c7a9184e8)]:
    -   @khanacademy/perseus-core@18.3.0
    -   @khanacademy/perseus-utils@2.1.0

## 4.1.2

### Patch Changes

-   Updated dependencies [[`0cae7aed9`](https://github.com/Khan/perseus/commit/0cae7aed9ea7dfc3e101f99ae7670aa4b244e436)]:
    -   @khanacademy/perseus-core@18.2.2

## 4.1.1

### Patch Changes

-   Updated dependencies [[`4e12526af`](https://github.com/Khan/perseus/commit/4e12526af77890835f11235385e96e582a985e05), [`08df03da9`](https://github.com/Khan/perseus/commit/08df03da9b0a870635b24aeafb6082d0df4dcd45)]:
    -   @khanacademy/perseus-core@18.2.1

## 4.1.0

### Minor Changes

-   [#2693](https://github.com/Khan/perseus/pull/2693) [`d0d03f8f2`](https://github.com/Khan/perseus/commit/d0d03f8f2ff73384c6f71215e2f6baf20c4fc522) Thanks [@jeanettehead](https://github.com/jeanettehead)! - Remove blockquote content linter rules

### Patch Changes

-   Updated dependencies [[`0431a161f`](https://github.com/Khan/perseus/commit/0431a161f2652fffd785e71cd8dac395119c5ff0), [`6801516e8`](https://github.com/Khan/perseus/commit/6801516e8e6a77b7c65cd759950325d9cdab4438)]:
    -   @khanacademy/perseus-core@18.2.0

## 4.0.13

### Patch Changes

-   Updated dependencies [[`efd57ac72`](https://github.com/Khan/perseus/commit/efd57ac723cb6a6a700422098366d052d6fd887a), [`fbc14c3f1`](https://github.com/Khan/perseus/commit/fbc14c3f1b8fa24dd294d3220780f31a2b094660)]:
    -   @khanacademy/perseus-core@18.1.0

## 4.0.12

### Patch Changes

-   Updated dependencies [[`a4d94900c`](https://github.com/Khan/perseus/commit/a4d94900c360aedfdf3899b866d94aaa8be852b8), [`e67eca0d3`](https://github.com/Khan/perseus/commit/e67eca0d36687bcc5ffa3cd2f67caf169321f184), [`891363ccb`](https://github.com/Khan/perseus/commit/891363ccbde8a645587f6ff3213b33c34ed40764), [`8952a578a`](https://github.com/Khan/perseus/commit/8952a578a4826c35238afb30e64f78584a4f267b)]:
    -   @khanacademy/perseus-core@18.0.0

## 4.0.11

### Patch Changes

-   [#2672](https://github.com/Khan/perseus/pull/2672) [`c44219a98`](https://github.com/Khan/perseus/commit/c44219a98fdbb8128c614419439c83b6cf33f79e) Thanks [@benchristel](https://github.com/benchristel)! - Update peer dependency versions

-   Updated dependencies [[`3aa2b8e85`](https://github.com/Khan/perseus/commit/3aa2b8e850113be50d7da99b5ded55979b2de006), [`c44219a98`](https://github.com/Khan/perseus/commit/c44219a98fdbb8128c614419439c83b6cf33f79e), [`d738f44d5`](https://github.com/Khan/perseus/commit/d738f44d5108831e53045652c04584bad07c19c0), [`da170e42a`](https://github.com/Khan/perseus/commit/da170e42a512c5e071b7af2bb707b6c75778bfdc)]:
    -   @khanacademy/perseus-core@17.0.0

## 4.0.10

### Patch Changes

-   Updated dependencies [[`f15a4cc56`](https://github.com/Khan/perseus/commit/f15a4cc56465ada5d8eb5e5f042064421afaa356), [`f84722b44`](https://github.com/Khan/perseus/commit/f84722b44e45b7e3894b62332525051f930adae9), [`e2ed14e58`](https://github.com/Khan/perseus/commit/e2ed14e587b85afd72b9f25635060f5f3cf3abc5), [`bcf4fd541`](https://github.com/Khan/perseus/commit/bcf4fd5411c7aa8950c775c2a0275575b8731abc), [`f51181adc`](https://github.com/Khan/perseus/commit/f51181adcd9bbe2160c6ccd7d00ed40b53ed9a95), [`21f79b664`](https://github.com/Khan/perseus/commit/21f79b664a411c60c62043db25b6493619ba3dbd), [`3a3f5233b`](https://github.com/Khan/perseus/commit/3a3f5233bf00da47dce9944936eb94b1841a56ed)]:
    -   @khanacademy/perseus-core@16.1.1

## 4.0.9

### Patch Changes

-   Updated dependencies [[`d1299f6f7`](https://github.com/Khan/perseus/commit/d1299f6f7e5e427c442d39e6cadfa78b5326d4b1), [`01cb73bef`](https://github.com/Khan/perseus/commit/01cb73bef9934e36163fa28f315b64b23bd48637)]:
    -   @khanacademy/perseus-core@16.1.0

## 4.0.8

### Patch Changes

-   Updated dependencies [[`fd30e9518`](https://github.com/Khan/perseus/commit/fd30e9518cc88004955fcc3bb8d77b41c18342b8)]:
    -   @khanacademy/perseus-core@16.0.0

## 4.0.7

### Patch Changes

-   Updated dependencies []:
    -   @khanacademy/perseus-core@15.0.1
    -   @khanacademy/perseus-utils@2.0.5

## 4.0.6

### Patch Changes

-   Updated dependencies [[`0e535feb7`](https://github.com/Khan/perseus/commit/0e535feb76f753db3f7cda1c753d79ca067ca372), [`8be4625c9`](https://github.com/Khan/perseus/commit/8be4625c950e73482aec055e2aed8b102283c950)]:
    -   @khanacademy/perseus-core@15.0.0

## 4.0.5

### Patch Changes

-   [#2624](https://github.com/Khan/perseus/pull/2624) [`7de17a3b1`](https://github.com/Khan/perseus/commit/7de17a3b18698700b4ff2c809e5d39c8625795d6) Thanks [@anakaren-rojas](https://github.com/anakaren-rojas)! - Sync dev dependencies with frontend

-   Updated dependencies [[`7de17a3b1`](https://github.com/Khan/perseus/commit/7de17a3b18698700b4ff2c809e5d39c8625795d6)]:
    -   @khanacademy/perseus-core@14.1.1
    -   @khanacademy/perseus-utils@2.0.5

## 4.0.4

### Patch Changes

-   Updated dependencies [[`401ab009b`](https://github.com/Khan/perseus/commit/401ab009b1650b5752b4bad77d874eec16ebcec3), [`48fc42775`](https://github.com/Khan/perseus/commit/48fc427750810566f05586550fdc5596e1c79762)]:
    -   @khanacademy/perseus-core@14.1.0

## 4.0.3

### Patch Changes

-   Updated dependencies []:
    -   @khanacademy/perseus-core@14.0.3
    -   @khanacademy/perseus-utils@2.0.4

## 4.0.2

### Patch Changes

-   Updated dependencies [[`a512f3a07`](https://github.com/Khan/perseus/commit/a512f3a0716e1aeaf835c67dcacc5bcb131339a7)]:
    -   @khanacademy/perseus-core@14.0.2

## 4.0.1

### Patch Changes

-   Updated dependencies [[`69d7ff811`](https://github.com/Khan/perseus/commit/69d7ff811503164a50257a6fba2bf83cacd04efb)]:
    -   @khanacademy/perseus-core@14.0.1
    -   @khanacademy/perseus-utils@2.0.4

## 4.0.0

### Major Changes

-   [#2474](https://github.com/Khan/perseus/pull/2474) [`59a2e87a8`](https://github.com/Khan/perseus/commit/59a2e87a83ef08a151552c7922bddfcbf1c73cf2) Thanks [@tatianasnook](https://github.com/tatianasnook)! - Moved checkAccessibilityAndWarn logic into a custom linter rule

### Minor Changes

-   [#2553](https://github.com/Khan/perseus/pull/2553) [`f5d08b79a`](https://github.com/Khan/perseus/commit/f5d08b79aca6d56ba7bdc3d47429c449645f75f9) Thanks [@catandthemachines](https://github.com/catandthemachines)! - Adding partically accessible widget function to interactive graph and label image.

### Patch Changes

-   Updated dependencies [[`f5d08b79a`](https://github.com/Khan/perseus/commit/f5d08b79aca6d56ba7bdc3d47429c449645f75f9), [`cea05d9e6`](https://github.com/Khan/perseus/commit/cea05d9e6c629db6c14ed43dba085e215d006a1e), [`e60f6ac50`](https://github.com/Khan/perseus/commit/e60f6ac50a28d0664bfc211c9c655651719e3309), [`75f1d1f53`](https://github.com/Khan/perseus/commit/75f1d1f53fe173f9275a213376c2497b5762ce0a), [`0eba51c67`](https://github.com/Khan/perseus/commit/0eba51c67e1e67a11e425cb772194a44857eae0f), [`59a2e87a8`](https://github.com/Khan/perseus/commit/59a2e87a83ef08a151552c7922bddfcbf1c73cf2), [`ab2861d83`](https://github.com/Khan/perseus/commit/ab2861d8335e7ef1800dd5c6754616192b53073b), [`cec57bbc6`](https://github.com/Khan/perseus/commit/cec57bbc6cf32cdce5a6b764b7399f69f87b4a89)]:
    -   @khanacademy/perseus-core@14.0.0

## 3.0.12

### Patch Changes

-   Updated dependencies [[`404bde44d`](https://github.com/Khan/perseus/commit/404bde44dc6f8b6d5cbc8593c10b47f5f65d7eeb), [`d4720c470`](https://github.com/Khan/perseus/commit/d4720c4706888c922e3111c11f121a730d592aaf), [`35e4d13d9`](https://github.com/Khan/perseus/commit/35e4d13d9f6e49996e149950024a87f1601c2e43), [`6bc9cc667`](https://github.com/Khan/perseus/commit/6bc9cc667c5bf2e48bfc5d036f11ba2285730839), [`843d66257`](https://github.com/Khan/perseus/commit/843d66257ceb32b7c3d3eea4dea47dfda58e7945), [`074775b1f`](https://github.com/Khan/perseus/commit/074775b1ff0dc830a3d66030a14b776b0f631003)]:
    -   @khanacademy/perseus-core@13.0.0

## 3.0.11

### Patch Changes

-   [#2519](https://github.com/Khan/perseus/pull/2519) [`cf71982e0`](https://github.com/Khan/perseus/commit/cf71982e0fe9f831456d760fc4e98b1e93748c4f) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updating wonderblock dependencies.

-   Updated dependencies [[`03669d385`](https://github.com/Khan/perseus/commit/03669d385548e1d7ffde28c2210f637cf2b2d16f), [`52ec0bfcb`](https://github.com/Khan/perseus/commit/52ec0bfcbb71242c7a0a0ab34c7da0e9db77ed21), [`d1b6d9a3c`](https://github.com/Khan/perseus/commit/d1b6d9a3cab145267256e3d4acc373361957ffe0), [`86ac76f79`](https://github.com/Khan/perseus/commit/86ac76f79c2fd4ee8b822393f89a064af92c0339), [`6b747d140`](https://github.com/Khan/perseus/commit/6b747d1402cd62d9c59b2fc6f2371ec0a453a63d), [`efb99e901`](https://github.com/Khan/perseus/commit/efb99e9016418875a3b3713c8077a9465a5b41c6), [`3ec658e38`](https://github.com/Khan/perseus/commit/3ec658e387d2f2193f8151a9d4cb285e85f13202), [`3e162e616`](https://github.com/Khan/perseus/commit/3e162e6168960ff1a1c63ec0e982422a113cbe31), [`0913e9397`](https://github.com/Khan/perseus/commit/0913e93973394270a474388f4c1e7c795027b015), [`dc864aca8`](https://github.com/Khan/perseus/commit/dc864aca8ebf3bb442b1519f67d1a095d9f89243), [`8ece223ef`](https://github.com/Khan/perseus/commit/8ece223ef58ce23ccd244b6fb717193019e2c5d0), [`cf71982e0`](https://github.com/Khan/perseus/commit/cf71982e0fe9f831456d760fc4e98b1e93748c4f), [`239be3f6c`](https://github.com/Khan/perseus/commit/239be3f6ccbbb89f52acf313bb4afbe359c1cee5), [`0d46a8599`](https://github.com/Khan/perseus/commit/0d46a85999557ca17daad67cb1663fe88a33a3ae), [`1c49ad243`](https://github.com/Khan/perseus/commit/1c49ad243756b4519c57603c9d098cbfe18baa15)]:
    -   @khanacademy/perseus-core@12.1.0
    -   @khanacademy/perseus-utils@2.0.4

## 3.0.10

### Patch Changes

-   Updated dependencies [[`25b24e04c`](https://github.com/Khan/perseus/commit/25b24e04c992b3993315a7af6b330b3aef2e8698), [`2f6d2d042`](https://github.com/Khan/perseus/commit/2f6d2d0424940fd54e6ba4970f6f70bee38935f8), [`fc4e00e75`](https://github.com/Khan/perseus/commit/fc4e00e75e7633f396245dd08126023f255676ed), [`15025d441`](https://github.com/Khan/perseus/commit/15025d4412617a83c4cdf553be7e6aff9f3101ab), [`8f3a7c5b4`](https://github.com/Khan/perseus/commit/8f3a7c5b4a2c57f5b0e55f2804980e77418e37e8), [`6b3bc5c51`](https://github.com/Khan/perseus/commit/6b3bc5c51f6024442469753a68f36d2b8b8885bd), [`89d7c5a2f`](https://github.com/Khan/perseus/commit/89d7c5a2ff3bfc30a9fbaf5b470330952dac0702), [`68de23d36`](https://github.com/Khan/perseus/commit/68de23d361b369a9b437f2908f06013e46c07fd7), [`3cb963b9f`](https://github.com/Khan/perseus/commit/3cb963b9f786f97ace092318fd14fd677ceb9f2f)]:
    -   @khanacademy/perseus-core@12.0.0

## 3.0.9

### Patch Changes

-   [#2472](https://github.com/Khan/perseus/pull/2472) [`3389e0611`](https://github.com/Khan/perseus/commit/3389e06111b2c801fba6c34ed4e5bdc747ef1ed1) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Remove eslint-plugin-functional linter

-   Updated dependencies [[`536de9b97`](https://github.com/Khan/perseus/commit/536de9b973a72841c1e7db9398510781bf2deea4), [`b5f1af8fc`](https://github.com/Khan/perseus/commit/b5f1af8fc66ae0be2b2aa89ffe4f47c87b050309), [`4fae24098`](https://github.com/Khan/perseus/commit/4fae24098a0aa73f1ad6b3f0545381c199c9df25), [`6e3991082`](https://github.com/Khan/perseus/commit/6e3991082cf41d6dcf397adcc288a966091a9569), [`3389e0611`](https://github.com/Khan/perseus/commit/3389e06111b2c801fba6c34ed4e5bdc747ef1ed1), [`7611266b8`](https://github.com/Khan/perseus/commit/7611266b853b68fee3e13a4ea28c2dcfb97b3d1e), [`077d2d60e`](https://github.com/Khan/perseus/commit/077d2d60e96ef77e7cae87cf0244b5c5f073e534)]:
    -   @khanacademy/perseus-core@11.0.0
    -   @khanacademy/perseus-utils@2.0.3

## 3.0.8

### Patch Changes

-   Updated dependencies [[`a87ba4e37`](https://github.com/Khan/perseus/commit/a87ba4e3762bd8b5d670a6320f3d8190f2e0da29)]:
    -   @khanacademy/perseus-core@10.1.0

## 3.0.7

### Patch Changes

-   [#2414](https://github.com/Khan/perseus/pull/2414) [`e7807485e`](https://github.com/Khan/perseus/commit/e7807485e0d33621efa4468933e6c77ce9a53def) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Fix dependencies so that the package correctly depends on all of the packages it uses

*   [#2438](https://github.com/Khan/perseus/pull/2438) [`3f32593c9`](https://github.com/Khan/perseus/commit/3f32593c9dd46140b4d8891d50e34f97e751783f) Thanks [@benchristel](https://github.com/benchristel)! - Internal: Add a linter to prevent accidental mutation of object and array values

*   Updated dependencies [[`a2701f002`](https://github.com/Khan/perseus/commit/a2701f00214499cc7ab7730407f70e957d1adf7b), [`558cc1cc6`](https://github.com/Khan/perseus/commit/558cc1cc6ad468ba6538648c57d47df5704e6858), [`79a84d31b`](https://github.com/Khan/perseus/commit/79a84d31b54289ea69454db7f857896330c1c5d8), [`ca4df1cf8`](https://github.com/Khan/perseus/commit/ca4df1cf8c6c28cfb1d45dc94ec7eee61dfef777), [`4282de2b2`](https://github.com/Khan/perseus/commit/4282de2b214e15a7043ee3786c1df11b346c2e97), [`e7807485e`](https://github.com/Khan/perseus/commit/e7807485e0d33621efa4468933e6c77ce9a53def), [`4184314fe`](https://github.com/Khan/perseus/commit/4184314fe3e1e48ea81429ff78184530d90d31ee), [`1f88cc191`](https://github.com/Khan/perseus/commit/1f88cc1912d9b33b899512ee9052bec10227a4c1), [`22e7de307`](https://github.com/Khan/perseus/commit/22e7de307d3662181890abed0723e463b15fcd5a), [`c27162249`](https://github.com/Khan/perseus/commit/c271622490d64f359b8ff8e2fcafc35229c60832), [`28c395f8e`](https://github.com/Khan/perseus/commit/28c395f8e0a7f9c11b85fd42ce854fcb931a3b89), [`bfa5ce68a`](https://github.com/Khan/perseus/commit/bfa5ce68a2c7854261f3f49822fdc159fca07993), [`b7d3b9eaf`](https://github.com/Khan/perseus/commit/b7d3b9eafd9cfddc46931c4591de36c9097ec6be), [`f1662239e`](https://github.com/Khan/perseus/commit/f1662239e40b0db4fd75823746a7fc37662f7494), [`aa7b1b621`](https://github.com/Khan/perseus/commit/aa7b1b621efd75b54419b21bc998caa2e241097f), [`1b773e2a0`](https://github.com/Khan/perseus/commit/1b773e2a0bff73072515649027066d498d33a931), [`3f32593c9`](https://github.com/Khan/perseus/commit/3f32593c9dd46140b4d8891d50e34f97e751783f)]:
    -   @khanacademy/perseus-core@10.0.0
    -   @khanacademy/perseus-utils@2.0.2

## 3.0.6

### Patch Changes

-   Updated dependencies [[`45635f7ef`](https://github.com/Khan/perseus/commit/45635f7ef91cf8f7a98149b05198c7e628c8ef2d)]:
    -   @khanacademy/perseus-core@9.0.0

## 3.0.5

### Patch Changes

-   Updated dependencies [[`8d63aedb1`](https://github.com/Khan/perseus/commit/8d63aedb1f40dd3afa5213ab4498e9a26592bacf), [`c922913b6`](https://github.com/Khan/perseus/commit/c922913b6289d34bf0fecb7bef96c0a6be45d8e7), [`44eea76df`](https://github.com/Khan/perseus/commit/44eea76df58f89d3e0fa9f101ca1bc4ea93b6188)]:
    -   @khanacademy/perseus-core@8.0.0
    -   @khanacademy/perseus-utils@2.0.1

## 3.0.4

### Patch Changes

-   Updated dependencies [[`1ee46bdef`](https://github.com/Khan/perseus/commit/1ee46bdef3347198d2d2b2ce548708816aa7705f)]:
    -   @khanacademy/perseus-core@7.1.1

## 3.0.3

### Patch Changes

-   Updated dependencies [[`99c215ae4`](https://github.com/Khan/perseus/commit/99c215ae46e2995b6727a4e8f2083bfbb1ef59b3), [`4ac22bdad`](https://github.com/Khan/perseus/commit/4ac22bdadcdad844ed9964485ef727de53c6dfa7), [`5ac42d16c`](https://github.com/Khan/perseus/commit/5ac42d16c86fe062630cdec518a3dbdc109e0f17)]:
    -   @khanacademy/perseus-core@7.1.0

## 3.0.2

### Patch Changes

-   Updated dependencies [[`91ac603f9`](https://github.com/Khan/perseus/commit/91ac603f98289b11458f51eeb77af515daab5dbb), [`3cdf61b09`](https://github.com/Khan/perseus/commit/3cdf61b091393f6728dfdb8a460c6dd2f4909daa)]:
    -   @khanacademy/perseus-core@7.0.2

## 3.0.1

### Patch Changes

-   [#2334](https://github.com/Khan/perseus/pull/2334) [`6c5a0121d`](https://github.com/Khan/perseus/commit/6c5a0121dae2f0452baccc30401888379b5def95) Thanks [@handeyeco](https://github.com/handeyeco)! - Add Eslint rule "@typescript-eslint/no-restricted-imports" to help prevent circular dependencies

-   Updated dependencies [[`6c5a0121d`](https://github.com/Khan/perseus/commit/6c5a0121dae2f0452baccc30401888379b5def95)]:
    -   @khanacademy/perseus-core@7.0.1
    -   @khanacademy/perseus-utils@2.0.1

## 3.0.0

### Major Changes

-   [#2339](https://github.com/Khan/perseus/pull/2339) [`ef5fea555`](https://github.com/Khan/perseus/commit/ef5fea5551230f49af5b31705e84b23493f76883) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Revert move to ESM-only packages (package again ships with CJS and ESM builds)

### Patch Changes

-   Updated dependencies [[`ef5fea555`](https://github.com/Khan/perseus/commit/ef5fea5551230f49af5b31705e84b23493f76883)]:
    -   @khanacademy/perseus-core@7.0.0
    -   @khanacademy/perseus-utils@2.0.0

## 2.0.0

### Major Changes

-   [#2331](https://github.com/Khan/perseus/pull/2331) [`c2e33e522`](https://github.com/Khan/perseus/commit/c2e33e52291d6379799754e27c5d33b02ff4b1fa) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Remove CJS output from package (package is now ESM only)

### Patch Changes

-   Updated dependencies [[`c2e33e522`](https://github.com/Khan/perseus/commit/c2e33e52291d6379799754e27c5d33b02ff4b1fa)]:
    -   @khanacademy/perseus-core@6.0.0
    -   @khanacademy/perseus-utils@1.0.0

## 1.3.7

### Patch Changes

-   [#2322](https://github.com/Khan/perseus/pull/2322) [`4bd882b43`](https://github.com/Khan/perseus/commit/4bd882b43b15d9d3d5ca850f5148eba57c7dca59) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Change how version injection code is shared/bundled

-   Updated dependencies [[`5b6e9df5b`](https://github.com/Khan/perseus/commit/5b6e9df5b6bcacf7646475ff7884415b815f68c5), [`ca06cb806`](https://github.com/Khan/perseus/commit/ca06cb80686b8b414766d9b1d91a48fa4b71994c), [`4bd882b43`](https://github.com/Khan/perseus/commit/4bd882b43b15d9d3d5ca850f5148eba57c7dca59)]:
    -   @khanacademy/perseus-core@5.4.2
    -   @khanacademy/perseus-utils@0.0.2

## 1.3.6

### Patch Changes

-   Updated dependencies [[`1b5f51415`](https://github.com/Khan/perseus/commit/1b5f514159c25fd0eb760cb6d20cab62a813cca4), [`4c0b317c3`](https://github.com/Khan/perseus/commit/4c0b317c357ac06277a58e5d6ae83dc4dfa04189), [`335940746`](https://github.com/Khan/perseus/commit/3359407467fe5d36b4c5600da29c4ce623a2ef28)]:
    -   @khanacademy/perseus-core@5.4.1

## 1.3.5

### Patch Changes

-   Updated dependencies [[`3c8ff9936`](https://github.com/Khan/perseus/commit/3c8ff993615a7224a18250f4a7e96a55ab5c724d)]:
    -   @khanacademy/perseus-core@5.4.0

## 1.3.4

### Patch Changes

-   Updated dependencies [[`48bc498f8`](https://github.com/Khan/perseus/commit/48bc498f88f98e817ea426924cbc0b016e5802b9)]:
    -   @khanacademy/perseus-core@5.3.0

## 1.3.3

### Patch Changes

-   Updated dependencies [[`0d5ab0b2e`](https://github.com/Khan/perseus/commit/0d5ab0b2e5d079b8ac805077a2abad6bc5b2132d), [`fea65eaf1`](https://github.com/Khan/perseus/commit/fea65eaf12918e7e1b1e893bea80549e69313ce2)]:
    -   @khanacademy/perseus-core@5.2.0

## 1.3.2

### Patch Changes

-   Updated dependencies [[`91e30c02c`](https://github.com/Khan/perseus/commit/91e30c02c15ddc7c811b658bdb052172739a690a)]:
    -   @khanacademy/perseus-core@5.1.0

## 1.3.1

### Patch Changes

-   Updated dependencies [[`a0aee41b6`](https://github.com/Khan/perseus/commit/a0aee41b69d4288ef165416cea293100d037ce5f), [`909148cdc`](https://github.com/Khan/perseus/commit/909148cdccabb3f0a2156587ea1e870bae910f8d)]:
    -   @khanacademy/perseus-core@5.0.0

## 1.3.0

### Minor Changes

-   [#2202](https://github.com/Khan/perseus/pull/2202) [`c7f6f63c8`](https://github.com/Khan/perseus/commit/c7f6f63c845566d99dae6df604426e5fb14a7e85) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Tooling:

    -   Switching to `pnpm`.

*   [#2262](https://github.com/Khan/perseus/pull/2262) [`da01542f2`](https://github.com/Khan/perseus/commit/da01542f2f9676f6d99fa930244ab6b21830a2f2) Thanks [@Myranae](https://github.com/Myranae)! - Add linter rule to catch images added to content without a URL

### Patch Changes

-   [#2259](https://github.com/Khan/perseus/pull/2259) [`a90cf7901`](https://github.com/Khan/perseus/commit/a90cf790159fefbee41437f20ac9a403a06f148f) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor change to how each package embeds it's package version in itself (slightly larger bundle size)

-   Updated dependencies [[`90034a875`](https://github.com/Khan/perseus/commit/90034a8754ab735ec84d959916b62a69d39efc2a), [`c7f6f63c8`](https://github.com/Khan/perseus/commit/c7f6f63c845566d99dae6df604426e5fb14a7e85), [`b71154170`](https://github.com/Khan/perseus/commit/b711541701ec10ccb506d0f9cbafac4a1c7c4cc1), [`a90cf7901`](https://github.com/Khan/perseus/commit/a90cf790159fefbee41437f20ac9a403a06f148f), [`56b4ee61b`](https://github.com/Khan/perseus/commit/56b4ee61b064603fdbeb4577851fe142d881e245), [`5de2e740b`](https://github.com/Khan/perseus/commit/5de2e740b35d69fc0059af5dbb74bd894986e124), [`381842745`](https://github.com/Khan/perseus/commit/3818427456a2ffca56481adbdafa01fee40e83c0), [`c0149a1b9`](https://github.com/Khan/perseus/commit/c0149a1b9f9d917f0f9b98dd6d61414e9bb7d895), [`08409c6c9`](https://github.com/Khan/perseus/commit/08409c6c9eea1d19212d332acb056c5ef4971419)]:
    -   @khanacademy/perseus-core@4.0.0

## 1.2.18

### Patch Changes

-   [#2240](https://github.com/Khan/perseus/pull/2240) [`bae77a63c`](https://github.com/Khan/perseus/commit/bae77a63c80c18cdf1f0d6abc631b0dae3b579ba) Thanks [@mark-fitzgerald](https://github.com/mark-fitzgerald)! - [Linter] Remove Math Font Size rule from editor linter

-   Updated dependencies [[`e63f83d0d`](https://github.com/Khan/perseus/commit/e63f83d0d89fd5b8e7aee3ab7248bcb19ec9be8a), [`e187c6b67`](https://github.com/Khan/perseus/commit/e187c6b67cb4d83e42907527acfe6562346e92d8), [`62ed407b8`](https://github.com/Khan/perseus/commit/62ed407b8647472f955467b8ce64261182bb8b59), [`cbd5a6528`](https://github.com/Khan/perseus/commit/cbd5a652818554aa368bcddb0381d4716bc7a8ba)]:
    -   @khanacademy/perseus-core@3.7.0

## 1.2.17

### Patch Changes

-   [#2235](https://github.com/Khan/perseus/pull/2235) [`ab2041897`](https://github.com/Khan/perseus/commit/ab2041897dff393e2e86d4d4a6e5ad278eff17bd) Thanks [@benchristel](https://github.com/benchristel)! - Remove unused code, and export the `ParseFailureDetail` type from `@khanacademy/perseus-core`

-   Updated dependencies [[`f8a4becb0`](https://github.com/Khan/perseus/commit/f8a4becb03c543b034cc47d91d3335078bce76c0), [`ae29e2b2f`](https://github.com/Khan/perseus/commit/ae29e2b2fd3b4ec9533b3a1845d2ca94d05d4ed7), [`ab2041897`](https://github.com/Khan/perseus/commit/ab2041897dff393e2e86d4d4a6e5ad278eff17bd), [`1ade12c18`](https://github.com/Khan/perseus/commit/1ade12c184ba9ef657a7c7d53b81da70fe85de31), [`ce320b496`](https://github.com/Khan/perseus/commit/ce320b496bdc9580c194f878674773b845bb27b3)]:
    -   @khanacademy/perseus-core@3.6.0

## 1.2.16

### Patch Changes

-   Updated dependencies [[`fd606f43d`](https://github.com/Khan/perseus/commit/fd606f43d7687a15d6dc2cabd0e85fc71b5ed878), [`3ba74d173`](https://github.com/Khan/perseus/commit/3ba74d1731ceff13c9794a3aeaf79f1735b5fb86), [`097176a26`](https://github.com/Khan/perseus/commit/097176a26db7b0c80b3be5e6fe469539f65de0ea), [`b3c562ac2`](https://github.com/Khan/perseus/commit/b3c562ac2cc6d02c433bf0587379c09a49080795), [`649e6b16a`](https://github.com/Khan/perseus/commit/649e6b16ab67fad694cde5473bcfb3abb719a57d), [`07779783a`](https://github.com/Khan/perseus/commit/07779783ae0e3a19c0c72e95a8eaa0b58a9cc968), [`cac39013b`](https://github.com/Khan/perseus/commit/cac39013bd59a5ef73f151e1170dec83b463f076), [`163dd67d2`](https://github.com/Khan/perseus/commit/163dd67d2a8e119bc18191816668352e43292da2)]:
    -   @khanacademy/perseus-core@3.5.0

## 1.2.15

### Patch Changes

-   Updated dependencies [[`a21fd908d`](https://github.com/Khan/perseus/commit/a21fd908d705c5b9de56f29af54d726824f5668e), [`af8f5d3ca`](https://github.com/Khan/perseus/commit/af8f5d3cac1f642bb5f0c96a2f536990c277224f), [`a470c799e`](https://github.com/Khan/perseus/commit/a470c799eb53c87e08fb2f829b27e114ca80f63f), [`97e07c8ba`](https://github.com/Khan/perseus/commit/97e07c8baee12a37e471e8292dedbcf0588e2f50), [`dbd496769`](https://github.com/Khan/perseus/commit/dbd496769e210fc4aca33778a567a99ff1654e7e), [`3c4c6bc92`](https://github.com/Khan/perseus/commit/3c4c6bc9207f6f2d65312df1c2bd5bf5246182a2), [`c8e383b46`](https://github.com/Khan/perseus/commit/c8e383b469426182a1392ca6ad2cde21b61e2f40), [`564447af2`](https://github.com/Khan/perseus/commit/564447af2c030143c303c7ec88b055bab324fff1)]:
    -   @khanacademy/perseus-core@3.4.0

## 1.2.14

### Patch Changes

-   Updated dependencies [[`8f8955718`](https://github.com/Khan/perseus/commit/8f89557185f7bed910251520863ed1c8ed3a4410), [`d7bcb14c3`](https://github.com/Khan/perseus/commit/d7bcb14c398059be0be20bea118f9fee1dfc93f6), [`685774f2e`](https://github.com/Khan/perseus/commit/685774f2eae44e4cd5e0d6341a209012cf7e9bcb), [`8a489600e`](https://github.com/Khan/perseus/commit/8a489600e3b0b474da36cc492671879d1372ea46), [`1a75ca628`](https://github.com/Khan/perseus/commit/1a75ca628405dbd9cbe8ee21d7a9039a78327c47), [`459c25074`](https://github.com/Khan/perseus/commit/459c2507472f104f521b5410feaa64402d473a43), [`0df0b1940`](https://github.com/Khan/perseus/commit/0df0b194012627a98708cfcafd1ad5eb76ad91e2), [`dc8118aa1`](https://github.com/Khan/perseus/commit/dc8118aa1e28e77d78a57bc13e50d1954e3f8f69), [`82fa90299`](https://github.com/Khan/perseus/commit/82fa902999d9d79a050fe9acf0031ba886b387fa), [`b4b3a3dbb`](https://github.com/Khan/perseus/commit/b4b3a3dbb5097b1225e9e5acdda254f2f1e66122), [`117e78d03`](https://github.com/Khan/perseus/commit/117e78d03f29304274c1d7cc206743439f94d6ef), [`7a984eba6`](https://github.com/Khan/perseus/commit/7a984eba6f1cec3df314ec245d2176f5db190548), [`f8c9d3574`](https://github.com/Khan/perseus/commit/f8c9d35743d2e8ccf12875ef91498543e2015576), [`1355d6cfc`](https://github.com/Khan/perseus/commit/1355d6cfcbd4cb44de3f05084744dbdefd19def8), [`75f43a8f4`](https://github.com/Khan/perseus/commit/75f43a8f41739df4831e589e0a2724e1c7169312), [`32cc4a45b`](https://github.com/Khan/perseus/commit/32cc4a45bd2df34a0620729ca659a8aec6bcd62a), [`ebf3695b6`](https://github.com/Khan/perseus/commit/ebf3695b69c7526279ef1c999f13b4e24be885be)]:
    -   @khanacademy/perseus-core@3.3.0

## 1.2.13

### Patch Changes

-   Updated dependencies [[`9cabe689a`](https://github.com/Khan/perseus/commit/9cabe689a7aa143f95adf4556bf5c10d654a66ae)]:
    -   @khanacademy/perseus-core@3.2.0

## 1.2.12

### Patch Changes

-   Updated dependencies [[`bbf7f3b1b`](https://github.com/Khan/perseus/commit/bbf7f3b1be657c588270a3b47983c0aecbf84418), [`6cf647729`](https://github.com/Khan/perseus/commit/6cf6477291053d85faac48028b8f038fd0c28930), [`5173c2e43`](https://github.com/Khan/perseus/commit/5173c2e43bf939159f420dcd448b90691d52353b), [`bc3d955b5`](https://github.com/Khan/perseus/commit/bc3d955b57e847a379328fcc7cf276f42e0874dd), [`d2797bb2d`](https://github.com/Khan/perseus/commit/d2797bb2dc51bd80cb03f2c1eeb39286e4dfa45c)]:
    -   @khanacademy/perseus-core@3.1.0

## 1.2.11

### Patch Changes

-   [#2040](https://github.com/Khan/perseus/pull/2040) [`1496a7a93`](https://github.com/Khan/perseus/commit/1496a7a93ef691c8e34da309c10cb77d35627bf3) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Bump versions to fix release

-   Updated dependencies [[`1496a7a93`](https://github.com/Khan/perseus/commit/1496a7a93ef691c8e34da309c10cb77d35627bf3)]:
    -   @khanacademy/perseus-core@3.0.5

## 1.2.10

### Patch Changes

-   [#2037](https://github.com/Khan/perseus/pull/2037) [`b80e7882b`](https://github.com/Khan/perseus/commit/b80e7882bf58f8e71cbf9482585577032c317428) Thanks [@somewhatabstract](https://github.com/somewhatabstract)! - Nothing has changed, but our action requires a changeset per package and I don't know how to do an infrastructure update like this and pass that check

-   Updated dependencies [[`b80e7882b`](https://github.com/Khan/perseus/commit/b80e7882bf58f8e71cbf9482585577032c317428)]:
    -   @khanacademy/perseus-core@3.0.4

## 1.2.9

### Patch Changes

-   [#2028](https://github.com/Khan/perseus/pull/2028) [`762b295ec`](https://github.com/Khan/perseus/commit/762b295eccd7d0dbc344edd271d3300b506adb93) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Forcing release

-   Updated dependencies [[`762b295ec`](https://github.com/Khan/perseus/commit/762b295eccd7d0dbc344edd271d3300b506adb93)]:
    -   @khanacademy/perseus-core@3.0.3

## 1.2.8

### Patch Changes

-   [#2027](https://github.com/Khan/perseus/pull/2027) [`368e222a6`](https://github.com/Khan/perseus/commit/368e222a6577dff38143d1584d6773129e8abbd7) Thanks [@handeyeco](https://github.com/handeyeco)! - Bump all packages to reset releases

-   Updated dependencies [[`368e222a6`](https://github.com/Khan/perseus/commit/368e222a6577dff38143d1584d6773129e8abbd7)]:
    -   @khanacademy/perseus-core@3.0.2

## 1.2.7

### Patch Changes

-   Updated dependencies [[`e21ead80e`](https://github.com/Khan/perseus/commit/e21ead80e7cf467a2003fc145bfa1f65973eb270)]:
    -   @khanacademy/perseus-core@3.0.1

## 1.2.6

### Patch Changes

-   Updated dependencies [[`ea1bf0c2c`](https://github.com/Khan/perseus/commit/ea1bf0c2cfc7ae552d039549950d1973b56f5ca9)]:
    -   @khanacademy/perseus-core@3.0.0

## 1.2.5

### Patch Changes

-   [#1971](https://github.com/Khan/perseus/pull/1971) [`341d316aa`](https://github.com/Khan/perseus/commit/341d316aa8727ebb9e7fde28fc4e2d8779aa3e82) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Move to using optional chaining in a few places to resolve new lint rule violations.

-   Updated dependencies [[`f9906728c`](https://github.com/Khan/perseus/commit/f9906728c1a8f09c91c11d824718b8a06d6a7609), [`341d316aa`](https://github.com/Khan/perseus/commit/341d316aa8727ebb9e7fde28fc4e2d8779aa3e82)]:
    -   @khanacademy/perseus-core@2.0.0

## 1.2.4

### Patch Changes

-   [#1811](https://github.com/Khan/perseus/pull/1811) [`14d0764e4`](https://github.com/Khan/perseus/commit/14d0764e4498dae81921a91e5202291461b52374) Thanks [@benchristel](https://github.com/benchristel)! - Internal: fix types in test for Perseus linter

*   [#1791](https://github.com/Khan/perseus/pull/1791) [`b119147fc`](https://github.com/Khan/perseus/commit/b119147fc042bf71193d61f9cea99b5f3d73b484) Thanks [@handeyeco](https://github.com/handeyeco)! - Check types for import/no-extraneous-dependencies eslint check

*   Updated dependencies [[`b119147fc`](https://github.com/Khan/perseus/commit/b119147fc042bf71193d61f9cea99b5f3d73b484)]:
    -   @khanacademy/perseus-core@1.5.3

## 1.2.3

### Patch Changes

-   [#1778](https://github.com/Khan/perseus/pull/1778) [`8eacf0bda`](https://github.com/Khan/perseus/commit/8eacf0bda557c459be996b8c66a0fd93ad797b39) Thanks [@handeyeco](https://github.com/handeyeco)! - Remove unused dead code

## 1.2.2

### Patch Changes

-   Updated dependencies [[`d4f4e2be1`](https://github.com/Khan/perseus/commit/d4f4e2be1408c4531a146bcd496344a629d90bd1)]:
    -   @khanacademy/perseus-core@1.5.2

## 1.2.1

### Patch Changes

-   Updated dependencies [[`eb733b3ec`](https://github.com/Khan/perseus/commit/eb733b3ec2e3354a0c4647e9993b6f08a1b77e4a)]:
    -   @khanacademy/perseus-core@1.5.1

## 1.2.0

### Minor Changes

-   [#1499](https://github.com/Khan/perseus/pull/1499) [`f5a2cf521`](https://github.com/Khan/perseus/commit/f5a2cf521291180dbbd448adc97700f7c52c8b50) Thanks [@handeyeco](https://github.com/handeyeco)! - Add expression-widget lint rule

### Patch Changes

-   [#1499](https://github.com/Khan/perseus/pull/1499) [`f5a2cf521`](https://github.com/Khan/perseus/commit/f5a2cf521291180dbbd448adc97700f7c52c8b50) Thanks [@handeyeco](https://github.com/handeyeco)! - Cleaning up some types in perseus-linter

## 1.1.0

### Minor Changes

-   [#1511](https://github.com/Khan/perseus/pull/1511) [`7eb7ab165`](https://github.com/Khan/perseus/commit/7eb7ab165e20af37ee10ad38c2bbef8538c79f08) Thanks [@benchristel](https://github.com/benchristel)! - Warn content creators when a static widget appears in a question stem

## 1.0.0

### Major Changes

-   [#1406](https://github.com/Khan/perseus/pull/1406) [`24a72177e`](https://github.com/Khan/perseus/commit/24a72177edfc3471192f0f040918d998c2c6897d) Thanks [@handeyeco](https://github.com/handeyeco)! - No longer lint for profanity

### Patch Changes

-   [#1407](https://github.com/Khan/perseus/pull/1407) [`be7f14153`](https://github.com/Khan/perseus/commit/be7f141536b6ed69bba8a4378a1ddae51fd5307e) Thanks [@handeyeco](https://github.com/handeyeco)! - Updates to README files

*   [#1411](https://github.com/Khan/perseus/pull/1411) [`b0df85a80`](https://github.com/Khan/perseus/commit/b0df85a803444a5de1f74672c5f0f5ccc3aa5617) Thanks [@handeyeco](https://github.com/handeyeco)! - Consolidate PerseusError code and move it into perseus-core (deletes the perseus-error package)

*   Updated dependencies [[`b0df85a80`](https://github.com/Khan/perseus/commit/b0df85a803444a5de1f74672c5f0f5ccc3aa5617)]:
    -   @khanacademy/perseus-core@1.5.0

## 0.4.0

### Minor Changes

-   [#1259](https://github.com/Khan/perseus/pull/1259) [`c07644f63`](https://github.com/Khan/perseus/commit/c07644f63957ada78ba60c9b3ecd7b42e289f67b) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Update all Perseus peer dependencies to match webapp exactly (commit: 2bd290251a8)
    -   prop-types v15.6.1

### Patch Changes

-   Updated dependencies [[`c07644f63`](https://github.com/Khan/perseus/commit/c07644f63957ada78ba60c9b3ecd7b42e289f67b)]:
    -   @khanacademy/perseus-error@0.3.0

## 0.3.12

### Patch Changes

-   Updated dependencies [[`a4ead994`](https://github.com/Khan/perseus/commit/a4ead9940cddc09434b823039ff51b85ecd9e639)]:
    -   @khanacademy/perseus-error@0.2.11

## 0.3.11

### Patch Changes

-   [#971](https://github.com/Khan/perseus/pull/971) [`90ff7a48`](https://github.com/Khan/perseus/commit/90ff7a483b01552a556c7852427e98153cc20417) Thanks [@benchristel](https://github.com/benchristel)! - Remove source files from the distributed NPM package

-   Updated dependencies [[`90ff7a48`](https://github.com/Khan/perseus/commit/90ff7a483b01552a556c7852427e98153cc20417)]:
    -   @khanacademy/perseus-core@1.4.2
    -   @khanacademy/perseus-error@0.2.10

## 0.3.10

### Patch Changes

-   Updated dependencies [[`1f4e17ba`](https://github.com/Khan/perseus/commit/1f4e17ba77e1491523813655af18a70285a25989), [`8857950b`](https://github.com/Khan/perseus/commit/8857950bdeeb6e13bc3766b1c6545289b21cbe2a)]:
    -   @khanacademy/perseus-core@1.4.1
    -   @khanacademy/perseus-error@0.2.9

## 0.3.9

### Patch Changes

-   [#814](https://github.com/Khan/perseus/pull/814) [`105d2060`](https://github.com/Khan/perseus/commit/105d20603d935d35cff237b17f0bfb57ca751e4c) Thanks [@jeremywiebe](https://github.com/jeremywiebe)! - Minor build change to how we provide Typescript type definitions (should be no change to build output).

-   Updated dependencies [[`a91c84fe`](https://github.com/Khan/perseus/commit/a91c84fe53827ff4333220777a9918882b7fe9f0), [`105d2060`](https://github.com/Khan/perseus/commit/105d20603d935d35cff237b17f0bfb57ca751e4c)]:
    -   @khanacademy/perseus-core@1.4.0
    -   @khanacademy/perseus-error@0.2.8

## 0.3.8

### Patch Changes

-   Updated dependencies [[`79403e06`](https://github.com/Khan/perseus/commit/79403e06eedb597d7818d6c858bbba6f51ff3fe1)]:
    -   @khanacademy/perseus-core@1.3.0
    -   @khanacademy/perseus-error@0.2.7

## 0.3.7

### Patch Changes

-   Updated dependencies [[`376eb0e4`](https://github.com/Khan/perseus/commit/376eb0e4aaaa4c7a90fd6107a84bb74d382b077c)]:
    -   @khanacademy/perseus-core@1.2.0
    -   @khanacademy/perseus-error@0.2.6

## 0.3.6

### Patch Changes

-   Updated dependencies [22a9c408]
    -   @khanacademy/perseus-core@1.1.2
    -   @khanacademy/perseus-error@0.2.5

## 0.3.5

### Patch Changes

-   55d4cd00: Print package name and version when loaded in the page
-   Updated dependencies [55d4cd00]
    -   @khanacademy/perseus-core@1.1.1
    -   @khanacademy/perseus-error@0.2.4

## 0.3.4

### Patch Changes

-   388b6506: Convert runLinter doc comment to /\*\* \*/ format so editors pick it up better (VSCode).
-   Updated dependencies [388b6506]
    -   @khanacademy/perseus-error@0.2.3

## 0.3.3

### Patch Changes

-   Updated dependencies [a383823d]
    -   @khanacademy/perseus-error@0.2.2

## 0.3.2

### Patch Changes

-   ce5e6297: Upgrade wonder-blocks deps to package versions without Flow types

## 0.3.1

### Patch Changes

-   1f062e98: Bump all package versions since the build settings have been updated
-   Updated dependencies [1f062e98]
    -   @khanacademy/perseus-error@0.2.1

## 0.3.0

### Minor Changes

-   53fd3768: Migrate source code to TypeScript

### Patch Changes

-   Updated dependencies [53fd3768]
    -   @khanacademy/perseus-error@0.2.0

## 0.2.5

### Patch Changes

-   Updated dependencies [a1b4ab3c]
    -   @khanacademy/perseus-error@0.1.5

## 0.2.4

### Patch Changes

-   Updated dependencies [6a7f36be]
    -   @khanacademy/perseus-error@0.1.4

## 0.2.3

### Patch Changes

-   f567f660: Update the eslint config to look at both the package.json for the package and the one from the root
-   Updated dependencies [f567f660]
    -   @khanacademy/perseus-error@0.1.3

## 0.2.2

### Patch Changes

-   bf180fe1: Fix our use of import/no-extraneous-dependencies
-   Updated dependencies [bf180fe1]
    -   @khanacademy/perseus-error@0.1.2

## 0.2.1

### Patch Changes

-   98d283ff: Fix storybook
-   Updated dependencies [98d283ff]
    -   @khanacademy/perseus-error@0.1.1

## 0.2.0

### Minor Changes

-   2578bd16: Rename NotGorgon to TranslationLinter
-   2578bd16: Rename Gorgon to PerseusLinter

## 0.1.0

### Minor Changes

-   a4f10ace: Move Gorgon, PerseusError, PureMarkdown into their own packages

### Patch Changes

-   Updated dependencies [a4f10ace]
    -   @khanacademy/perseus-error@0.1.0
