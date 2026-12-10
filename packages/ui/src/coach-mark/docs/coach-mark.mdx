# Coach Mark

An anchored callout card with an arrow notch, index chip and dismiss/action footer. It renders as a Base UI `Popover`: the caller's position in the tree becomes a zero-size anchor, the card is positioned against it, and `Escape` or an outside press dismisses it.

## When to use

- Use it for first-run pointers at a specific feature inside the page flow.
- Do not use it for hover-only labels — use Annotated Tooltip — or for stepped tours — use Tour Popover / Spotlight Tour.

## Usage

```tsx
import { CoachMark } from "@kumi/ui/coach-mark"

<div className="relative">
  <CoachMark
    index="01"
    title="Approvals land here"
    description="Blocked runs wait for a human decision."
    actionLabel="Review queue"
    onAction={openQueue}
    onDismiss={dismissMark}
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Callout heading |
| `description` | `ReactNode` | — | Supporting copy |
| `index` | `string` | — | Dotmatrix chip beside the title (e.g. `"01"`) |
| `actionLabel` / `onAction` | `string` / `() => void` | — | Primary footer button (does not dismiss) |
| `dismissLabel` | `string` | — | Footer text button; renders only when provided |
| `closeLabel` / `onDismiss` | `string` / `() => void` | `"Dismiss"` | X button label and dismiss callback |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Arrow-notch side, pointing at the target; the card opens on the opposite side |
| `children` | `ReactNode` | — | Extra content between description and footer |
| `open` / `defaultOpen` | `boolean` / `boolean` | — / `true` | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "brand"` / `"sm" \| "md"` | `"default"` / `"md"` | Brand edge or panel width |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `brand` — brand-tinted hairline edge.
- `sm` — narrower card for tight anchors.

## Motion

- The card enters with `s02-menu-in` and leaves with the faster `s02-menu-out`; its content staggers with `s02-list-in`.
- `prefers-reduced-motion: reduce` collapses the entrance, exit and stagger to the instant end state.

## Accessibility

- The card is non-modal and does not steal focus; it contains real buttons with accessible names, visible focus rings and 44px touch targets.
- `Escape` and an outside press both dismiss through the Base UI popover and call `onDismiss`; when controlled, the caller owns whether it stays visible.
- Capped at `max-w-[calc(100vw-1.5rem)]` so it never overflows a 390px viewport.

## Do / Don't

- Do anchor with a relative container; the zero-size anchor marks the spot and the popover positions itself.
- Don't show more than one coach mark at a time.
