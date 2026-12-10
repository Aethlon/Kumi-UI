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
- Motion is a snappy eased colour tween only, reduced-motion safe.

## Do / Don't

- Do keep secrets masked until a deliberate reveal click.
- Don't mark non-secret config as secret — it trains operators to ignore the badge.
