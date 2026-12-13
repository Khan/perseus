# wonderblocks-rn (copied from Khan/mobile)

The React Native Wonder Blocks components of the Khan Academy app, copied
from `app/src/wonderblocks-rn` in Khan/mobile, branch `next`, commit
`a917f20` (2026-12-12), with their icon and spinner images (in
`native/perseus-native/assets/images`).

Only the tokens and the components that suit Perseus content were copied:
`core` (colours with light and dark themes, spacing, type scale, shadows),
Button, IconButton, Touchable, Icon, Spinner and Banner. Card, Cell,
FloatingPillButton, ItemAvatar, ProgressBar and the layout hooks weren't.

The files are kept as they are upstream, outside lint and Prettier, so they
can be compared with the app's. Changes, each marked "Perseus Native
change" where it's in code:

- `shims/` stands in for the app's i18n (English labels, language "en").
- `core/use-theme.ts`: the app reads dark mode from Redux; here the theme
  comes from `ThemeSwitcherContext` alone.
- `core/internal/merge-theme.ts` replaces `mergeTheme` from
  `@khanacademy/wonder-blocks-theming`, which needs React 18 and aphrodite.
- `JSX.` is `React.JSX.` for React 19's types.
- `index.ts` exports only what was copied.
- No require cycles: Banner, Button and Icon import what they need directly
  rather than through `index.ts`, and the `Color` palette moved from
  `core/color.ts` to `core/palette.ts` so `core/internal/color-utils.ts`
  needn't import `color.ts`.

The type scale uses the Lato font family (`Lato-Regular`, `Lato-Bold` and so
on), which the host app must load. Without it, text falls back to the
system font.

This copy is meant to be replaced by a package shared with the mobile app.
