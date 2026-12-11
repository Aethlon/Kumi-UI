# Endpoint card

Compact selectable route row with method chip and auth badge. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/endpoint-card
```

## Usage

```tsx
import { EndpointCard } from "@kumi/ui/endpoint-card"

export default function EndpointCardDemo() {
  return (
    <EndpointCard
      method="GET"
      path="/v1/invoices"
      summary="List invoices"
      auth="bearer"
      latencyMs={42}
      onSelect={() => {}}
    />
  )
}
```

## API

- `method` — string. HTTP method; rendered as a fixed-width tinted mono chip.
- `path` — string. Route template, mono and truncated at 390px.
- `summary` — string. Optional one-line description under the path.
- `auth` — `"bearer" | "apiKey" | "oauth" | "public" | "none"`. Badge with lock glyph; public routes show an open lock. Default `"bearer"`.
- `deprecated` — boolean. Quiets the row and adds a Deprecated badge.
- `latencyMs` — number. Optional mono latency at `sm` and up.
- `selected` — boolean. Brand ring when active.
- `onSelect` — `() => void`. When set the row renders as a button with an accessible name (`METHOD path — summary`).
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- The accessible name spells out method, path and summary; selection uses `aria-pressed`.
- Auth is text plus glyph, never colour alone.
- Keyboard: `Tab` then `Enter`/`Space` selects a clickable row.

## Motion

- Hover is a 200ms eased colour tween (`--ease-snappy`); no spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Route lists, OpenAPI browsers and endpoint pickers.

## When not to use

- Operations needing version, tags and actions — use `api-card`.

## Related

- [`api-card`](#/docs/api-card) — API card
- [`api-playground`](#/docs/api-playground) — API playground

## Interaction notes

- Interactive cards are 44px targets with hover, focus-visible, and press (active scale/background) states; selection prints a selected word alongside aria-pressed. The example moves selection between endpoints every 2.6s.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
