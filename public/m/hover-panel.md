# Hover Panel

A hover preview card for people, links, and entities without leaving the current view.

## When to use

- Use it for lightweight identity and entity previews on hover or focus.
- Do not use it for anything the user must click through or fill in.

## Install

```tsx
import { HoverPanel } from "@kumi/ui/hover-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| triggerLabel | string | Preview | Hover target text |
| title / description | string | - | Preview heading and subcopy |
| avatarLabel | string | title | Avatar fallback initials source |
| meta | HoverPanelMeta[] | - | Dotmatrix label/value rows |
| actionLabel / onAction | string / fn | - | Footer action button |
| children | ReactNode | - | Extra preview body |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it for lightweight identity and entity previews on hover or focus.
- Don't use it for anything the user must click through or fill in.
