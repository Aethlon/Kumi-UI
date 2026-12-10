# More Menu

A labelled overflow dropdown for secondary actions that do not fit the primary toolbar (Rename, Share, Download, Archive, Remove by default).

## When to use

- Use it beside a primary action when extra commands would crowd the bar.
- Do not use it for the primary action itself, or where discoverability matters most.

## Install

```tsx
import { MoreMenu } from "@kumi/ui/more-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | MoreMenuItem[] | rename/share/download/archive/remove | Actions: `id`, `label`, optional `icon`, `shortcut`, `destructive`, `disabled` |
| triggerLabel | string | More | Visible trigger text |
| ariaLabel | string | Open more menu | Accessible name of the trigger |
| align | start \| center \| end | end | Menu alignment |
| onSelect | (id, item) => void | — | Fires on item choice |

## Accessibility

- Items use `data-highlighted` styling; destructive items follow a separator.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus.
- The visible "More" label keeps touch discovery reliable at 390px.

## Do / Don't

- Do put the single most likely overflow action first.
- Don't bury a destructive action without the separator.
