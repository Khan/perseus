# KAS rewrite

A typed rewrite of KAS, built next to the old implementation in `src/` and
compared against it. It isn't the package entry point yet: switching
`src/index.ts` or any consumer over is a separate, signed-off step (see
`packages/kas/PLAN.md`).

## Design

The rewrite separates data from behavior:

- **The AST** (`ast/nodes.ts`) is a discriminated union of plain objects
  (`{kind: "add", terms, hints}`, `{kind: "pow", base, exp, hints}`, ...).
  Nodes are never mutated; every transform returns a new tree.
- **Pure functions** do all the work, one module per concern, each
  dispatching on `node.kind` with an exhaustive `switch`.
- **The facade** (`api/expr.ts`) is the only place classes live. It keeps
  the old public surface (`new KAS.Mul(...)`, `expr.simplify()`,
  `instanceof KAS.Int`) by wrapping one AST node per instance and
  delegating each method to the functions below. Nothing outside `api/`
  imports it.

Randomness is injected: comparison takes an `Rng` (`() => number`), and the
public `compare` passes `Math.random`. Each named function (`sin`, `coth`,
`ln`, ...) is defined once, in `ast/functions.ts`, and the lexer,
evaluator, printers and code generator all read that table.

## Layout

| Directory | Contents |
| --- | --- |
| `index.ts`, `types.ts` | The public API and its option and result types |
| `api/` | The class facade over the AST |
| `ast/` | Node types, smart constructors (`fold`, `handleDivide`, ...), traversal, hints, constants and the function table |
| `numbers/` | Rational and float arithmetic, GCD, tolerance |
| `parse/` | Hand-written lexer and recursive-descent parser for the old Jison grammar, plus `decimal_separator`/`divide_symbol` preprocessing |
| `print/` | `print`, `tex`/`asTex`, `repr`, and `compile` (the one `new Function`) |
| `evaluate/` | `evaluate`, `partialEvaluate`, `getVars`, `getConsts`, `getUnits` |
| `transform/` | `normalize`, `strip`, `expand`, `factor`, `collect`, `simplify`, `findGCD` |
| `compare/` | Semantic and form comparison of expressions and equations, and the seeded random source |
| `equation/` | `asExpr`, `divideThrough`, `solveLinearEquationForVariable` |
| `units/` | Unit tables (built lazily), and the unit lexer, parser and `unitParse` |
| `__tests__/` | Verbatim copies of the old KAS's tests, run against the rewrite |
| `__testutils__/` | Converters between old and new trees, shared test inputs and helpers |

## Behavior changes

Every intentional difference from the old KAS is an entry in
[`behavior-changes.ts`](./behavior-changes.ts): what changed, why, the
effect on learners and content creators, examples, and a `matches`
predicate that recognizes the difference. The parity tests and the A/B
harness accept a difference from the old KAS only when an entry's
predicate explains it. The registry is the source for release notes and
for the content review list at cutover.

## Testing

- `__tests__/` must pass unedited, except for expectations that a registry
  entry lists, with their old values.
- `*-parity.test.ts`, `parity.test.ts` and `api/expr.test.ts` run shared
  inputs through both implementations and compare every operation.
- `randomized.test.ts` checks properties over random expressions: printing
  round-trips through the parser, simplifying is idempotent, and `print`
  and `eval` match the old KAS.
- `packages/kas/ab-test/` compares both implementations over a content
  export (`pnpm --filter @khanacademy/kas ab-test <content-dir>
  <out-dir>`), and over `data/questions/` in fast mode, which also runs as a
  unit test.
