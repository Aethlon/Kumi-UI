# Schema Builder

A data schema editor: each row edits a field name, a type (`string`, `number`,
`boolean`, `enum`), and whether the field is required. Rows can be reordered
and removed, new fields can be added, and the footer shows a live JSON-ish
schema readout in dotmatrix type.

## When to use

- Use it when a user defines the shape of a payload, table, or generated
  dataset field by field.
- Do not use it for a fixed record with known fields — render plain form
  controls instead.

## Usage

```tsx
import * as React from "react"
import { SchemaBuilder, type SchemaField } from "@kumi/ui/schema-builder"

const [fields, setFields] = React.useState<SchemaField[]>([
  { id: "title", name: "title", type: "string", required: true },
])

return <SchemaBuilder value={fields} onChange={setFields} />
```

The component is controlled via `value` / `onChange`. Omit `value` to run
uncontrolled with `defaultValue` (defaults to `DEFAULT_SCHEMA_FIELDS`); every
edit — rename, type change, required toggle, reorder, add, remove — is still
reported through `onChange` with the next `SchemaField[]`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SchemaField[]` | — | Controlled field list |
| `defaultValue` | `SchemaField[]` | `DEFAULT_SCHEMA_FIELDS` | Initial fields when uncontrolled |
| `onChange` | `(fields: SchemaField[]) => void` | — | Called with the next field list after every edit |
| `disabled` | `boolean` | `false` | Disables every row control and the add-field button |
| `addLabel` | `string` | `"Add field"` | Label for the add-field button |
| `emptyLabel` | `string` | `"No fields yet…"` | Message shown when there are no fields |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `"default"` / `"md"` | Card chrome variants from `schemaBuilderVariants` |
| `className` | `string` | — | Merged after the component classes |

`SchemaField` is `{ id: string; name: string; type: SchemaFieldType; required: boolean }`
where `SchemaFieldType` is `"string" | "number" | "boolean" | "enum"`. Rows
keep their `id` across reorders; blank names read out as `field_<n>` in the
footer readout.

## Accessibility

- Every control is labelled: name inputs, type selects, required switches, and
  the move up/down/remove icon buttons carry per-row `aria-label`s, and the
  required switch has a visible "Required" label.
- Move buttons are disabled at the first/last row and every control is
  reachable and operable by keyboard, with visible focus rings from the
  underlying primitives.
- The footer readout is a labelled region (`Generated schema readout`) whose
  field-count badge and JSON-ish text update live in dotmatrix type.
- Motion is limited to short eased hover transitions that collapse under
  `prefers-reduced-motion`; rows wrap on narrow screens so nothing overflows.

## Do / don't

- Do keep `id`s stable when you transform the array — reordering is keyed by
  `id`, not by position.
- Do validate and normalise names in your `onChange` handler if your backend
  needs snake_case or uniqueness; the editor itself never rewrites a name.
- Don't use a single shared `value` array for two builders; each editor owns
  its field identities.
