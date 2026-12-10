# Slug input

URL slug field that slugifies a source title live and keeps a length readout.

## Installation

```bash
npx shadcn@latest add @kumi/slug-input
```

## Usage

```tsx
import { SlugInput } from "@kumi/ui/slug-input"

export default function SlugInputDemo() {
  return <SlugInput label="Page slug" source="My First Post!" prefix="/blog/" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| null` | — | Controlled / initial slug. |
| `source` | string | — | Slugified live until the user types manually (then the field is dirty). |
| `prefix` | string | `""` | Static adornment before the slug. |
| `maxLength` | number | `60` | Slug length cap and the `n/max` readout. |
| `onValueChange` | `(value: string) => void` | — | Slugified value per keystroke. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The visible label is linked with `htmlFor`/`id`; the length readout is `aria-hidden` decoration, while the limit itself is communicated via the native `maxLength` and validation text.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; pop-in uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- Page URLs, post slugs, usernames and route segments derived from a title.

## When not to use

- Free-form titles (use a plain Input) or slugs you must preserve verbatim.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
