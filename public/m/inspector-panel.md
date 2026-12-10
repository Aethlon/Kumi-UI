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
| title / description | string | - | Rail header; description renders dotmatrix |
| sections | InspectorPanelSection[] | - | Collapsible sections with rows |
| defaultOpen (per section) | boolean | true | Initial section state |
| onClose | fn | - | Optional close button |
| footerNote | string | - | Dotmatrix footer line |
| emptyLabel | string | Nothing selected. | Empty state copy |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it as a right rail for the currently selected canvas or entity.
- Don't use it for modal confirmation or primary navigation.
