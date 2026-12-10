# Menu Panel

A grouped dropdown menu surface with section labels, shortcuts, and destructive items.

## When to use

- Use it for a full grouped action menu (sections, shortcuts, a danger zone).
- Do not use it for a single icon button; use overflow-menu instead.

## Install

```tsx
import { MenuPanel } from "@kumi/ui/menu-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| triggerLabel | string | Menu | Trigger button text |
| groups | MenuPanelGroup[] | File/Edit/Danger | Labelled item groups with shortcuts and descriptions |
| onSelect | (id, item) => void | - | Fires on item activation |
| align / side | enum | start / bottom | Menu placement |
| item.destructive / disabled | boolean | - | Per-item styling and availability |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it for a full grouped action menu (sections, shortcuts, a danger zone).
- Don't use it for a single icon button; use overflow-menu instead.
