# Empty Overlay

An empty-state panel overlay that covers an empty area with an icon, message and call to action. Wrap it in a `relative` parent.

## When to use

- Use it when a panel has no data yet and needs a clear next step.
- Do not use it inside a page-sized area with no panel chrome — a standalone empty state reads better.

## Usage

```tsx
import { EmptyOverlay } from "@kumi/ui/empty-overlay"

<div className="relative min-h-64">
  <EmptyOverlay
    title="No runs yet"
    description="Start the first run to fill this lane."
    actionLabel="Create run"
    onAction={createRun}
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Empty-state heading |
| `description` | `ReactNode` | — | Supporting copy |
| `actionLabel` / `onAction` | `string` / `() => void` | — | Primary call-to-action button |
| `open` | `boolean` | `true` | Render the overlay or nothing |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `"default"` / `"md"` | Quiet gives a transparent dashed well |
| `className` | `string` | — | Merged onto the backdrop |

## Variants

- `quiet` — transparent backdrop with a dashed, flat panel for wells already inside a card.
- `sm` — narrower panel for sidebars and small tiles.

## Accessibility

- The message is a heading followed by plain text, and the action is a real button with a visible focus ring and a 44px touch target on mobile.
- It is a non-modal panel overlay: it does not trap focus or handle `Escape`; the action (or the caller swapping `open`) is the way out.
- The backdrop is opaque matte (no blur) so underlying placeholder content stays muted but legible.
- The scrim fades with `s02-overlay-in` and the panel pops with `s02-dialog-in`; closing runs the faster `s02-overlay-out` / `s02-dialog-out` pair before unmount. `prefers-reduced-motion` collapses both.
- At 390px the panel stays within the viewport and scrolls internally when the copy is long.

## Do / Don't

- Do keep one clear action; the caller swaps `open` once data arrives.
- Don't stack an empty overlay over loading content (see Loading Overlay).
