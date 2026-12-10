# Hover Panel

A hover preview card for people, links and entities without leaving the current
view. Built on the Base UI Preview Card.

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
| `triggerLabel` | string | `Preview` | Hover target text |
| `title` / `description` | string | - | Preview heading and subcopy |
| `avatarLabel` | string | `title` | Avatar fallback initials source |
| `meta` | HoverPanelMeta[] | - | Dotmatrix label/value rows |
| `actionLabel` / `onAction` | string / fn | - | Footer action button |
| `children` | ReactNode | - | Extra preview body |

## Accessibility

- The trigger is a real button; the preview opens on hover and focus and never
  steals focus.
- Escape closes the preview; an outside press dismisses it.
- Action buttons reach 44px touch targets on phones.
- Content is capped to `--available-height` with internal scroll.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) anchored to the trigger
side, collapsing under `prefers-reduced-motion`.

## Do / Don't

- Do use it for quick identity previews.
- Don't put required actions or forms inside it.
