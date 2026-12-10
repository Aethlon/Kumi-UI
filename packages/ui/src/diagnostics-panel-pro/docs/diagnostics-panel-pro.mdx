# Diagnostics Panel Pro

The pro diagnostics panel: grouped pass/warn/fail checks with durations, a counts summary with fail/warn badges, a last-run label, and a **Run checks** control that replays the pending state before settling. Ungrouped checks render without a heading.

## Installation

```bash
npx shadcn@latest add @kumi/diagnostics-panel-pro
```

## Usage

```tsx
import { DiagnosticsPanelPro } from "@kumi/ui/diagnostics-panel-pro"

return (
  <DiagnosticsPanelPro
    lastRunAt="08:42"
    checks={[
      { id: "api", label: "API reachable", status: "pass", detail: "42 ms", group: "Network" },
      { id: "db", label: "Database", status: "warn", detail: "Replica lag 41s", group: "Storage" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Diagnostics"` | Panel heading. |
| `checks` | `DiagnosticsProCheck[]` | `[]` | `id`, `label`, `status` (`pass`/`fail`/`warn`/`pending`), `detail?`, `duration?`, `group?`. |
| `runDurationMs` | `number` | `650` | Pending duration for a run. |
| `onRunComplete` | `(checks) => void` | — | Fires when a run settles. |
| `lastRunAt` | `string` | — | Dotmatrix last-run label in the header. |
| `disabled` | `boolean` | `false` | Blocks the run control. |
| `children` | `ReactNode` | — | Footer under the check list. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Every row pairs its icon with a printed status word; the summary and last-run label are announced politely. While running, rows read `Pending` and the run button is disabled.

## Motion

- Pending spinners use `animate-spin` with `motion-reduce:animate-none`; the run timer always cleans up on unmount.
- Results re-stagger after each run, the summary and badges pop on change, and status icons tween between pending and settled.

## When to use

- Readiness / diagnostics panels with grouped probe results and re-runs.

## When not to use

- Passive scheduled checks — use `watchdog-panel`; flat message lists — use `diagnostics-panel`.
