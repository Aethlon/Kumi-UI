# JSON editor

A mono textarea for JSON with a Format button, a live valid/invalid badge, and an error readout driven by the real parser. Tab inserts two spaces.

## Interaction

- The valid/invalid/empty badge crossfades on a short fade when the parse result changes, the error line reveals on a staged grid-rows tween, and the emerald “Parses cleanly” indicator (dot plus printed words) fades in only for valid JSON.

## When to use

- Use it for config payloads, API previews, and seed data where validity matters.
- Do not use it for prose; use `Textarea` or a markdown editor.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"JSON"` | Visible label bound to the textarea |
| value / defaultValue | string | `""` | Controlled or uncontrolled JSON text |
| onValueChange | (value: string) => void | - | Fired on every edit and on format |
| onValidate | ({ valid, error }) => void | - | Fired by Format/Validate with the parse outcome |
| placeholder | string | `'{ "key": "value" }'` | Textarea placeholder |
| rows | number | `8` | Textarea rows |
| disabled | boolean | `false` | Blocks editing and toolbar actions |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

Validation is not color-only: the badge text changes between `empty`, `valid`, and `invalid`, the parser message renders in a `role="alert"` readout linked with `aria-describedby`, and the textarea carries `aria-invalid` while broken.

## Do / don't

- Do surface the error text to the user; do not swallow parse failures silently.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
