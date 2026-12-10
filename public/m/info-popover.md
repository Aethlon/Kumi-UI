# Info Popover

An info-icon popover for definitions, provenance and versioned detail, with a dotmatrix meta footer.

## When to use

- Use it to attach "what is this / where does this come from" detail to a label or icon.
- Do not use it for actionable guidance — use Help Popover for links and Hint Popover for tips.

## Usage

```tsx
import { InfoPopover } from "@kumi/ui/info-popover"

<InfoPopover
  title="About this lane"
  description="Every run here streams live telemetry."
  meta="v2.4 · updated 08:42"
  actionLabel="Read spec"
  onAction={openSpec}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Heading next to the icon chip |
| `description` | `ReactNode` | — | Explanatory copy |
| `meta` | `ReactNode` | — | Dotmatrix footer (version, timestamp, source) |
| `actionLabel` / `onAction` | `string` / `() => void` | — | Footer button; runs the callback and closes |
| `triggerLabel` | `string` | `"More information"` | Accessible label for the info trigger |
| `dismissLabel` | `string` | `"Dismiss information"` | Accessible label for the X button |
| `children` | `ReactNode` | — | Extra content between description and footer |
| `side` / `align` / `sideOffset` | placement props | `"bottom"` / `"start"` / `8` | Anchoring |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open) => void` | — | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "tinted"` / `"sm" \| "md"` | `"default"` / `"md"` | Tinted gives the chip and edge a cyan signal |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `tinted` — cyan-tinted icon chip and panel edge.
- `sm` — narrower panel for inline labels.

## Accessibility

- Built on the Base UI Popover: Escape and outside press close it, focus returns to the trigger.
- Both icon buttons carry accessible names; the meta footer is plain text and needs no interaction.
- The popup is labelled and described by its title/description through `aria-labelledby`/`aria-describedby`.
- Motion is `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed` with `s02-list-in` content stagger; it collapses under `prefers-reduced-motion`.
- The panel caps at `max-w-[calc(100vw-1.5rem)]`, scrolls inside `max-h-[min(28rem,calc(100dvh-1.5rem))]`, and its controls grow to 44px on touch.

## Do / Don't

- Do put provenance (version, source, timestamp) in `meta`, not in the description.
- Don't use it to gate content behind a click when the label already says enough.
