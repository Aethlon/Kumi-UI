# Preview Panel

A hover preview for links and files with kind icon, URL, size, and open actions.

## When to use

- Use it when a link or file deserves a glance (size, destination) before opening.
- Do not use it as the only way to reach a primary destination on touch devices.

## Install

```tsx
import { PreviewPanel } from "@kumi/ui/preview-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| kind | link|file|image|folder | file | Icon and affordance for the preview |
| title / url | string | - | Name and dotmatrix URL |
| description | string | - | Preview summary |
| sizeLabel / modifiedLabel | string | - | Dotmatrix meta row |
| onOpen / onDownload | fn | - | Footer actions |
| triggerLabel | string | title | Hover target text |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it when a link or file deserves a glance (size, destination) before opening.
- Don't use it as the only way to reach a primary destination on touch devices.
