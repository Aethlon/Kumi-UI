# Context Panel

A shortcuts and help popover grouping keyboard hints by area. Built on the
Base UI Popover.

## When to use

- Use it behind a keyboard/help button to teach shortcuts in context.
- Do not use it as primary navigation; shortcuts only assist.

## Install

```tsx
import { ContextPanel } from "@kumi/ui/context-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggerLabel` / `title` / `description` | string | - | Trigger and panel header |
| `shortcuts` | ContextPanelShortcut[] | Navigate/Act defaults | Rows grouped by `group`, keys split on whitespace |
| `onAction` | `(id, shortcut?) => void` | - | Row and footer activation |
| `footerLabel` | string | `Open help centre` | Footer help button |
| `align` / `side` | enum | `center` / `bottom` | Anchor placement |
| `open` / `defaultOpen` / `onOpenChange` | boolean / fn | - | Controlled open state |

## Accessibility

- The trigger exposes `aria-haspopup="dialog"` and `aria-expanded`; the popup is
  a labelled dialog.
- Rows carry `aria-keyshortcuts` (for example `Control+K`) with the visible
  `<kbd>` hints hidden from assistive tech to avoid duplication.
- Escape closes and restores focus to the trigger; a completed press outside
  closes the popover.
- Non-modal: pointer opens keep focus on the trigger, keyboard opens move focus
  into the popup.
- Groups expose `role="group"` with an accessible name.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) anchored to the trigger
side, 30ms list stagger via `s02-list-in`, collapsing to an instant end state
under `prefers-reduced-motion`.

## Do / Don't

- Do use it behind a keyboard/help button.
- Don't use it as primary navigation.
