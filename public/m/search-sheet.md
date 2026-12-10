# Search Sheet

A bottom-sheet search panel: focused `Input`, locally filterable result rows with dotmatrix meta, and an explicit empty state.

## When to use

- Use it for search/jump flows on touch layouts where a full-screen panel reads better than a dropdown.
- Do not use it for command execution (use `command-sheet`) or single-field forms.

## Install

```tsx
import { SearchSheet } from "@kumi/ui/search-sheet"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| results | SearchSheetResult[] | relay starter set | Entries: `id`, `title`, optional dotmatrix `meta`, `icon` |
| open / defaultOpen / onOpenChange | boolean / fn | internal | Controlled or uncontrolled sheet state |
| onSelect | (id, result) => void | — | Fires on pick; the sheet then closes |
| onQueryChange | (query) => void | — | Fires on every keystroke (swap in async results here) |
| triggerLabel / placeholder / title / description | string | Search… | Trigger and panel copy |
| side | top \| right \| bottom \| left | bottom | Sheet edge |

## Accessibility

- Labelled dialog with a labelled search input (44px tall); results are a `listbox` of `option` buttons, each ≥44px tall.
- The input is focused on open; `Escape` closes and returns focus to the trigger.
- Motion is the staged sheet tier (`s02-sheet-in`/`s02-sheet-out`), collapsing under `prefers-reduced-motion`; page scroll is locked while open and the result list scrolls internally.

## Do / Don't

- Do keep result rows ≥44px tall on touch.
- Don't filter only by title — include codes/IDs in `meta` so they search too.
