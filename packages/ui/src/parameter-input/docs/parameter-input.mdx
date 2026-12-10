# Parameter input

Named, typed fields for one composer or run invocation. Each definition renders its own control — text, number, boolean toggle, or select — and all values live in one record keyed by parameter name.

## When to use

- Use it when a run takes named parameters (`model`, `temperature`, `stream`).
- Do not use it for positional command arguments; use `ArgumentInput`. For free-form key/value rows use `KeyValueEditor`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Parameters"` | Group label above the fields |
| parameters | ParameterDefinition[] | - | `{ name, label?, type?, options?, required?, description?, defaultValue? }` |
| value / defaultValue | Record\<string, string\> | - | Controlled or uncontrolled values (booleans as `"true"`/`"false"`) |
| onValueChange | (value) => void | - | Fired with the full record on every edit |
| disabled | boolean | `false` | Blocks every field |
| variant | `"default" \| "quiet"` | `"default"` | Bordered card or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Accessibility

Every field is labelled with its parameter name and label (required fields are marked and carry `required`, plus a screen-reader "(required)"). The boolean control is a toggle button with `aria-pressed`, and the settled count (`2/4 set`) announces politely.

## Motion

- The settled count pops on change and the fill meter tweens its width over 300ms with the smooth ease; both are driven by the same value record.
- Text, select and toggle controls are 44px touch targets on phones and tighten on desktop; presses settle at `scale(0.98)`.
- `prefers-reduced-motion` collapses the meter and pops to their end state.

## Do / don't

- Do keep names machine-readable; they render in the dotmatrix face.
- Do not model ordered positional arguments here — order is not preserved in a record.
