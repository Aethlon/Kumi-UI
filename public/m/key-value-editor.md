# Key value editor

Editable key/value rows for headers, metadata, and environment-style pairs. Each row keeps a stable identity across edits, and the filled-pair count announces changes politely.

## Interaction

- Rows enter with the `s02-list-in` stagger, the filled-pair count carries an emerald dot plus printed count, and remove/add actions keep 44px touch targets with an eased press.

## When to use

- Use it when a form needs named pairs (request headers, env vars, custom metadata).
- Do not use it for ordered prose; use `ListEditor`. For a single name/value field use two `Input`s.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Pairs"` | Group label; inputs are named `<label> key/value <n>` |
| value / defaultValue | KeyValueEntry[] | `[{ key: "", value: "" }]` | Controlled or uncontrolled entries (`id` optional) |
| onValueChange | (entries) => void | - | Fired on every edit, add, or remove |
| keyPlaceholder / valuePlaceholder | string | `"Key"` / `"Value"` | Row input placeholders |
| addLabel | string | `"Add pair"` | Text for the add button |
| disabled | boolean | `false` | Blocks editing, adding, and removing |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

Every input carries a row-specific label and the group is announced with the visible label. Remove buttons are named per row, and the filled count uses `aria-live="polite"`.

## Do / don't

- Do keep keys short and machine-readable; keys render in the dotmatrix face.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
