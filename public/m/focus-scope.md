# Focus Scope

Traps keyboard focus inside a region, moves focus in on activation, and restores it on release - the behaviour dialogs and wizards need.

## Installation

```tsx
import { FocusScope } from "@kumi/ui/focus-scope"
```

## Usage

```tsx
<FocusScope enabled={open} onEscape={() => setOpen(false)}>
  <button>First</button>
  <button>Last</button>
</FocusScope>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | boolean | `true` | Trap active |
| `loop` | boolean | `true` | Wrap Tab last-to-first (and Shift+Tab reverse) |
| `autoFocus` | boolean | `true` | Focus first focusable descendant on activation |
| `restoreFocus` | boolean | `true` | Return focus to the previously focused element on release |
| `onEscape` | `() => void` | - | Escape pressed inside the scope |
| `variant` | `"default" \| "contained"` | `"default"` | `contained` draws a bordered panel that rings while the trap is enabled |

## A11y

- Only trap while the scoped UI is genuinely modal; releasing must be one Escape or activation away.
- Focusable descendants are queried live, so dynamically added/disabled controls are handled.
- `data-enabled` exposes the trap state; the `contained` boundary settles with a 250ms tween when it engages, and the region itself keeps a visible `focus-visible` ring.

## Do / Don't

- Do pair with a dialog/wizard surface and a visible close action.
- Don't trap focus for non-modal panels users need to tab past.
