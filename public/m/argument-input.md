# Argument input

Ordered positional argument fields for a command or tool call. Leading positions can be described (label, type, options), extra rows can be added, and values always stay an ordered string array.

## When to use

- Use it when a tool takes positional arguments whose order matters.
- Do not use it for named run parameters; use `ParameterInput`. For name/value metadata rows use `KeyValueEditor`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Arguments"` | Group label above the rows |
| definitions | ArgumentDefinition[] | `[]` | Leading positions: `{ label?, type?: "string" \| "number" \| "select", options?, required?, placeholder? }` |
| value / defaultValue | string[] | - | Controlled or uncontrolled positional values |
| onValueChange | (value) => void | - | Fired with the ordered array on every edit, add, or remove |
| addLabel | string | `"Add argument"` | Text for the add button |
| disabled | boolean | `false` | Blocks editing, adding, and removing |
| variant | `"default" \| "quiet"` | `"default"` | Bordered card or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Motion

Rows pop in (`s02-pop-in`) when added and the filled-argument count re-keys with the same pop as it changes, so the delta is visible. Removing a row keeps it mounted for one 180ms eased exit (`--ease-exit`) with `data-leaving`, then hands the shifted values to `onValueChange`, so the list never snaps while it reflows. Fields, selects and row buttons are 44px tall on touch screens (compact-density at `sm` and up) with the snappy ease on hover/focus. Under reduced motion the pops collapse to the end state. The example cycles argument presets every 2.8s, pausing on hover/focus and handing over permanently on first interaction.

## Accessibility

Rows are numbered in the dotmatrix face and labelled (`Argument 1`, or the definition label). Remove buttons are named per row, and the filled count announces politely via `aria-live`.

## Do / don't

- Do describe the leading positions so order is self-documenting.
- Do not reorder by removing a middle row without checking the meaning of later positions.
