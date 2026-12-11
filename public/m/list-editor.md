# List editor

An ordered, editable string list. Each row can be edited, moved up or down, or removed; the add button appends a blank row and focuses it. Pressing Enter in a row also adds a new row.

## Interaction

- Rows enter with the `s02-list-in` stagger, the item count carries a status dot plus printed count, and move/remove/add actions keep 44px touch targets with an eased press.

## When to use

- Use it for ordered steps, checklists, and short sequences where order matters.
- Do not use it for a single value; use `Input`. For unordered keyword chips use `TagEditor`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Items"` | Group label; rows are named `<label> item <n>` |
| value / defaultValue | string[] | `[""]` | Controlled or uncontrolled items |
| onValueChange | (items: string[]) => void | - | Fired on every edit, move, add, or remove |
| itemPlaceholder | string | `"Item"` | Placeholder shown in each row input |
| addLabel | string | `"Add item"` | Text for the add button |
| disabled | boolean | `false` | Blocks editing, moving, removing, and adding |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

Rows are real list items in an ordered list with labelled inputs. Move and remove buttons carry row-specific names, the item count is announced with `aria-live="polite"`, and focus rings stay visible on every control.

## Do / don't

- Do keep items to one line; wrap long copy in a textarea-based editor.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
