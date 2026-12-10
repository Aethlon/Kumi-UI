# Icon stack

Overlapping round icon chips with per-chip semantic tone and a `+N` overflow chip. Chips are hover-liftable and keyboard-focusable with a visible focus ring.

## When to use

- Use it for compact signal sets (checks, branches, latency) on a row or card.
- Use `IconButton` when each icon is an action; stack chips are status glyphs, not buttons.
- Do not put text labels inside chips - put them in `title`/`aria-label` and nearby copy.

## Install

```tsx
import { IconStack } from "@kumi/ui/icon-stack"
```

## Usage

```tsx
<IconStack
  max={3}
  label="Run signals"
  items={[
    { label: "Checks passed", tone: "emerald", icon: <CheckCircle /> },
    { label: "Branch main", tone: "sky", icon: <GitBranch /> },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `IconStackItem[]` | - | `{ label, icon, tone? }` per chip |
| `max` | `number` | - | Visible chips before the overflow chip |
| `overflowCount` | `number` | derived | Explicit hidden count |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Chip diameter |
| `label` | `string` | - | Accessible group label |
| `children` | `ReactNode` | - | Custom chips when `items` is not used |
| `className` | `string` | - | Merged after component classes |

Slots: `icon-stack`, `icon-stack-item`, `icon-stack-overflow`. Empty `items` renders nothing.

## Accessibility

- Each chip is `role="img"` with its `label`, is focusable, and shows `focus-visible:ring-ring/50`.
- Hover lift and `active` press (`scale(0.95)`) collapse under `prefers-reduced-motion`.
- Chips settle in with a capped 40ms stagger (never more than 300ms total), so a changing set reads as a sequence instead of a snap.

## Do / don't

- Do keep tones purposeful (emerald = pass, amber = attention).
- Don't exceed roughly five visible chips - fold the rest into the count.
