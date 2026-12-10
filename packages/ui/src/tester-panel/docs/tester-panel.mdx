# Tester Panel

Test results for a tester agent: per-case status pills (`Pending`, `Running`, `Passed`, `Failed`, `Skipped`), suite and duration in dotmatrix type, and pass-rate telemetry.

## When to use

- Use it to show a suite's outcome case by case, especially while runs are still in flight.
- Do not use it for failure stack traces or logs — link to those from the case instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Test results"` | Panel heading and secondary line |
| `cases` | `TesterCase[]` | — | Cases (`id`, `name`, `status`, optional `suite`/`duration`) |
| `onAdvanceCase` | `(id: string) => void` | — | When provided, each test row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Outcome is always a text pill (never color alone); the pass rate counts passed over passed+failed only, so pending and skipped cases do not distort it. Advance buttons are native buttons named `Advance test <name>` with 44px touch targets, the meter announces resolved/total cases, and transitions collapse under `prefers-reduced-motion`.

## Motion

- Case rows stage in on mount (`s02-list-in`, ≤290ms total) and each row exposes `data-status` so status changes are inspectable.
- Telemetry numbers (passed, failed, skipped, pass rate) roll in on change with a keyed 240ms tween; the resolve meter fills with `--ease-smooth` and a `--brand` indicator.
- Status pills animate their dot/icon swap; rows ease their background over 150ms.
- `prefers-reduced-motion` collapses every tween to its final state.

## Do / Don't

- Do keep `name` as the spec sentence and `suite` as the file path.
- Don't count `skipped` as failed in your own reporting — the panel keeps them separate for a reason.
