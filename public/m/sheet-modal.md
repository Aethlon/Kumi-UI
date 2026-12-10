# Sheet modal

Edge sheet modal composed on the Base UI `Drawer` primitive (via `@kumi/ui/drawer`).
Defaults to a bottom sheet — the mobile pattern — with snap points, drag-to-dismiss,
a grabber, a scrollable body and footer actions.

## Install

```tsx
import { SheetModal } from "@kumi/ui/sheet-modal"
```

## Usage

```tsx
<SheetModal title="Share relay" meta="REL-0420 / link">
  <p>kumi.example/r/rel-0420</p>
</SheetModal>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open sheet"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | Close button | Footer slot |
| `side` | `top \| right \| bottom \| left` | `bottom` | Edge the sheet attaches to (maps to swipe direction) |
| `showCloseButton` | boolean | `true` | 44×44 close button |
| `size` | `sm \| default \| lg` | `default` | Snap-point tier: 70dvh, 70 + 92dvh, or 92dvh |

## Mobile behavior

- Bottom sheets are full width with rounded top corners only, a 44px drag strip holding a
  40×4px grabber (`Drag to resize sheet`), half (`70dvh`) and full (`92dvh`) snap points, and
  a 44×44 close button.
- Dismiss paths: scrim tap, swipe down (1:1 tracking while dragging, animated release),
  close button and `Escape`.
- The page is scroll-locked while open, the body scrolls with `overscroll-behavior: contain`,
  and the footer keeps `padding-bottom: max(1rem, env(safe-area-inset-bottom))`.
- Touch targets are 44px; there are no hover-only affordances.

## Motion

Slide-in uses `--duration-sheet-in` with `--ease-smooth`; exit uses the shorter
`--duration-sheet-out` with `--ease-exit`, driven by the drawer's open/ending state.
Dragging is unanimated; only the release settles. `prefers-reduced-motion` collapses the
slide to the end state.

## Accessibility

The sheet is a labelled modal dialog: focus is trapped and restored to the trigger, the
title/description wire `aria-labelledby` / `aria-describedby`, and `Escape` closes it.
The grabber is exposed as a labelled separator; keyboard users can use the close button
or `Escape` instead of dragging.

## Do / don't

- Do use for short share/export/action flows on mobile layouts.
- Don't use for multi-step forms — use `WizardDialog`.
