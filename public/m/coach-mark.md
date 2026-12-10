# Coach Mark

An anchored callout card with an arrow notch, index chip and dismiss/action footer. The caller positions it next to the target.

## When to use

- Use it for first-run pointers at a specific feature inside the page flow.
- Do not use it for hover-only labels — use Annotated Tooltip — or for stepped tours — use Tour Popover / Spotlight Tour.

## Usage

```tsx
import { CoachMark } from "@kumi/ui/coach-mark"

<div className="relative">
  <div className="absolute top-full left-0 mt-4">
    <CoachMark
      index="01"
      title="Approvals land here"
      description="Blocked runs wait for a human decision."
      actionLabel="Review queue"
      onAction={openQueue}
      onDismiss={dismissMark}
    />
  </div>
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
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Arrow-notch side, pointing at the target |
| `children` | `ReactNode` | — | Extra content between description and footer |
| `open` / `defaultOpen` | `boolean` / `boolean` | — / `true` | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "brand"` / `"sm" \| "md"` | `"default"` / `"md"` | Brand edge or panel width |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `brand` — brand-tinted hairline edge.
- `sm` — narrower card for tight anchors.

## Accessibility

- The card is plain content with real buttons; X and footer actions carry accessible names and visible focus rings.
- Dismissing returns focus management to the caller (the mark is not a modal).
- Entrance is an eased pop-in that collapses under `prefers-reduced-motion`.

## Do / Don't

- Do anchor with absolute positioning relative to the target and offset by the arrow side.
- Don't show more than one coach mark at a time.
