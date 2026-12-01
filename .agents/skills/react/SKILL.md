---
name: react
description: >
  Idiomatic React rules for Perseus: declarative data flow, lifting shared
  state instead of imperative APIs, deriving values during render, and
  limiting effects and refs. Use whenever writing, changing or reviewing
  React components or hooks.
---

# Idiomatic React

Write modern, idiomatic, declarative React: data flows down as props, changes
flow up through callbacks.

## Rules

- Don't use imperative APIs (`useImperativeHandle`, calling methods on a
  child's ref) for components to talk to each other. When two components need
  the same state, lift it to their nearest common parent and pass it down,
  along with a callback to change it.
- Compute values from props and state during render. Don't copy props into
  state, and don't use `useEffect` to keep one piece of state in sync with
  another.
- Respond to user actions in event handlers, not in effects that watch for
  the state change the action caused.
- To reset a component's state when its input changes, give it a new `key`
  rather than resetting state in an effect.
- Use effects only to sync with systems outside React (subscriptions, timers,
  browser APIs, non-React libraries).
- Use refs only for things React doesn't manage: focusing or measuring DOM
  nodes and handing nodes to non-React libraries. Don't query or mutate the
  DOM React renders (`document.querySelector`, `classList`, `style`).
- Write new components as function components with hooks.

## Exception: the Widget interface

Widgets expose the `Widget` interface (`packages/perseus/src/types.ts`)
through `useImperativeHandle`, because the renderer calls `focus`,
`getPromptJSON` and similar methods on them. Keep that contract, but don't add
methods to it, or create new imperative handles, when props or lifted state
would work.

Existing imperative APIs, including this one, are tech debt: replace them
with declarative alternatives as we pay that debt down, but don't refactor
them unless the task calls for it.
