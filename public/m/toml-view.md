# TOML view

Formatted TOML with table sections, filename header and copy. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/toml-view
```

## Usage

```tsx
import { TomlView } from "@kumi/ui/toml-view"

export default function TomlViewDemo() {
  return (
    <TomlView
      filename="kumi.toml"
      data={{ title: "kumi-web", debug: true, database: { host: "localhost", port: 5432 } }}
    />
  )
}
```

## API

- `data` — unknown. Plain objects serialize scalars first, then `[table]` sections (one nesting level deep); arrays render inline.
- `code` — string. Pre-formatted TOML text, rendered as-is.
- `filename` — string. Header title. Default `"config.toml"`.
- `title` — string. Overrides the header title.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Code is a labelled copy surface (CodeBlock copy button: "Copy code").
- Code scrolls horizontally inside the card at 390px; the page never widens.
- Keyboard: `Tab` reaches the copy button.

## Motion

- Transitions are eased tweens only — never spring physics.
- The code body re-enters once per document (`s02-pop-in`, keyed by the rendered text); the `N LINES` readout re-keys with a check pop when the count changes.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Cargo/Rust tooling config, service config and other TOML shown read-only.

## When not to use

- Indentation-based config — use `yaml-view`; payloads — use `json-view`.

## Related

- [`yaml-view`](#/docs/yaml-view) — YAML view
- [`json-view`](#/docs/json-view) — JSON view
- [`code-block`](#/docs/code-block) — Code block
