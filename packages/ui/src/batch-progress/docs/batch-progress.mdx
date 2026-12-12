# Batch Progress

Dotted-matrix progress for parallel batches or runs — one labelled row per batch with a dot-matrix bar, live counts and a status-toned fill.

## When to use

- Use it to show several concurrent batches (engine queries, daily runs, claim checks) with independent counts and outcomes.
- Do not use it for a single upload or download (use Progress), or for multi-segment capacity splits (use Capacity Bar).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/batch-progress
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { BatchProgress } from "@kumi/ui/batch-progress"

export function RunsCard() {
  return (
    <BatchProgress
      items={[
        { id: "asking", label: "Asking engines", current: 18, total: 48, status: "running", meta: "ChatGPT, Claude" },
        { id: "daily", label: "Daily run", current: 48, total: 48, status: "done", elapsed: "4 min" },
        { id: "claims", label: "Checking claims", current: 30, total: 48, status: "failed" },
        { id: "weekly", label: "Weekly report", current: 12, total: 48, status: "idle" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BatchProgressItem[]` | `—` | Batch rows to render. Empty renders nothing. |
| `cells` | `number` | `96` | Dot columns per bar (two rows of dots). |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and row spacing. |
| className | string | — | Merged after the component classes |

### Item fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable row identity. |
| `label` | `string` | `—` | Row title, e.g. the batch or run name. |
| `current` | `number` | `—` | Completed units (clamped to `total` for display). |
| `total` | `number` | `—` | Total units in the batch. |
| `status` | `"idle" \| "running" \| "done" \| "failed"` | `"idle"` | Fill tone and trailing note. |
| `meta` | `string` | `—` | Trailing muted text for running/idle rows. |
| `elapsed` | `string` | `"Done"` | Trailing text for done rows, e.g. `"4 min"`. Failed rows derive `"<remaining> failed"`. |

## Variants

- `variant="quiet"` drops the card chrome so the rows can sit inside another surface.
- `size` adjusts density only; the progressbar semantics are identical at every size.
- Fill tones follow status, vivid like a neon instrument: violet (brand) while running with a white leading column and a breathing wave across the filled dots, emerald when done, neon rose when failed, cobalt while idle.

## Accessibility

- Each bar exposes `role="progressbar"` with `aria-label` (the row label), `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and a human-readable `aria-valuetext` (`"<current> of <total>"`).
- The dots themselves are decorative (`aria-hidden`); counts and trailing notes carry the meaning in text.
- The running-row pulse and cell fade-ins collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- Counts use tabular figures; all text stays `font-normal`.

## Do / Don't

- Do keep `current` honest — clamp is a display safeguard, not a data fixer.
- Do restate state in text (elapsed, failed count, meta) — never convey status by colour alone.
- Don't use more than one of these cards to represent the same underlying batches.
- Don't animate `current` with timers in the component; drive it from your own run state (see the example's Advance button).
