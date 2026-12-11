# Config viewer

Searchable key/value configuration with type chips and JSON copy. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/config-viewer
```

## Usage

```tsx
import { ConfigViewer } from "@kumi/ui/config-viewer"

export default function ConfigViewerDemo() {
  return (
    <ConfigViewer
      config={{
        server: { host: "0.0.0.0", port: 8080, tls: true },
        database: { host: "db.internal", port: 5432 },
      }}
    />
  )
}
```

## API

- `config` — `Record<string, unknown>`. Nested objects flatten to dot paths (`server.port`); the first segment becomes the group.
- `entries` — `ConfigEntry[]`. Explicit rows; takes precedence over `config`. A `ConfigEntry` is `{ key, value, type?, group?, description? }`.
- `title` — string. Default `"Configuration"`.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

Search matches key, value and description. "Copy JSON" writes the currently visible entries as a flat JSON object; each row copies `key=value`.

## Accessibility

- Rows are a list; type is text on a chip, never colour alone.
- Search and group filter are labelled; copy buttons are labelled per key.
- Keyboard: `Tab` through search, group filter, copy-all and row copy buttons.

## Motion

- Transitions are eased tweens only — never spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Settings/diagnostics pages where operators hunt for one key among many.

## When not to use

- Secret-bearing env vars — use `env-viewer-pro` so values stay masked.

## Related

- [`env-viewer-pro`](#/docs/env-viewer-pro) — Env viewer pro
- [`json-view`](#/docs/json-view) — JSON view
- [`key-value-editor`](#/docs/key-value-editor) — Key value editor

## Motion & interaction

Rows and copy targets are at least 44px; filtered rows cascade in on mount and copied checks pop. The root exposes data-count for the visible entry count. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
