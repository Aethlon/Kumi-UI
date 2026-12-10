# Command Sheet

A searchable command palette (cmdk-powered) presented in a bottom `Sheet`, so it stays thumb-friendly and full-width at 390px instead of floating as a desktop dialog.

## When to use

- Use it for "jump to / run anything" on touch-first layouts.
- Do not use it for administering a single form's fields.

## Install

```tsx
import { CommandSheet } from "@kumi/ui/command-sheet"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| commands | CommandSheetCommand[] | starter set | Entries: `id`, `label`, optional `group`, `shortcut`, `icon`, `keywords` |
| open / defaultOpen / onOpenChange | boolean / fn | internal | Controlled or uncontrolled sheet state |
| onSelect | (id, command) => void | — | Fires on choice; the sheet then closes |
| triggerLabel | string | Search commands | Visible trigger text |
| placeholder | string | Type a command or search... | Palette input placeholder |
| side | top \| right \| bottom \| left | bottom | Sheet edge |

Filtering matches label, group heading and `keywords`.

## Accessibility

- Sheet is a labelled dialog; the palette input is labelled "Search commands" and is 44px tall on touch.
- Keyboard: arrows move through commands (`cmdk`), `Enter` runs, `Escape` closes the sheet and focus returns to the trigger.
- Motion is the staged sheet tier and collapses under `prefers-reduced-motion`; page scroll is locked while open and the command list scrolls internally.

## Do / Don't

- Do add `keywords` for synonyms users actually type.
- Don't put destructive commands in a palette without confirmation elsewhere.
