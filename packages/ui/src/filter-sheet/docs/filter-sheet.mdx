# Filter Sheet

Grouped checkbox filters in a bottom sheet with draft state: toggling options edits a draft, "Apply filters" commits it, closing without applying discards it.

## When to use

- Use it for multi-group filtering on touch layouts (status, channel, owner…).
- Do not use it for single-choice sorting (use `sort-menu`) or instant-search filtering.

## Install

```tsx
import { FilterSheet } from "@kumi/ui/filter-sheet"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| groups | FilterSheetGroup[] | status/channel starters | Groups of options: `id`, `label`, optional dotmatrix `count` |
| value / defaultValue | string[] | [] | Committed selected option ids (controlled / initial) |
| onValueChange | (ids) => void | — | Fires on Apply with the committed ids |
| open / defaultOpen / onOpenChange | boolean / fn | internal | Controlled or uncontrolled sheet state |
| triggerLabel / title / description | string | Filters | Trigger and panel copy |
| side | top \| right \| bottom \| left | bottom | Sheet edge |

The trigger shows a dotmatrix count of committed filters and announces it in its accessible name.

## Accessibility

- Each option is a real `Checkbox` (role `checkbox`, labelled by option name); rows are ≥44px tall.
- Keyboard: `Tab` through options, `Space` toggles, `Escape` closes and discards the draft, focus returns to the trigger.
- Motion is the staged sheet tier (`s02-sheet-in`/`s02-sheet-out` on the bottom edge), collapsing under `prefers-reduced-motion`.
- On 390px the sheet is full-width, scrolls internally, locks page scroll and clears `max(1rem, env(safe-area-inset-bottom))`.

## Do / Don't

- Do commit on Apply so list results don't thrash while browsing options.
- Don't auto-apply on toggle if the underlying query is expensive.
