# Inspector Panel

A right-rail inspector with collapsible sections of label/value rows.

## When to use

- Use it as a right rail for the currently selected canvas or entity.
- Do not use it for modal confirmation or primary navigation.

## Install

```tsx
import { InspectorPanel } from "@kumi/ui/inspector-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` | string | - | Rail header; description renders dotmatrix |
| `sections` | InspectorPanelSection[] | - | Collapsible sections with rows |
| `defaultOpen` (per section) | boolean | true | Initial section state |
| `onClose` | fn | - | Optional close button; also enables Escape |
| `footerNote` | string | - | Dotmatrix footer line |
| `emptyLabel` | string | `Nothing selected.` | Empty state copy |

## Accessibility

- Each section trigger is a real button with `aria-expanded` and
  `aria-controls` pointing at the labelled row region.
- Escape dismisses the rail only when `onClose` is provided, and it stops
  propagation so a parent overlay does not also close.
- Section triggers keep a 44px minimum height on phones and a visible
  `focus-visible:ring-3 focus-visible:ring-ring/50`.
- The rail is full-width below `sm` and capped at `max-w-80` above it.

## Do / Don't

- Do use it as a right rail for the selected entity.
- Don't use it for modal confirmation or primary navigation.
