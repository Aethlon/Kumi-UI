# Environment View

A dotmatrix-keyed list of a run's environment variables. Plain values render inline; secrets are masked until explicitly revealed per row, and every row can be copied.

## When to use

- Use it in run detail and sandbox settings to audit what a subagent was given.
- Do not use it for editing env files (use a key-value editor) or for printing secrets in logs.

## Install

```tsx
import { EnvironmentView } from "@kumi/ui/environment-view"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| variables | EnvironmentVariable[] | — | `key`, `value`, optional `secret` and `description` |
| title / subtitle | string | "Environment" | Header copy; subtitle defaults to counts |
| emptyLabel | string | "No environment variables set." | Empty state |
| onCopy | (key, value) => void | — | Fires alongside the best-effort clipboard write |
| variant / size | cva | default / md | Matte card or `quiet` |

## Accessibility

- Masked secrets expose `aria-label="<KEY> value masked"`; reveal toggles use `aria-pressed` and per-key labels.
- Copy feedback is announced via a visually-hidden `aria-live` region and swaps to a check icon.
- Rows and actions ease hover/press states (`--ease-snappy`); the list staggers once on mount, the masked value swaps with a short reveal tween, and the copy/reveal glyphs pop. Icon buttons keep a 44px touch target on phones. Reduced motion is honoured globally.
- The example autoplays a calm preset switch every ~2.8s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Do / Don't

- Do keep secrets masked until a deliberate reveal click.
- Don't mark non-secret config as secret — it trains operators to ignore the badge.
