# Drawer bottom

Bottom-anchored drawer composed on the shipped `Drawer` primitive
(`swipeDirection="down"`). The mobile-first sheet pattern: swipe down or
press Esc to close.

## Install

```tsx
import { DrawerBottom } from "@kumi/ui/drawer-bottom"
```

## Usage

```tsx
<DrawerBottom title="Relay actions" meta="REL-0420">
  <p>Pause reporting…</p>
</DrawerBottom>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open actions"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | Close button | Footer slot |
| `showSwipeHandle` | boolean | `true` | Edge swipe affordance |
| `size` | `sm \| default \| lg` | `default` | Drawer max height |

## Accessibility

Role `dialog` with focus trap; Esc closes. Verify at 390px wide: the
drawer spans the viewport width and the body scrolls internally.

## Do / don't

- Do use for action lists and short option sets on touch layouts.
- Don't hide the only primary action behind a bottom drawer on desktop.
