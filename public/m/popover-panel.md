# Popover Panel

A generic anchored popover shell with a header, body slot and optional footer
actions. Built on the Base UI Popover.

## When to use

- Use it for small anchored utilities: share links, filters, confirmations.
- Do not use it for modal forms or long scrolling documents.

## Install

```tsx
import { PopoverPanel } from "@kumi/ui/popover-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggerLabel` | string | `Open panel` | Trigger button text |
| `title` / `description` | string | - | Header copy |
| `footer` | ReactNode | - | Footer actions slot |
| `align` / `side` | enum | `center` / `bottom` | Anchor placement |
| `open` / `defaultOpen` / `onOpenChange` | boolean / fn | - | Controlled open state |
| `variant` / `size` | enum | `default` / `md` | Wrapper chrome and panel width |

## Accessibility

- The trigger exposes `aria-haspopup="dialog"` and `aria-expanded`; the popup is
  a labelled dialog (falling back to the trigger label when untitled).
- Escape closes and restores focus to the trigger; outside press closes.
- Non-modal: pointer opens keep focus on the trigger, keyboard opens move focus
  into the panel.
- Content is capped to `--available-height` with internal scroll; buttons reach
  44px on phones.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) anchored to the trigger
side, collapsing under `prefers-reduced-motion`.

## Do / Don't

- Do use it for small anchored utilities.
- Don't use it for modal forms or long documents.
