# Field Builder

Configures **one** form field deeply — label, control type, placeholder, required/disabled flags and, for a select, its choices — with a live preview of the configured field at the bottom of the panel.

## When to use

- Use it when a form builder lets you pick a single field and tune it before adding it.
- Use it for a focused settings panel where the preview must react instantly to every edit.
- Do not use it to edit many fields at once — that is a schema editor's job; compose several `FieldBuilder` panels (or a schema editor) instead.
- Do not use it as the end-user form itself; it is the builder, and the preview is a demo of the configured field.

## Usage

```tsx
import { useState } from "react"
import { FieldBuilder, type FieldConfig } from "@kumi/ui/field-builder"

const [field, setField] = useState<FieldConfig>({
  label: "Email address",
  type: "email",
  placeholder: "you@example.com",
  required: true,
  disabled: false,
  options: ["Work", "Personal"],
})

return <FieldBuilder value={field} onChange={setField} />
```

Uncontrolled use also works: pass `defaultValue` (a partial config) and read edits from `onChange`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Field"` | Panel heading |
| `value` | `FieldConfig` | — | Controlled field configuration |
| `defaultValue` | `Partial<FieldConfig>` | — | Initial configuration merged over the defaults |
| `onChange` | `(next: FieldConfig) => void` | — | Fired with the full next config on any edit |
| `disabled` | boolean | `false` | Disables every builder control and the preview |
| `showPreview` | boolean | `true` | Shows the live preview section |
| `variant` / `size` | `"default" \| "plain"` / `"default" \| "sm"` | `"default"` | Panel chrome and density (see variants) |

### `FieldConfig`

| Field | Type | Description |
| --- | --- | --- |
| `label` | string | Label shown above the preview control |
| `type` | `"text" \| "email" \| "number" \| "select" \| "toggle"` | Control kind previewed |
| `placeholder` | string | Placeholder in the preview text/select control (ignored for toggle) |
| `required` | boolean | Shows a required mark and `aria-required` in the preview |
| `disabled` | boolean | Disables the preview control only; builder controls stay editable |
| `options` | string[] | Choices for a select preview; edited only while `type` is `"select"` |

## Behaviour

- Type chips are toggle buttons (`aria-pressed`); choosing one swaps the preview control and reveals the options editor for `select`.
- The options editor adds, edits and removes choice inputs; changes appear in the preview select immediately. The preview select is a native `<select>` so its choices are visible without opening a popup.
- A toggle preview is interactive (its on/off state is local to the preview and never written into the config).
- Every edit fires `onChange` with the complete next `FieldConfig`, so controlled and uncontrolled use share one shape.

## Accessibility

- Builder inputs have real `<label>`s; option inputs use visually hidden labels (`Option 1`, …).
- Type chips expose `aria-pressed` inside a labelled `Field type` group; required/disabled are labelled switches.
- The preview control is labelled by the configured field label; a required field adds a visible `*`, screen-reader-only `(required)` text, and `aria-required`.
- Focus rings use `focus-visible:ring-3 focus-visible:ring-ring/50`; transitions are eased tweens only and collapse under `motion-reduce`.

## Do / Don't

- Do keep `label` non-empty so the preview (and the toggle switch's accessible name) stays meaningful; an empty label falls back to "Untitled field".
- Do pass `value` + `onChange` when the config lives in a larger form-builder state.
- Don't model a whole schema (many fields, ordering, validation rules) with this panel — it deliberately edits exactly one field.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
