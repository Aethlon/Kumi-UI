# API card

Operation summary with method, path, version, auth and tags. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/api-card
```

## Usage

```tsx
import { ApiCard } from "@kumi/ui/api-card"

export default function ApiCardDemo() {
  return (
    <ApiCard
      name="Create invoice"
      method="POST"
      path="/v1/invoices"
      description="Creates a draft invoice."
      version="v1.4"
      auth="Bearer"
      tags={["billing"]}
      onTry={() => {}}
    />
  )
}
```

## API

- `name` — string. Operation title.
- `method` — HTTP method; rendered as a tinted mono chip.
- `path` — string. Route, mono and truncated at 390px.
- `description` — string. One-line summary.
- `version` — string. Mono badge, e.g. `v1.4`.
- `auth` — string. Auth scheme label with a lock glyph, e.g. `Bearer`.
- `tags` — string[]. Ghost mono badges.
- `stability` — `"stable" | "beta" | "experimental"`. Default `"stable"`.
- `deprecated` — boolean. Shows a Deprecated badge and quiets the card.
- `onTry` / `onOpen` — `() => void`. Render "Try it" / "Docs" actions when set.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Method is text, not colour alone; the path keeps a `title` for the full route.
- Actions are real buttons with focus-visible rings.
- Keyboard: `Tab` reaches Docs and Try it in DOM order.

## Motion & touch

- The method chip is printed text tinted per method (`--rx-*`/`--brand`), never colour alone; the card border lifts on hover/focus-within equivalents and the path truncates inside its own row at 390px.
- Docs / Try it are real buttons with visible focus rings and 44px coarse-pointer height.
- The example autoplays a calm 2.6s cycle through operations, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Motion

- Hover transitions are 200ms eased tweens (`--ease-snappy`); no spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Catalogues and operation lists where each endpoint needs context.

## When not to use

- Dense route tables — use the compact `endpoint-card` row.

## Related

- [`endpoint-card`](#/docs/endpoint-card) — Endpoint card
- [`schema-viewer`](#/docs/schema-viewer) — Schema viewer
