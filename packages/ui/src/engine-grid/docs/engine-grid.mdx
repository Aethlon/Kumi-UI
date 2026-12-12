# Engine Grid

A grid of AI engine and model status cells — one bordered cell per engine with a neon status dot, latency and uptime telemetry, and a dotmatrix summary in the card header.

## When to use

- Use it to show the health of a fleet of engines or models (chat, embedding, rerank, vision) at a glance, with per-engine latency and uptime.
- Do not use it for a single model picker (use Select or Combobox), or for per-request progress (use Batch Progress).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/engine-grid
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { EngineGrid } from "@kumi/ui/engine-grid"

export function EnginesCard() {
  return (
    <EngineGrid
      engines={[
        { id: "gpt", name: "GPT-5", status: "online", latencyMs: 240, uptime: "99.9%" },
        { id: "claude", name: "Claude Sonnet", status: "online", latencyMs: 312, uptime: "99.8%" },
        { id: "gemini", name: "Gemini Pro", status: "degraded", latencyMs: 890, uptime: "97.4%" },
        { id: "mistral", name: "Mistral Large", status: "offline", meta: "Maintenance" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `engines` | `EngineCell[]` | `—` | Engine cells to render. Empty renders nothing. |
| `title` | `string` | `"Engines"` | Card title shown at the left of the header. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card, grid gap and cell padding. |
| className | string | — | Merged after the component classes |

### Cell fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable cell identity. |
| `name` | `string` | `—` | Engine or model name, e.g. `"GPT-5"`. |
| `status` | `"online" \| "running" \| "degraded" \| "offline"` | `—` | Dot tone and header summary count. |
| `latencyMs` | `number` | `—` | Round-trip latency, shown as `"<n> ms"` (rounded). |
| `uptime` | `string` | `—` | Uptime readout, e.g. `"99.9%"`. |
| `meta` | `string` | `—` | Extra muted telemetry text, e.g. `"Maintenance"`. Shown after latency/uptime; a cell with only `meta` shows just that. |

The telemetry line joins whichever of `latencyMs`, `uptime` and `meta` are present with `" · "`. A cell with none of them falls back to its status word.

## Variants

- `variant="quiet"` drops the card chrome so the grid can sit inside another surface.
- `size` adjusts density only; the grid (`grid-cols-2` on mobile, `sm:grid-cols-3` from the `sm` breakpoint) and semantics are identical at every size.
- Dot tones follow status, vivid like a neon instrument: emerald when online, violet (brand) with a breathing pulse and glow while running, amber when degraded, muted foreground when offline.

## Accessibility

- The header summary restates counts in text (e.g. `"5 online · 1 degraded"`), and each cell carries a visually hidden status word, so state is never conveyed by colour alone. The dots themselves are decorative (`aria-hidden`).
- Cells are exposed as a list (`role="list"` / `role="listitem"`) labelled by the card title.
- The running-dot pulse is `motion-safe` only, so it collapses under `prefers-reduced-motion`; latency and uptime text is unaffected.
- Empty `engines` renders nothing — no empty card shell.
- Telemetry uses `font-dotmatrix` with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do keep `latencyMs` and `uptime` honest — the cell rounds latency for display, it does not smooth it.
- Do restate state in text (the header summary, per-cell status, `meta`) — never convey status by colour alone.
- Don't use more than one of these cards to represent the same underlying fleet.
- Don't animate `status` or `latencyMs` with timers in the component; drive them from your own fleet state (see the example's Simulate traffic button).
