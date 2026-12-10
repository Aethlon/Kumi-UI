# Worker status

Status pill or dot-plus-label for a worker or run. Colour always arrives with written text, never alone.

## Installation

```bash
npx shadcn@latest add @kumi/worker-status
```

## Usage

```tsx
import { WorkerStatus } from "@kumi/ui/worker-status"

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      <WorkerStatus status="running" />
      <WorkerStatus status="waiting" appearance="plain" label="Awaiting review" />
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `running \| waiting \| queued \| done \| failed \| paused \| idle \| offline` | `idle` | Semantic state; drives dot and text colour |
| `appearance` | `pill \| plain` | `pill` | Tinted pill, or bare dot plus label for dense rows |
| `size` | `sm \| md` | `sm` | Dotmatrix label size |
| `label` | `string` | canonical per status | Overrides the default label (`waiting` reads "Needs you") |
| `children` | `ReactNode` | — | Custom label content, wins over `label` |
| `className` | `string` | — | Merged onto the root span |

## Motion

- A status change tweens the indicator: the dot pops in (240ms) and the label fades up (200ms), both `--ease-snappy`. Colour, ring and background transition over 200ms.
- Running and waiting dots breathe with the calm token keyframe (paused on phones and stopped entirely under `prefers-reduced-motion`).
- Re-toggling mid-tween remounts the indicator by status, so the entrance restarts cleanly instead of flashing the end state.

## Accessibility

- State is written out in text; the dot is `aria-hidden` decoration.
- Long labels truncate inside `max-w-full`, so the pill never pushes a row wider than its container.
- Every transition is `motion-reduce:transition-none` and every entrance is gated behind `motion-safe`, so the final state always renders with animations off.
- No interaction of its own — wrap it in a real button when the row is selectable.

## When to use

- Worker rows, run headers and queue rows that need one shared status vocabulary.

## When not to use

- Presence (online/away) for people — use `status-indicator` instead.

## Related

- [`worker-row`](#/docs/worker-row) — Worker row
- [`run-header`](#/docs/run-header) — Run header
