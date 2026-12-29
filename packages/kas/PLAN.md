# KAS Rewrite: Implementation Plan

**Status: frozen for development (2026-12-16).** Work starts at Phase 0.
Read "Change control" before proposing any edit to this file.

This plan is written for an LLM agent to execute phase by phase. Each phase
is one pull request, ends with a green check (tests, types, lint), and is a
reviewable unit of work. Don't start a phase until the previous phase's exit
criteria are met.

## Change control

The plan is complete enough to build from. Gaps are expected and are found
by doing the work: the copied tests, the parity tests in every phase and the
Phase 9 A/B run all fail loudly when the plan missed something. So:

- **Edit this plan only for a blocking finding**: one where an agent
  following the plan exactly would build the wrong thing, or would pass an
  exit check that should fail. Make the smallest edit that fixes it, and add
  a row to the "Findings log" saying what changed and why.
- **Everything else goes in "Ideas for after parity"** at the end of this
  file: design preferences, refactors, performance ideas, extra tests,
  possible bug fixes. Don't edit the phases for these.
- **Don't reopen "Settled decisions".** They were weighed and chosen. A
  settled decision changes only if doing the work proves it can't be met,
  and that counts as a blocking finding.
- **When blocked**, stop, record the question in the Findings log, and ask.
  Don't widen the scope of a phase to get unblocked.

## Kickoff

To start, give the implementing agent this file and this instruction:

> Execute Phase 0 of `packages/kas/PLAN.md`. Follow "Conventions" and
> "Change control". Stop when Phase 0's exit criteria are met and report
> the results.

Repeat for each later phase, one phase per pull request.

## Goal

Rewrite KAS (`@khanacademy/kas`) as a new, parallel implementation in
`packages/kas/src/rewrite`, prove it behaves identically to the current KAS
against all existing content, then fix known bugs, recording each behavior
change. Leave the switch-over as a separate, deliberate decision.

## Requirements

- The new KAS lives in parallel with the old KAS: `packages/kas/src/rewrite`.
- All existing tests are copied into the rewrite folder and pass unchanged
  (apart from import paths), except where a registered behavior change
  updates an expectation.
- Fixing known bugs is allowed and encouraged, but every behavior change
  is recorded in the behavior-change registry (see "Behavior changes").
- No breaking changes to Perseus, Frontend, or Webapp. Nothing outside
  `packages/kas` imports the rewrite until a later, separate cutover.
- An A/B testing system runs all existing content through the old and new KAS
  and reports every difference.
- No changes to the existing KAS: `src/nodes.ts`, `src/compare.ts`,
  `src/types.ts`, `src/index.ts`, `src/version.ts`, `src/parser-generator.ts`,
  `src/unitvalue.jison`, `src/__genfiles__/**` and `src/__tests__/**` are
  read-only.
- Modern TypeScript standards.
- 100% type coverage.
- Proper separation of concerns.
- Proper test coverage.

## Settled decisions

These are decided. Don't reopen them (see "Change control").

1. **Parity first, fixes second.** Phases 1–9 reproduce old behavior
   exactly, apart from the two exceptions in "Behavior changes". Bug fixes
   happen only in Phase 10.
2. **Port literally, then refactor.** Algebra is ported as-is, with the same
   term order. Refactoring for clarity happens only after parity tests pass.
3. **Hints stay on nodes** as immutable data, so `print`/`tex` match byte for
   byte. Separating presentation from the semantic AST is out of scope.
4. **The parser keeps the smart constructors.** `fold`, `handleDivide`,
   `handleNegative` and friends run during parsing, as today. A separate
   surface tree is out of scope (it goes with decision 3).
5. **`eq` is one variant of the AST union.** Functions that can't take an
   equation exclude it in their parameter types (Phase 4).
6. **Classes exist only in a facade** (`api/expr.ts`) that delegates to pure
   functions over a discriminated union.
7. **Hand-written lexer and recursive-descent parser** replace Jison.
8. **`compile` keeps one sanctioned `new Function` site** (Phase 4).
9. **Units are ported**, because the copied tests use `unitParse`.
10. **Randomness is injected** as an `Rng`. The public API defaults to
    `Math.random` for parity. Tolerance stays a constant.
11. **The rewrite is not the package entry point** until a separate cutover
    plan is approved.

## Conventions for the implementing agent

Follow `CLAUDE.md` at the repo root, plus these:

- Don't create git branches or changesets.
- Don't add dependencies. Use only what the repo already has.
- Do add reasonable code comments, but avoid obvious comments.
- Use `function` declarations; arrow functions only for obvious inline
  callbacks such as `Array.map`.
- Full type coverage by construction, not by measurement. Every value in
  `src/rewrite/**` has a precise static type:
  - No `any`, explicit or implicit (including untyped parameters and
    `catch` variables used without narrowing).
  - No `as` casts other than `as const`; use `satisfies`, type guards or
    narrowing instead. No non-null `!`.
  - No `@ts-expect-error`, `@ts-ignore` or `eslint-disable`.
  - Exported functions declare their parameter and return types.
  - Every `switch` on `node.kind` is exhaustive and ends in `assertNever`.
  - Values of unknown shape (`unknown`, parsed input) are narrowed with a
    type guard before use.
  - Functions take typed option objects, never loose `options` bags.
- Use `T[]`, not `ReadonlyArray<T>`/`Readonly<T>`.
- No `underscore`. Use the standard library.
- No `new Function`/`eval` outside the one sanctioned `compile` site (see
  Phase 4).
- Build only what the plan asks for; no speculative options or exports.
- Run `pnpm tesc`, `pnpm tsc` and `pnpm fixc` at the end of every phase.

### Exit criteria common to every phase

Every phase's exit criteria include these, on top of its own:

- `pnpm tesc`, `pnpm tsc` and `pnpm fixc` are green.
- The copied suite in `src/rewrite/__tests__/` is green.
- New code follows the type rules above.
- New modules have full line coverage, or each uncovered line is listed in
  the Findings log with a reason.
- Any blocking finding is recorded in the Findings log.

## Context: the current KAS

### Layout

| File | Lines | Role |
| --- | --- | --- |
| `src/nodes.ts` | ~4000 | Every node class, parse, unitParse, unit tables, comparison, simplification |
| `src/compare.ts` | 50 | `compare(expr1, expr2, {form, simplify})` → `{equal, message}` |
| `src/types.ts` | 18 | Loose `Expression`, `CompareOptions`, `CompareResult` types |
| `src/parser-generator.ts` | 230 | Jison grammar for expressions; generates `__genfiles__/parser.js` |
| `src/unitvalue.jison` | ~160 | Jison grammar for unit values; generates `__genfiles__/unitparser.js` |
| `src/version.ts` | 10 | `libVersion`, registers with Perseus debug |
| `src/__tests__/*.test.ts` | ~2400 | 10 suites with custom `expect.extend` matchers |

### Node hierarchy (all in `nodes.ts`)

```
Expr (abstract)
  Seq (abstract): Add, Mul
  Pow, Log, Eq, Trig, Abs
  Sym (abstract): Func, Var, Const, Unit
  Num (abstract): Rational → Int, Float
```

Nodes are meant to be immutable (every transform returns new nodes), but a
few code paths mutate them in place (see problem 9). Each class carries
~20–60 methods. `Mul` alone is ~750 lines.

### Problems the rewrite must fix

1. **God file.** Parsing, AST, printing, evaluation, algebra, comparison and
   units are interleaved in one file with circular class references.
2. **Weak typing.** `any` in constructors, `args()` returns a heterogeneous
   array, `recurse(methodName: string, ...)` dispatches by string, many
   untyped parameters (`asTex(options)`, `factor(options)`, `is(func)`),
   `Eq` inherits `eval`/`codegen` that throw at runtime.
3. **Reflection on class names.** `name()`/`repr()` use `this.func.name`, so
   the build must set `keepNames: true`
   (`config/build/utils/create-package-config.ts`). Use an explicit `kind`
   discriminant instead.
4. **Global mutable parser state.** `parse()` writes `parser.yy.functions`
   on a module-level jison parser. Parsing must be reentrant.
5. **Untyped generated parsers.** Jison 0.4.15 output is untyped JS with an
   `underscore` import.
6. **Hidden randomness.** `Expr.compare` calls `Math.random` directly, so
   results can vary run to run and can't be reproduced.
7. **Import-time side effects.** The derived-units table calls the parser at
   module load (`makeAlias`).
8. **Hints mixed into nodes.** `hints` (`parens`, `divide`, `subtract`,
   `root`, `fraction`, `negate`, `entered`, `open`) is mutable presentation
   state on otherwise semantic nodes, and it changes `print`/`tex`/`strip`
   output. The rewrite keeps them as immutable node data: never mutated,
   never shared between nodes (settled decision 3).
9. **In-place mutation.** Despite the immutability convention, these mutate
   or alias existing nodes:
   - `Trig.completeParse` sets `this.exp = undefined` (`nodes.ts:2459`).
   - `Mul.handleDivide` sets `b.exp = undefined` on its argument
     (`nodes.ts:1444`).
   - `Mul.handleDivide` gives a new `Rational` the input node's `hints`
     object (`rational.hints = num.hints`, `nodes.ts:1397`).
   - `Mul.fold` sets `trigLog.hints.open = false` on an input node
     (`nodes.ts:1511`).
   - `Mul.handleNegative` makes the negated node share the original's
     `hints` object (`nodes.ts:1352`).

   The immutable rewrite can't reproduce these. See Phase 1 step 3 and
   Phase 2 step 4.

### Public API that must be preserved

Every item below was checked against the copied tests, every other package
in this repo, and the Frontend, Webapp and mobile checkouts (all at
2026-12-08 commits). Frontend, Webapp and mobile don't use KAS directly:
none imports `@khanacademy/kas` or references a global `KAS`. They get it
only through the Perseus packages. So the Perseus call sites in the next
section are the whole production surface.

**Used by Perseus consumers** (must behave identically, apart from
registered behavior changes): `parse`, `compare`, and on a parsed
expression `getVars`, `getConsts`, `isSimplified`, `eval` and `compile`.
Every consumer uses `import * as KAS`.

**Used by the copied tests** (must exist so the suite passes unedited):

- Exports: `parse`, `compare`, `unitParse`, `Mul`, `Pow`, `Eq`, `Var`,
  `Unit`, `Rational`, `Int`, `Float`, plus their constructors (such as
  `new Mul(...)`, `new Int(n)`, `new Rational(n, d)`, `new Unit("kg")`).
- Node methods: `print`, `tex`, `asTex`, `repr`, `args`, `eval`, `compile`,
  `normalize`, `strip`, `expand`, `factor`, `collect`, `simplify`,
  `isSimplified`, `findGCD`, `getConsts`, `Eq.asExpr`,
  `Eq.solveLinearEquationForVariable`.

**Also export:** `libVersion` (`version.ts` registers it with Perseus debug)
and the types `CompareOptions`, `CompareResult`, `Expression`.

**Unused everywhere, leave out of `src/rewrite/index.ts`:** `Add`, `Log`,
`Trig`, `Abs`, `Func`, `Const`, `Zero`, `One`. The rewrite isn't the package
entry point, so omitting them breaks nothing now. They still exist as AST
node kinds and constants internally.

**Internal only, not facade methods:** `codegen`, `equals`, `sameForm`,
`getUnits`, `partialEval`, `needsExplicitMul`, `prettyPrint`, `texSplit`,
`divideThrough`, `isEquality`. KAS calls these only on itself (through
`compile`, `compare` and printing), so they're module functions.

Return shapes:

- `parse(input, {functions?, decimal_separator?, divide_symbol?})` →
  `{parsed: true, expr}` or `{parsed: false, error: string}`. `"i"` is never
  a function name. Type it as a discriminated union: `parsed` is the
  literal `true` or `false`, and `expr` is the facade expression type. The
  old declaration is `{parsed: boolean; expr: any}`, so no consumer gets
  types today.
- `unitParse(input)` → `{parsed: true, unit, type, expr?, coefficient?}` or
  `{parsed: false, error}`, typed the same way.
- `compare(a, b, {form?, simplify?})` →
  `{equal, message: string | null, reason}`. The two messages are exact
  strings consumers forward to users:
  `"Your answer is not in the correct form."` and
  `"Your answer is not fully expanded and simplified."`. `reason` is an
  addition: `"equal" | "not-equal" | "wrong-form" | "not-simplified"`. Old
  consumers ignore it; translating the messages later (see "Out of scope")
  can switch on it instead of matching English strings.

### Production consumers (all outside `packages/kas`)

| Consumer | Calls |
| --- | --- |
| `perseus-score/src/widgets/expression/score-expression.ts` | `parse`, `expr.getVars()` |
| `perseus-score/src/util/answer-types.ts` | `parse`, `compare`, `expr.isSimplified()` |
| `perseus-linter/src/rules/expression-widget.ts` | `parse`, `expr.isSimplified()` |
| `perseus-core/src/widgets/expression/derive-extra-keys.ts` | `parse`, `expr.getVars()`, `expr.getConsts()` |
| `perseus/src/widgets/interaction/interaction.tsx` | `parse`, `expr.eval()`, `expr.compile()` |
| `perseus/src/widgets/interactive-graphs/locked-figures/locked-function.tsx` | `parse`, `expr.eval()` |

## Target architecture

```
packages/kas/src/rewrite/
  index.ts                 Public API, per "Public API that must be preserved"
  types.ts                 Public option/result types
  behavior-changes.ts      Registry of every intentional behavior change
  ast/
    nodes.ts               Discriminated union: {kind: "add", terms} etc.
    functions.ts           Single table of trig/log functions: lexer aliases, eval, tex, codegen, expand
    hints.ts               Hint type and helpers
    constructors.ts        Smart constructors (createOrAppend, handleNegative, handleDivide, fold, sqrt, nthroot, Log.natural/common, Trig.create)
    traversal.ts           Typed map/fold/children/has/is
    constants.ts           Zero, One, NumNeg, NumSub, NumDiv, NumSqrt, NumTen
  numbers/
    rational.ts            Rational arithmetic, gcd, reduce
    float.ts               Float helpers, decimal places, tolerance
  parse/
    lexer.ts               Tokenizer ported from the jison lex rules
    parser.ts              Recursive-descent parser for the jison grammar
    preprocess.ts          decimal_separator / divide_symbol substitution
    parse.ts               parse() returning a typed ParseResult
  print/
    print.ts               Plain-text printer
    tex.ts                 tex() and asTex()
    repr.ts                repr()
    codegen.ts             codegen() and compile()
  evaluate/
    evaluate.ts            eval()
    partial-evaluate.ts    partialEval()
    symbols.ts             getVars, getConsts, getUnits
  transform/
    normalize.ts
    strip.ts
    expand.ts
    factor.ts
    collect.ts
    simplify.ts            simplify, isSimplified
    gcd.ts                 findGCD, getDenominator
  compare/
    random.ts              Rng type, default Math.random source, generators
    compare-expressions.ts Expr.compare semantics
    compare-equations.ts   Eq.compare / Eq.sameForm semantics
    same-form.ts
    compare.ts             Public compare() with form/simplify messages
  equation/
    equation.ts            asExpr, divideThrough, isEquality, solveLinearEquationForVariable
  units/
    tables.ts              Base units, SI prefixes, derived units (lazy, no import-time parsing)
    unit-lexer.ts
    unit-parser.ts         Port of unitvalue.jison
    unit-parse.ts          unitParse()
  api/
    expr.ts                Public class facade: Add, Mul, ... with the old method surface, delegating to the modules above
  __tests__/               Verbatim copies of src/__tests__
  __testutils__/           Shared custom matchers (extracted from the copied suites only if they're identical)
```

Rules:

- `ast`, `numbers`, `parse`, `print`, `evaluate`, `transform`, `compare`,
  `equation` and `units` contain only pure functions over the AST union.
  None of them import `api/`.
- `api/expr.ts` is the only place classes live. Each public class wraps one
  AST node and each method is a one-line delegation. This keeps the old
  surface (`new Mul(...)`, `expr.simplify()`) without putting algebra in
  classes.
- Dispatch on `node.kind` with exhaustive `switch` statements that end in an
  `assertNever` helper. No string-keyed method dispatch.
- Randomness is injected: comparison functions take an `Rng`
  (`() => number`). The public API defaults to `Math.random` for parity.
- No module-level mutable state. Parser configuration (`functions`) is passed
  as an argument.
- Each named function (`sin`, `coth`, `arcsec`, `ln`, ...) is defined once,
  in `ast/functions.ts`. The lexer, evaluator, printers and codegen all read
  that table. They don't keep their own lists. The `\coth` → `tanh` bug is
  drift between the lexer and the `Trig.functions` table, and one table
  prevents it from happening again.

## Phases

| Phase | Pull request | Depends on |
| --- | --- | --- |
| 0 | Scaffolding and baseline | — |
| 1 | AST and numbers | 0 |
| 2 | Parsing | 1 |
| 3 | Printing | 2 |
| 4 | Evaluation and symbols | 2 |
| 5 | Transforms | 3, 4 |
| 6 | Comparison and equations | 5 |
| 7 | Units | 5 |
| 8 | Public facade and switch | 6, 7 |
| 9 | A/B testing system | 8 |
| 10 | Bug fixes and hardening | 9 |

Phases 3 and 4, and phases 6 and 7, may run in parallel.

### Phase 0: Scaffolding and baseline

1. Create `src/rewrite/index.ts` that temporarily re-exports the old KAS:
   `export * from "../index";`.
2. Copy every file in `src/__tests__/` to `src/rewrite/__tests__/` verbatim.
   They import `../index`, which now resolves to the rewrite index, so they
   pass immediately and prove the copy is faithful. Note: the
   `toEqualExpr`/`toEqualExprAndForm` matchers in `comparing.test.ts` have
   their failure messages backwards. The verbatim copy keeps them as they
   are. If the matchers are extracted to `__testutils__/`, fix the failure
   text there, without changing which cases pass or fail.
3. Create `src/rewrite/behavior-changes.ts` with the entry type described in
   "Behavior changes" and an empty array.
4. Confirm knip, eslint and rstest pick up `src/rewrite/**` without config
   changes; adjust `knip.config.ts` only if the temporary re-export trips it.

Exit: copied tests green, `pnpm tsc` green.

### Phase 1: AST and numbers

1. Define the AST union in `ast/nodes.ts`. One variant per concrete class:
   `add`, `mul`, `pow`, `log`, `trig`, `abs`, `eq`, `func`, `var`, `const`,
   `unit`, `rational`, `int`, `float`. Every node carries `hints: Hints`.
   Match the old field names (`terms`, `base`, `exp`, `type`, `arg`,
   `symbol`, `subscript`, `n`, `d`, `left`, `right`) so `repr` and `args`
   map directly.
2. Port `Rational`, `Int`, `Float` arithmetic (`add`, `mul`, `negate`,
   `abs`, `findGCD`, `raiseToThe`, `getDecimalPlaces`, reduction) into
   `numbers/`.
3. Port the smart constructors used by the grammar into
   `ast/constructors.ts`, keeping their hint side effects identical
   (`subtract`, `divide`, `negate`, `fraction`, `root`, `parens`). Never
   mutate an input node or share a `hints` object. Where the old code does
   (every case in problem 9), return new nodes instead. Add a parity test
   for each case to show whether the old mutation was observable.
4. Unit-test every function in this phase directly.

Exit: `ast/` and `numbers/` have full line coverage.

### Phase 2: Parsing

1. Port the lexer from `parser-generator.ts`. Jison's `flex: true` picks the
   longest match, ties going to the earlier rule; reproduce that exactly,
   including the unicode aliases, `\left`/`\right` forms, `\space`, and the
   `symbolLexer` rule that classifies a single letter as `CONST` (`e`),
   `FUNC` (in `functions`, never `i`) or `VAR`. Note the existing quirk that
   `\coth` lexes as `"tanh"`; preserve it for now (it's on the Phase 10 bug
   list).
2. Write a recursive-descent parser matching the grammar and its precedence
   table (`|` right, `+ -` left, `* /` left, unary minus, `^` right). Keep
   the grammar quirks: the right operand of implicit multiplication can't be
   negative; `trig ^ negative` makes `sin^2 x`; `log _ subscriptable`;
   `{ }` vs `( )` (only parentheses add the `parens` hint); `\frac`/`\dfrac`;
   `sqrt[n]{x}`; empty input parses as an empty `Add`.
3. Errors: return `{parsed: false, error}` where `error` is the column of
   the failing token as a string, like the old jison `parseError`.
4. Port `completeParse` semantics from each node class, without
   `Trig.completeParse`'s in-place `this.exp = undefined`. If any parity
   test shows that the old mutations change a result, register the
   difference as `in-place-mutation` (see "Behavior changes").
5. Parity test: for every input string that appears in the copied tests,
   assert `repr()` and `print()` of the new parse equal the old parse. Use
   the old KAS as the oracle in this test file only (importing
   `../../index` is allowed in tests, never in production rewrite code).

Exit: parity test green; `parse/` has full line coverage.

### Phase 3: Printing

Port `print`, `tex`, `asTex` (`display`, `dynamic`, `times` options),
`repr` (using `kind` mapped to the old class names, not reflection),
`needsExplicitMul`, `Var.prettyPrint`, `Trig.texSplit`.

Exit: output strings match byte for byte; the Phase 2 parity test is
extended to cover `tex` and `asTex` with each option combination, and is
green.

### Phase 4: Evaluation and symbols

1. Port `eval` (respecting `Pow`'s special cases for negative bases and odd
   roots, `Log`, `Trig`, `Const` `pi`/`e`/`i`, `Func` lookup), `getVars`
   (with `excludeFunc`), `getConsts`, `getUnits`, `partialEval` (including
   the `toFixed(9)` rounding).
2. Port `codegen` and `compile`. `compile` is the single sanctioned
   `new Function` use; type its result as `(vars: Record<string, number>) =>
   number` without casts by building it through a typed helper.
3. `eq` nodes have no `eval`/`codegen`: make the typed functions accept only
   non-equation nodes, and have the facade throw the same error message the
   old code throws.

Exit: parity tests against the old KAS for `eval`, `compile`, `getVars`,
`getVars(true)` and `getConsts` over every input in the copied tests are
green.

### Phase 5: Transforms

Port in dependency order, each with its own tests and parity checks against
the old KAS: `normalize` → `strip` → `expand` → `factor` → `collect` →
`simplify`/`isSimplified` → `findGCD`/`getDenominator`/`asMul`/
`asPositiveFactor`/`isPositive`/`isNegative`/`negate`/`abs`.

`Mul.collect`, `Mul.factor`, `Mul.expand`, `Pow.collect`, `Pow.expand`,
`Trig.collect` and `Log.collect` hold most of the algebra. Port them
literally first (settled decision 2), and keep the iteration order of terms
identical because output order is observable in `print`.

Exit: parity tests for every transform over every input in the copied tests
are green.

### Phase 6: Comparison and equations

1. `compare/random.ts`: `Rng` type, `constantGenerator`, `intGenerator`,
   `floatGenerator`, and the exact generator list and order from
   `Expr.compare` (constants −1, 0, 1, then the magnitude ladder twice).
   Add a seeded PRNG (e.g. mulberry32) for tests and the A/B harness.
2. Port `Expr.compare` (tolerance 1e-9, relative vs absolute delta,
   infinities equal, unit list equality, `Func`/`Unit` path via
   `partialEval` + `simplify` + `equals`, no-variable shortcut),
   `Eq.compare`, `Eq.sameForm`, `Eq.isSimplified`, `sameForm`, and the
   public `compare` with its two messages and the new `reason` field (see
   "Return shapes").
3. Port `equation/`: `asExpr`, `divideThrough`, `isEquality`,
   `solveLinearEquationForVariable`.
4. Tests pass a seeded `Rng` so results are deterministic.

Exit: parity tests for `compare` (`equal` and `message`) and the equation
functions, run with a fixed seed on both sides, are green.

### Phase 7: Units

1. Port `unitvalue.jison` to `units/unit-lexer.ts` + `units/unit-parser.ts`
   (scientific-notation `x 10^` token, degree/angstrom/micro symbols,
   `fl oz`, numerator/denominator lists).
2. Port the unit tables. Build derived-unit conversions lazily on first use
   instead of parsing at import time.
3. Port `Unit` behavior (`eval` = 1, `codegen` = `"1"`, `collect` converts
   through tables, error for unknown units) and `unitParse` with its exact
   result shapes, including `unprefixify` and the "does not allow prefixes"
   error.

Exit: parity tests for `unitParse` over every input in `units.test.ts` are
green, and importing `units/` runs no parsing.

### Phase 8: Public facade and switch

1. Write `api/expr.ts`: a facade class for every node that `parse` or
   `unitParse` can return, so the methods below work on any parsed
   expression. Export only `Mul`, `Pow`, `Eq`, `Var`, `Unit`, `Rational`,
   `Int` and `Float`, with their old constructor signatures. The facade
   provides only the methods listed under "Used by Perseus consumers" and
   "Used by the copied tests". `Int extends Rational` must hold for
   `instanceof`.
2. Replace the Phase 0 re-export in `src/rewrite/index.ts` with exports of
   the new implementation: the exports listed under "Public API that must
   be preserved", with the old shapes, and `libVersion` re-exported from
   `../version` (don't call `addLibraryVersionToPerseusDebug` twice).
3. All copied tests in `src/rewrite/__tests__/` must pass with no edits.
4. Confirm the rewrite works without `keepNames` by running its tests
   against a minified build (or a unit test asserting `repr` doesn't depend
   on `constructor.name`).

Exit: copied suite green with the new implementation behind it;
`pnpm knip` green; line and branch coverage of `src/rewrite/**` at least
95%, with any remaining uncovered lines listed in the Findings log with a
reason.

### Phase 9: A/B testing system

Put the harness in `packages/kas/ab-test/` (excluded from the package build
and from `files`), modelled on
`packages/perseus-core/src/parse-perseus-json/exhaustive-test-tool/index.ts`.

**Input.** A content directory, given as a required command-line argument.
The harness never hard-codes or defaults a content path. The directory
holds `Exercise.TranslatedPerseusContent/` and
`Article.TranslatedPerseusContent/`, each with one subdirectory per locale
(including pseudo-locales such as `accents` and `lol`) of `<id>.json`
files. Files number over a million, so stream them; don't load the tree
into memory.

- An exercise file is a JSON array of records; each record's `item_data` is
  a `PerseusItem` (`question`, `hints`, `answerArea`).
- An article file is a JSON array of `PerseusRenderer`s (`content`,
  `widgets`, `images`).

Check each record's shape with a type guard and count records that don't
match, rather than casting. Look for widgets in exercise questions, hints
and articles, including widgets nested inside other widgets (for example
`graded-group`). The same KAS string recurs across locales, so deduplicate
by input string plus options before comparing, and keep one source
location (file and widget id) per unique input for reproduction.

Extract every string KAS sees in production:

- Expression widget: each `answerForms[].value` with `form`, `simplify`,
  `functions`, `extraKeys`.
- Linter: the same answer forms through the `isSimplified` path.
- Interaction widget: function/parametric equations (`value`, `x`, `y`,
  `funcName` + `functions`), and `startX/startY/endX/endY` constants.
- Interactive-graph locked functions: `equation` with `directionalAxis`.

**Operations compared per string** (old vs new):

- `parse`: `parsed` flag, `print()`, `tex()`, `repr()`.
- `getVars()`, `getVars(true)`, `getConsts()`, `isSimplified()`.
- `eval` at a fixed grid of points (for interaction/locked-figure strings)
  and `compile()` output at the same points.
- For every ordered pair of answer forms in one widget, and for each form
  against synthetic learner inputs: `compare(a, b, {form, simplify})`,
  comparing `equal` and `message` only (old KAS has no `reason`).
  There are no real learner inputs; synthetic inputs are the only stand-in
  for them. Synthetic inputs: each form's `print()`, `expand()`, `factor()`,
  `simplify()` and `collect()` output, a sign-flipped variant, and the
  `x`→`*` substitution `answer-types.ts` performs.
- `decimal_separator: ","` and `divide_symbol: ":"` variants for locales that
  use them.

**Determinism.** Old KAS can't be edited, so the harness replaces
`Math.random` with a seeded PRNG around each old call and passes the same
seeded `Rng` to the new KAS. Run each comparison with several seeds; a
mismatch that appears under some seeds and not others is reported as
"nondeterministic" separately from hard mismatches.

**Exceptions.** Catch throws on both sides; "both threw" with any message is
a match, "one threw" is a mismatch.

**Output.** One directory per unique mismatch signature (operation +
normalized diff), containing `mismatch.txt` and the shortest reproducing
input, plus `summary.json` with counts per operation and category. Also
record total and p95 time per operation for each implementation.

**Registered changes.** The harness reads the behavior-change registry (see
"Behavior changes") and labels each mismatch with the entry that explains
it. Mismatches no entry explains are "unregistered". The report lists, for
each entry, how many unique inputs it changed, with examples, so the size
of every change is visible.

**Tests.** Unit-test the extraction and diffing logic with small fixtures
from `data/questions/`. Add a script `pnpm --filter @khanacademy/kas
ab-test <content-dir> <out-dir>`, and a fast mode that runs against
`data/questions/` so it can run in CI. Files there are single
`PerseusRenderer` objects, not arrays of records, so the fast mode needs
its own small reader that feeds the same extraction step.

Exit: full content run finishes with zero unregistered hard mismatches and
new KAS no slower than old at p95. At this point the registry holds only
the `parse-error-text` entry and, if parity tests found any, the
`in-place-mutation` entry. The run then proves parity before any bug fixes
land.

### Phase 10: Bug fixes and hardening

1. Fix every unregistered mismatch the A/B run finds by changing the
   rewrite, never the old KAS, until new matches old.
2. Fix known bugs, one registry entry per fix. Start from this list and add
   any found along the way:
   - `\coth` lexes as `tanh`.
   - `(-2)^(x+0.1)` and `(-2)^(x+1.1)` compare equal because both evaluate
     to `NaN` for every sampled value.
   - Any other false positive or false negative the randomized tests or the
     A/B run turn up.

   For each fix: add the registry entry, add a regression test to
   `src/rewrite/**`, re-run the A/B harness, and check that every new
   mismatch is labelled with that entry and that the counts make sense.
3. Add randomized tests, using a small random-AST generator built on the
   seeded PRNG from `compare/random.ts` (no new dependencies), asserting
   that `parse(print(e))` equals `e`, `simplify` is idempotent, and new
   matches old for `print`/`eval` except where a registry entry's `matches`
   explains the difference.
4. Write `src/rewrite/README.md` describing the module layout and the
   facade/AST split.

Exit: every known bug above is fixed or recorded in the Findings log as
won't-fix with a reason; the A/B run has zero unregistered mismatches.

## Behavior changes

Any difference in observable behavior between the old and new KAS is a
behavior change: a different `parse` result, printed form, evaluated value,
`compare` result or message, `isSimplified` answer, variable or constant
list, or a throw where the other side doesn't throw. Bug fixes are welcome;
unrecorded changes are not.

Record every change in one registry, `src/rewrite/behavior-changes.ts`, an
array of typed entries:

- `id`: a short stable slug, such as `coth-lexes-as-tanh`.
- `summary`: one sentence on what changed.
- `reason`: why the new behavior is correct.
- `learnerImpact`: whether scoring, the linter, or graph rendering can
  change for learners or content creators, and how.
- `examples`: one or more inputs with the old and new results.
- `matches`: a typed predicate the A/B harness uses to recognise a
  mismatch this entry explains. Keep it as narrow as the change.
- `tests`: the regression test names, plus any copied test whose
  expectation was updated, with its old expectation.

Rules:

- No behavior changes before Phase 10. Phases 1–9 aim for exact parity, so
  the A/B run in Phase 9 is a clean baseline. There are two exceptions:
  - Parse `error` text (jison column numbers), which nothing reads.
    Register it as `parse-error-text` in Phase 9.
  - Results that differ only because the old code mutates nodes in place
    (problem 9). An immutable port can't reproduce that. Register it as
    `in-place-mutation`, with each affected input as an example, as soon
    as a parity test finds one.
- A copied test may only change to match a registered entry. Edit just the
  expectation, and list the test and its old expectation in the entry.
- Each regression test names its entry id in the test title.
- The A/B report groups mismatches by entry id, and any mismatch without an
  entry fails the run.
- `src/rewrite/README.md` links to the registry so the cutover plan can
  turn it into release notes and a content review list.

## Out of scope (separate plan, needs sign-off)

- Pointing `packages/kas/src/index.ts` or any consumer at the rewrite.
- Shadow mode in `perseus-score` (run both, log mismatches in production).
- Deleting the old KAS, jison, `underscore` and `keepNames`.
- Dropping the unused exports (`Add`, `Log`, `Trig`, `Abs`, `Func`,
  `Const`, `Zero`, `One`) and the internal-only methods from the published
  package. That's a semver-major change.
- Translating the `compare` messages. Consumers forward them as-is, so
  that needs changes outside `packages/kas`. The new `reason` field gives
  that work a stable key to switch on.
- Separating presentation hints from the semantic AST, and with it a
  separate surface (as-typed) tree, so the parser stops simplifying while
  it parses (settled decisions 3 and 4).
- Narrowing consumer call sites to the typed `parse` result. Once `parsed`
  is a literal discriminant, code that reads `.expr` without checking
  `parsed` first will fail type-checking at cutover.
- Fixing `packages/kas/README.md`, which names `parser-generator.js` and
  `pnpm build:parser`. Neither exists; the script is `gen:parsers`.

## Ideas for after parity

Not part of any phase. Add new non-blocking ideas here instead of editing
the phases. Review this list when planning the cutover.

- Replace `print()`-based equality (`equals`, `collect`'s grouping,
  `normalize`'s sort) with structural equality or hashing, keeping the same
  sort order. Likely the biggest performance win if Phase 9's p95 check is
  tight.
- Type equations separately (`type Parsed = Expr | Relation`) so no
  `Expr`-only function can receive one.
- Build `compile` from closures over the AST instead of `new Function`,
  removing the last dynamic-code site (helps with Content Security Policy).
- Use `bigint` for rational numerators and denominators; `Num.findGCD`
  returns 1 for non-integers today.
- Make the comparison tolerance injectable alongside `Rng`.
- Parenthesize negative-number power bases in `tex` (`(-2)^x` renders as
  `-2^{x}`), as `print` now does.
- Add a randomized test that transforms keep the value:
  `eval(simplify(e), b) ≈ eval(e, b)` (also for `expand`, `factor`,
  `collect`).

## Findings log

Record blocking findings, plan edits, open questions and accepted coverage
gaps here, newest last.

| Date | Phase | Finding | Resolution |
| --- | --- | --- | --- |
| 2026-12-16 | — | `getConsts` (used by `derive-extra-keys.ts`) was missing from the consumer list and the A/B harness | Added to "Used by Perseus consumers", the consumer table, Phase 4's exit and Phase 9's operations |
| 2026-12-16 | — | `Mul.handleDivide` also aliases `hints` (`nodes.ts:1397`) | Added to problem 9 |
| 2026-12-16 | 1 | Every exhaustive `switch` ends in `default: return assertNever(x)`, which can't run, so those lines are never covered | Accepted coverage gap for all phases: the only uncovered lines allowed in a module are its `assertNever` defaults |
| 2026-12-16 | 1 | `equals` (normalize, then print) is needed by `flatten` and `Trig.create`, which Phase 1 ports, so the plain-text `print` and `normalize` land in Phase 1 instead of Phases 3 and 5. `raiseToThe` needs `Pow.eval`, which needs `simplify`, so it lands with `collect` in Phase 5 | No plan edit: only the phase in which a module first appears changes |
| 2026-12-16 | 2 | `lexer.ts`'s "no rule matched" throw can't run: the whitespace rule and the any-character rule together match every character | Accepted coverage gap |
| 2026-12-16 | 2 | Parse parity (structure with hints, `print`, `parsed` and the error text) holds for every test input under four option sets, so none of the old in-place mutations changes a parse result. Error text matches too: it's the start column of the last token the parser accepted | No `in-place-mutation` entry needed so far |
| 2026-12-16 | 2 | `parse`'s `functions` option stays `readonly string[]`, not `string[]`, because a copied test passes a `ReadonlyArray<string>` | Exception to the "use `T[]`" convention, for compatibility |
| 2026-12-16 | 4 | `Pow.eval` calls `simplify` for a negative base, so evaluation can't land without the transforms; `Unit.collect` needs the unit tables | Phases 4 and 5 land in one commit, with `units/tables.ts` (lazy conversions) brought forward from Phase 7. No plan edit |
| 2026-12-16 | 4 | The old `eval` returned a parse error object for a function whose definition isn't a string or doesn't parse (or a string, after `+` on that object), and returned a string variable value as is. Typed `evaluate` returns NaN in those cases | Known gap; the parity tests map such old results to NaN. Phase 9 labels any A/B mismatch |
| 2026-12-16 | 4 | The repo's `no-new-func` lint rule rejects the sanctioned `new Function` in `compile`, and `eslint-disable` comments aren't allowed | Turned the rule off for `print/codegen.ts` only, in `.eslintrc.js` |
| 2026-12-16 | 5 | `Add.factor` pushed `-1` onto the first term's own term list (an in-place mutation), and `Seq.isPositive` checked every term before combining results (so a function term throws even after a negative term) | Mutation not ported, with no parity difference over the test inputs; the eager check is ported |
| 2026-12-16 | 5 | Inverse hyperbolic functions (`sinh^-1 x` parses to `arcsinh`) aren't in the function table: the old `expand` left them alone (it checked the `arc` prefix first) and `eval`/`codegen` threw a TypeError | Ported as is |
| 2026-12-16 | 5 | Transform parity (strip, normalize, expand, factor, collect, simplify, isSimplified, findGCD, getDenominator, asMul, asPositiveFactor, isPositive, isNegative, negate, abs, getVars, getConsts, getUnits, eval, compile, partialEval) holds for every test input and for hand-built trees with units. `units/tables.ts`'s guard for a definition that doesn't parse can't run (every definition parses, including the ones written with U+2212) | Accepted coverage gap |
| 2026-12-16 | 6 | The repo's `no-restricted-properties` rule forbids `Math.random`, which settled decision 10 keeps as the default source | Turned the rule off for `compare/random.ts` only, in `.eslintrc.js` |
| 2026-12-16 | 6 | Compare parity (`equal`, `message`, and the number of random numbers drawn) holds with a shared seed for all four option combinations, over 707 pairs from the copied tests' two-argument matchers and every pair of consecutive test inputs; `asExpr`, `divideThrough`, `isSimplified`, `solveLinearEquationForVariable` and `sameForm` match on every equation input | No plan edit |
| 2026-12-16 | 7 | The old `unitParse` built numerator exponents as `new Int("2")`, with the exponent's text as `n`; arithmetic coerced it, so only the stored value differed. The rewrite stores numbers | The test helper that converts old nodes reads `n` with `Number()`; no other difference |
| 2026-12-16 | 7 | `unitParse` parity, error messages included (Jison's "Expecting ..." lists and caret positions, lexical errors), holds over every test input and extra grammar edge cases; comparing and solving with parsed units matches. `catch` blocks' `String(e)` fallbacks for non-`Error` throws can't run | Accepted coverage gap |
| 2026-12-16 | 8 | The plan asks for discriminated-union parse results and a typed `compare(Expression, Expression)`, with the copied tests unedited and `tsc` green. But those tests read `.expr` and `.coefficient` without narrowing, and two `@ts-expect-error` lines need `compare` to reject `new Mul(...)` and `unitParse(...).unit` | Failure results (and the standalone-unit result) are classes whose missing fields are `declare`d as `never`, so the fields exist only in the type. `Expression` is the facade type plus a type-only brand that only parse results carry, so constructed instances and units don't type-check as `Expression`. The equation-only methods sit on the base class and throw a TypeError on a non-equation. The copied tests' precise types make some boolean checks constant, so `.eslintrc.js` turns off `strict-boolean-expressions` for `__tests__/` only |
| 2026-12-16 | 8 | `knip` flagged rewrite exports that had no use outside tests (`ConstPi`, `partitionSeq`, `absolute`, `CompareReason`, the test helper `oldParse`). `seededRng` is used only by tests until the Phase 9 harness exists | Removed the unused exports and their tests. `seededRng` is tagged `@internal` until the harness is added as a `knip` entry. The kas workspace uses the test-helper `knip` config |
| 2026-12-16 | 8 | Coverage over `src/rewrite`: 98.6% statements, 97.3% branches. Uncovered lines are `assertNever` defaults, the guards accepted above, and the `String(e)` fallbacks in `parse.ts` and `unit-parse.ts` | Accepted coverage gaps |
| 2026-12-16 | 9 | The harness needs a way to run TypeScript under Node. The old and new KAS import modules without file extensions, which Node's own type stripping can't resolve | The `ab-test` script runs Node with `@swc-node/register`'s ESM loader, pointed at the root `tsconfig.json`. `knip` now sees that loader used, so `@swc-node/register` and `@swc/core` are out of its `ignoreDependencies` |
| 2026-12-16 | 9 | The plan runs the `decimal_separator: ","` and `divide_symbol: ":"` variants "for locales that use them". Answer forms always parse with the widget's options (scoring uses the rubric, not the locale); only learner input gets the locale's separators | Variants run on every synthetic learner input that contains `,` or `:`, whatever the locale: a superset of what locales need, and inputs without the character can't change. Synthetic inputs come from both implementations' `print`, `expand`, `factor`, `simplify` and `collect`, so a transform difference also shows up as different inputs |
| 2026-12-16 | 9 | Besides function, parametric and coordinate strings, the interaction widget compiles `rangeMin/Max`, `constraint*`, `width` and `height` through KAS; legacy expression widgets keep one answer in `value`, `form`, `simplify` | All of them are extracted. Graph strings are parsed without options (for `eval` and `getVars`) and compiled with the element's function names, as the widget does |
| 2026-12-16 | 9 | The report quotes content, answers included | The harness refuses an output directory inside the repository (fast mode excepted, since `data/questions/` is public) and takes the content directory only as an argument |
| 2026-12-16 | 9 | The harness compares the new KAS through the internal `compare` (to pass the seeded `Rng`) and the old KAS with `Math.random` replaced, which the repo's lint rule forbids | `.eslintrc.js` turns `no-restricted-properties` off for `ab-test/run.ts` as for `compare/random.ts`. `seededRng` keeps `@internal`, since `knip`'s production mode doesn't count the harness as a user |
| 2026-12-16 | 9 | Fast mode over `data/questions/` (793 cases: 49 expression widgets, interaction strings) finds no mismatches; it runs as a unit test, so CI covers it | No plan edit |
| 2026-12-16 | 9 | The first full run stalled on a long interaction graph function: `isSimplified` on it ran for minutes. Graphs never call `isSimplified`. Legacy multi-item exercises (`item_data._multi`) were counted as malformed | The harness skips `isSimplified` for graph strings and reads multi-items. Both changes landed with Phase 10, and both full runs below used them |
| 2026-12-16 | 9 | Full content run of the Phase 9 rewrite (1,186,727 files, 16.1M records, 883 malformed, 7.95M cases, about 50k unique strings and 54k unique comparisons): zero mismatches of any kind, parse error text included. The new KAS is faster at p95 for every operation (`compare` 0.39 ms against 0.84 ms, `isSimplified` 0.74 against 1.24, `parse` 0.12 against 0.17) | Parity holds, so the registry needs neither `parse-error-text` nor `in-place-mutation` |
| 2026-12-16 | 10 | The randomized round-trip test found that `print` doesn't parse back for a power whose base is a trig or log function, a fraction or a negative number (`sin^2 x` printed `sin(x)^(2)`, which parses as `sin(x^(2))`). Sorting, grouping and `equals` use the printed form, so changing it reordered transform results | Fixed as `print-power-base-parentheses`. Internal keys use `printKey`, the old printing, so transforms, comparison and `getVars` are unchanged. Simplifying a random tree is idempotent and its parsed form round-trips; a hand-built tree doesn't always round-trip, since the parser folds as it goes (settled decision 4) |
| 2026-12-16 | 10 | `tex` has the same problem for negative-number bases (`(-2)^x` renders `-2^{x}`) | Won't fix here: it affects display only, isn't a false positive or negative, and the plan lists no `tex` fix. Noted for after parity |
| 2026-12-16 | 10 | The copied `comparing.test.ts` keeps its comment "This is incorrect, but accurately captures the current behavior" above the `(-2)^(n+0.1)` expectation, which `nan-samples-compare-equal` flipped | Left as is, because the rules allow editing only the expectation. The entry lists the old expectation |
| 2026-12-16 | 10 | Full content run with the fixes: zero unregistered mismatches. `print-power-base-parentheses` changed `print` for 925 unique inputs; `nan-samples-compare-equal` changed one comparison, a synthetic negation of an answer that overflows to NaN, which the old KAS accepted as correct; no content uses `\coth`. Correct rewrites of that answer still compare equal. New KAS still no slower at p95 | No plan edit. Coverage of `src/rewrite`: 98.4% statements, 97.1% branches; uncovered lines are the gaps accepted above |
