# Item

A generic list item primitive with icon, title, description, meta, and actions
slots. Compose the slots to build rows for files, people, settings, and queues.

## When to use

- Use it for a single row in a list with leading icon and trailing actions.
- Do not use it as a card; use `Card` for multi-section content.

## Install

```tsx
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemIcon,
  ItemMeta,
  ItemTitle,
} from "@kumi/ui/item"
```

## Usage

```tsx
<Item>
  <ItemIcon>
    <FileText size={16} weight="light" />
  </ItemIcon>
  <ItemContent>
    <ItemTitle>retry-policy-spec.md</ItemTitle>
    <ItemDescription>Shared by Miko Kato</ItemDescription>
  </ItemContent>
  <ItemMeta>48 KB</ItemMeta>
  <ItemActions>
    <Button variant="ghost" size="icon-sm" aria-label="Remove file">…</Button>
  </ItemActions>
</Item>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "muted"` | `"default"` | Row chrome |
| `size` | `"default" \| "sm"` | `"default"` | Row padding |
| `ItemIcon` | slot | — | Leading icon tile (`aria-hidden`) |
| `ItemContent` | slot | — | Flexible middle column |
| `ItemTitle` | slot | — | Truncated primary label |
| `ItemDescription` | slot | — | Truncated secondary label |
| `ItemMeta` | slot | — | Dotmatrix trailing meta |
| `ItemActions` | slot | — | Trailing action buttons |

## Accessibility

Slots are plain elements; give action buttons accessible names, and hide
decorative meta at narrow widths with responsive classes on `ItemMeta`.
`data-active="true"` on the root highlights the current row with a brand
hairline and accent fill; it is a visual state only, so pair it with
`aria-current` where the row represents the selected entry.

## Do / Don't

- Do keep the title to one line; truncate is built in.
- Don't nest interactive elements inside the title slot.
