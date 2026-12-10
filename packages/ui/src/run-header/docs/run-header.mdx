# Run header

Run title bar: title with dotmatrix run id, meta line, shared status pill, and pause/resume, retry and cancel actions that wrap cleanly at small widths.

## Installation

```bash
npx shadcn@latest add @kumi/run-header
```

## Usage

```tsx
import { RunHeader } from "@kumi/ui/run-header"

export default function Demo() {
  return (
    <RunHeader
      title="Theme toggles wiring"
      runId="#4821"
      status="running"
      subtitle="triggered by Ava"
      meta="started 08:42"
      onRetry={() => retryRun()}
      onCancel={() => cancelRun()}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Run title (regular weight, truncated) |
| `runId` | `string` | — | Dotmatrix id beside the title |
| `status` / `statusLabel` | `WorkerStatusValue` / `string` | `idle` / canonical | Pill state and optional label override |
| `subtitle` / `meta` | `string` | — | Dotmatrix line under the title |
| `showControls` | `boolean` | `true` | Hides Pause/Resume (Retry/Cancel follow their callbacks) |
| `paused` / `defaultPaused` / `onPausedChange` | `boolean` / `boolean` / `(paused) => void` | `false` | Pause state, controlled or internal |
| `onRetry` / `onCancel` / `onBack` | `() => void` | — | Render their buttons only when given |
| `variant` | `default \| plain \| quiet` | `default` | Card, hairline-only, or borderless |

## Accessibility

- Every action is a real button; Pause/Resume carries `aria-pressed` and flips the pill to "Paused" in text.
- Title truncates rather than overflowing; actions wrap below the title at 390px.
- Focus rings remain visible; transitions stop under `prefers-reduced-motion`.

## Motion

- Status changes tween through the shared `worker-status` indicator (dot pop + label swap); the pill is keyed so running → paused → done restarts cleanly.
- Pause/Resume swaps its icon with a 240ms eased pop, and the control row staggers in once on mount (`s02-list-in`, ≤290ms).
- Controls keep press feedback (`active:scale`) and focus rings, and grow to 44px touch targets on phones. Reduced motion collapses all tweens to the end state.

## When to use

- The top of a run detail view, above `run-detail` content.

## When not to use

- A compact table row — use `run-list` rows instead.

## Related

- [`run-detail`](#/docs/run-detail) — Run detail
- [`run-list`](#/docs/run-list) — Run list
