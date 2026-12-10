# Detail Panel

An entity detail card with labelled fields, status, copy actions, and a footer.

## When to use

- Use it to inspect one entity: relay, run, file, or customer.
- Do not use it for editable forms; use form rows instead.

## Install

```tsx
import { DetailPanel } from "@kumi/ui/detail-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title / description / status | string | - | Header and status badge |
| icon | ReactNode | - | Leading glyph slot |
| fields | DetailPanelField[] | - | Label/value rows with optional dotmatrix meta |
| onCopy | (value, field) => void | - | Per-field copy button |
| primaryActionLabel / onPrimary | string / fn | - | Footer actions |
| emptyLabel | string | No details recorded. | Empty state copy |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it to inspect one entity: relay, run, file, or customer.
- Don't use it for editable forms; use form rows instead.
