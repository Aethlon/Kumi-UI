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

Role `dialog` with focus trap and focus restore to the trigger; Esc closes, as
do scrim tap, swipe down and the 44px close button. The grabber is a labelled
separator and the page behind is inert while open.

## Mobile

- 390px first: full-width bottom sheet, rounded top corners, `max-h` 50/70/92dvh
  by `size`, body scrolls internally with `overscroll-behavior: contain`.
- Footer clears the home indicator with `max(1rem, env(safe-area-inset-bottom))`.
- Drag tracks 1:1, then settles with `--ease-smooth`; dismissal uses `--ease-exit`.

## Do / don't

- Do use for action lists and short option sets on touch layouts.
- Don't hide the only primary action behind a bottom drawer on desktop.
