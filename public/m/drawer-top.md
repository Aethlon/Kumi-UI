# Drawer top

Top-anchored drawer composed on the shipped `Drawer` primitive
(`swipeDirection="up"`). Use for alert summaries and filter context that
arrives from the top of the viewport; swipe up or press Esc to close.

## Install

```tsx
import { DrawerTop } from "@kumi/ui/drawer-top"
```

## Usage

```tsx
<DrawerTop title="Active alerts" meta="ALERTS / 2 open">
  <p>REL-0420 / gap 12m</p>
</DrawerTop>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open panel"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | Close button | Footer slot |
| `showSwipeHandle` | boolean | `true` | Edge swipe affordance |
| `size` | `sm \| default \| lg` | `default` | Drawer max height |

## Accessibility

Role `dialog` with focus trap and focus restore; Esc, scrim tap, swipe and the
44px close button all dismiss. The grabber is a labelled separator.

## Mobile

Top drawers translate from the top edge with the sheet duration tokens,
respect `env(safe-area-inset-top)` and keep the footer above
`max(1rem, env(safe-area-inset-bottom))`. Page scroll is locked while open.

## Do / don't

- Do use for transient summaries, not primary navigation.
- Don't stack a top drawer over a modal.
