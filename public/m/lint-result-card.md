# Lint Result Card

Lint findings with severity badges, rule names, and `file:line:column` locations. Pass `onFindingSelect` to make each row a button that jumps the editor to the finding.

## Installation

```bash
npx shadcn@latest add @kumi/lint-result-card
```

## Usage

```tsx
import { LintResultCard } from "@kumi/ui/lint-result-card"

<LintResultCard
  findings={[{ id: "f1", rule: "no-unused-vars", message: "'theme' is never used", severity: "error", file: "src/a.ts", line: 12, column: 9 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `findings` | `LintResultCardFinding[]` | — | `{ id, rule, message, severity, file?, line?, column? }` rows |
| `title` | string | `"Lint results"` | Panel heading |
| `onFindingSelect` | `(finding) => void` | — | Renders each row as a button when provided |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` for sidebars.

Severity is a per-finding badge: `error` (destructive), `warning` (secondary), `info` (outline) — always spelled out in text, never colour alone.

## Accessibility

- Rows are native buttons when `onFindingSelect` is set: `Tab` to reach, `Enter`/`Space` to activate, visible focus ring.
- Severity icons are `aria-hidden`; the badge text and dotmatrix location carry the information.

## Motion

- Findings cascade in with `s02-list-in` (stagger capped at ~300ms); the severity counts and empty state replay a short pop when they change.
- Selecting a row keeps a visible highlight (`aria-pressed`) with a `150ms` `--ease-snappy` background tween; severity tiles and badges tween their tone when a finding changes.
- Rows are 44px on touch and compress from `sm:` up; every transition is disabled under `prefers-reduced-motion`.

## Do / Don't

- Do keep messages to one line; put full diagnostics behind the select action.
- Don't encode severity only in the icon tint — the badge already spells it.

## Related

- [`test-results-card`](#/docs/test-results-card) — Per-test outcomes
- [`diagnostics-card`](#/docs/diagnostics-card) — Broader diagnostics summary
