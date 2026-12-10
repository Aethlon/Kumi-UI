# Detail Panel

An entity detail card with labelled fields, status, copy actions and a footer.

## When to use

- Use it to inspect one entity: relay, run, file or customer.
- Do not use it for editable forms; use form rows instead.

## Install

```tsx
import { DetailPanel } from "@kumi/ui/detail-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` / `status` | string | - | Header and status badge |
| `icon` | ReactNode | - | Leading glyph slot |
| `fields` | DetailPanelField[] | - | Label/value rows with optional dotmatrix meta |
| `onCopy` | `(value, field) => void` | - | Per-field copy button |
| `primaryActionLabel` / `onPrimary` | string / fn | - | Footer action |
| `secondaryActionLabel` / `onSecondary` | string / fn | - | Footer action |
| `emptyLabel` | string | `No details recorded.` | Empty state copy |

## Accessibility

- The card is named (`aria-label`) and every copy button has a field-specific
  `aria-label` plus a visible focus ring.
- Copy and footer actions grow to 44px touch targets on phones
  (`max-sm:size-11` / `max-sm:h-11`) without changing desktop density.
- Values truncate instead of forcing horizontal overflow.

## Do / Don't

- Do use it to inspect one entity.
- Don't use it for editable forms.
