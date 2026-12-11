# JSON view

Formatted JSON with tree folding, raw mode and copy. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/json-view
```

## Usage

```tsx
import { JsonView } from "@kumi/ui/json-view"

export default function JsonViewDemo() {
  return (
    <JsonView
      filename="payload.json"
      data={{ id: "inv_1042", amount: 4200, customer: { email: "billing@acme.dev" } }}
    />
  )
}
```

## API

- `data` — unknown. Structured value; pretty-printed and rendered as a foldable tree.
- `code` — string. Pre-formatted JSON text; renders raw-only when `data` is absent.
- `filename` — string. Header title. Default `"payload.json"`.
- `title` — string. Overrides the header title.
- `defaultMode` — `"tree" | "raw"`. Default `"tree"` when `data` is given.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

Tree nodes fold per key (`aria-expanded` carets); values are tinted by type with semantic tokens. Copy writes the pretty-printed JSON.

## Accessibility

- Fold toggles are buttons labelled Collapse/Expand with the key name; `Tab` + `Enter`/`Space` operates them.
- The Tree/Raw switch is a labelled segmented group; copy is a labelled icon button.
- Code scrolls horizontally inside the card at 390px; the page never widens.

## Motion

- Transitions are eased tweens only (`--ease-snappy`); no spring physics.
- `prefers-reduced-motion` is honoured globally.

- Subtrees reveal and fold with a grid-template-rows 0fr -> 1fr tween plus opacity, carets rotate, tree/raw modes crossfade, and the copy action pops to a check. Long JSON scrolls inside its own container. The example cycles payloads every 2.6s until touched.

## When to use

- Payloads, responses and config JSON that readers need to fold and copy.

## When not to use

- Editable JSON — use `json-editor`; generic code — use `code-block`.

## Related

- [`code-block`](#/docs/code-block) — Code block
- [`yaml-view`](#/docs/yaml-view) — YAML view
- [`webhook-detail`](#/docs/webhook-detail) — Webhook detail
