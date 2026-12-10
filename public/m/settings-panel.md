# Settings Panel

A popover of settings rows with switches for alerts, telemetry and display
options. Built on the Base UI Popover.

## When to use

- Use it for a compact settings popover anchored to a toolbar button.
- Do not use it for multi-step forms or settings that need a Save flow.

## Install

```tsx
import { SettingsPanel } from "@kumi/ui/settings-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggerLabel` / `title` / `description` | string | `Settings` | Trigger and panel header |
| `items` | SettingsPanelItem[] | alerts + telemetry | Seeded switch rows |
| `onItemChange` | `(id, checked, item) => void` | - | Fires on every toggle |
| `align` / `side` | enum | `end` / `bottom` | Anchor placement |
| `open` / `defaultOpen` / `onOpenChange` | boolean / fn | - | Controlled open state |

## Accessibility

- The trigger exposes `aria-haspopup="dialog"` and `aria-expanded`; the popup is
  a labelled dialog.
- Switches keep their `role="switch"` and `aria-checked` semantics; disabled
  rows stay inert.
- Escape closes and restores focus to the trigger; outside press closes.
- Non-modal: pointer opens keep focus on the trigger, keyboard opens focus the
  first switch.
- The switch hit area extends to 44px on phones without resizing the track.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) anchored to the trigger
side with 30ms row stagger, collapsing under `prefers-reduced-motion`.

## Do / Don't

- Do use it for compact, immediate settings.
- Don't use it for a multi-step or saved form.
