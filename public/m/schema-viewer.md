# Schema viewer

Fields table with types, required flags, defaults and JSON Schema copy. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/schema-viewer
```

## Usage

```tsx
import { SchemaViewer } from "@kumi/ui/schema-viewer"

export default function SchemaViewerDemo() {
  return (
    <SchemaViewer
      title="Create invoice"
      fields={[
        { name: "customer_id", type: "string", required: true, description: "Workspace customer" },
        { name: "currency", type: "string", description: "ISO currency code", defaultValue: '"usd"' },
      ]}
    />
  )
}
```

## API

- `title` — string. Default `"Schema"`. Also used as the copied JSON Schema title.
- `description` — string. Optional summary under the header.
- `fields` — `{ name, type, required?, description?, defaultValue?, deprecated? }[]`.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

The copy button writes a JSON Schema object: `properties` carry each field's `type`, `description` and `default`, and `required` lists required field names.

## Accessibility

- A real table with header cells; the table scrolls horizontally inside the card at 390px.
- Copy is a labelled icon button; the label flips to "Copied" after a successful write.
- Keyboard: `Tab` reaches the copy button; required state is text, not colour alone.

## Motion

- Transitions are eased tweens only — never spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Documenting request/response shapes next to an endpoint.

## When not to use

- Editing schemas — this surface is read-only; use a form builder.

## Related

- [`api-card`](#/docs/api-card) — API card
- [`json-view`](#/docs/json-view) — JSON view
