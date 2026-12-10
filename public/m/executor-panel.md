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

Rows lead with a status dot in the telemetry hues (emerald succeeded, sky running, rose failed, muted queued) while the pill and the `EXIT <code>` badge keep the state in words. Durations feed a plain-text average in the telemetry strip, and the success percentage is printed beside the progress bar. Advance buttons are native buttons named `Advance run <tool>` with a 44px touch target on phones.

## Motion

- The run list staggers once on mount; status pills and count values pop when they change; row hover and focus ease at 150ms.
- The example autoplays a run advancing every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Do / Don't

- Do pass durations as `"<seconds>s"` strings (e.g. `"2.4s"`) so the average parses correctly.
- Don't hide a nonzero exit code — surface it; the rose `EXIT` marker is intentional signal, not decoration.
