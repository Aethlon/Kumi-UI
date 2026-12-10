# Executor Panel

Tool executions for an executor agent: tool names and summaries, durations, exit codes for failures, and succeeded/failed telemetry including average duration.

## When to use

- Use it to show which tools an executor ran, how long they took, and which ones failed.
- Do not use it for streaming tool output — that belongs in a log/console surface.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Tool executions"` | Panel heading and secondary line |
| `runs` | `ExecutorRun[]` | — | Runs (`id`, `tool`, `status`, optional `summary`/`duration`/`exitCode`) |
| `onAdvanceRun` | `(id: string) => void` | — | When provided, each execution row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

State is always a text pill (`Queued`/`Running`/`Succeeded`/`Failed`) and failures also carry a text `EXIT <code>` marker, so nothing is color-only. Durations feed a plain-text average in the telemetry strip. Advance buttons are native buttons named `Advance run <tool>`, and transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do pass durations as `"<seconds>s"` strings (e.g. `"2.4s"`) so the average parses correctly.
- Don't hide a nonzero exit code — surface it; the rose `EXIT` marker is intentional signal, not decoration.
