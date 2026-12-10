# Help Popover

A question-mark popover with quick-link rows and an optional support action.

## When to use

- Use it in headers and settings surfaces that need one-tap access to guides.
- Do not use it for a single micro-tip — use Hint Popover for that.

## Usage

```tsx
import { HelpPopover } from "@kumi/ui/help-popover"

<HelpPopover
  title="Need a hand?"
  description="Start with the nearest guide."
  links={[
    { label: "Keyboard shortcuts", onSelect: openShortcuts },
    { label: "Run lifecycle guide", onSelect: openGuide },
  ]}
  actionLabel="Contact support"
  onAction={openSupport}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Heading next to the icon chip |
| `description` | `ReactNode` | — | Intro copy |
| `links` | `{ label: string; onSelect?: () => void }[]` | — | Quick-link rows; selecting one closes the popover |
| `actionLabel` / `onAction` | `string` / `() => void` | — | Footer button; runs the callback and closes |
| `triggerLabel` | `string` | `"Get help"` | Accessible label for the question trigger |
| `dismissLabel` | `string` | `"Dismiss help"` | Accessible label for the X button |
| `children` | `ReactNode` | — | Extra content between links and footer |
| `side` / `align` / `sideOffset` | placement props | `"bottom"` / `"end"` / `8` | Anchoring |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open) => void` | — | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "tinted"` / `"sm" \| "md"` | `"default"` / `"md"` | Tinted gives the chip and edge a sky signal |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `tinted` — sky-tinted icon chip and panel edge.
- `sm` — narrower panel for compact headers.

## Accessibility

- Built on the Base UI Popover: Escape and outside press close it, focus returns to the trigger.
- Link rows are real buttons with visible focus rings and hover slide affordance; both icon buttons carry accessible names.
- Entrance motion is an eased tween that collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep links to three or four high-value guides.
- Don't bury the primary support action below a long content block.
