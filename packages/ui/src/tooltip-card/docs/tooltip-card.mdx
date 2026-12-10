# Tooltip Card

A rich tooltip card — title, dotmatrix telemetry meta, description and clickable actions — backed by `Popover` so actions stay reachable by keyboard and touch, unlike a hover-only tooltip.

## When to use

- Use it to preview an entity (relay, user, alert) with 1–3 follow-up actions.
- Do not use it for plain text hints (use `tooltip`) or long forms.

## Install

```tsx
import { TooltipCard } from "@kumi/ui/tooltip-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | — | Card heading (also the trigger's accessible name) |
| description | string | — | Supporting body copy |
| meta | string | — | Dotmatrix telemetry line (`font-dotmatrix`) |
| actions | TooltipCardAction[] | — | `id`, `label`, optional `variant`, `icon`, `disabled`, `closeOnSelect` |
| onAction | (id, action) => void | — | Fires on action click; card closes unless `closeOnSelect: false` |
| children | ReactNode | — | Trigger element; otherwise a fallback button renders `fallbackLabel` |
| fallbackLabel | string | Details | Fallback trigger text |
| side / align | placement | top / center | Popover placement |
| open / defaultOpen / onOpenChange | boolean / fn | internal | Controlled or uncontrolled state |

## Accessibility

- Trigger is a real button with the card title as its name; the card is a labelled popover (`aria-labelledby` from its title, `aria-describedby` from its description).
- Keyboard: `Enter`/`Space` opens, `Tab` reaches actions, `Escape` closes and returns focus, outside press closes.
- Motion is `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed` with `s02-list-in` content stagger; it collapses under `prefers-reduced-motion`.
- The panel caps at `max-w-[calc(100vw-1.5rem)]`, scrolls inside `max-h-[min(28rem,calc(100dvh-1.5rem))]`, and its actions grow to 44px on touch.

## Do / Don't

- Do keep actions to three or fewer and the first one primary.
- Don't put destructive actions here without confirmation.
