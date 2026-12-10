# Key findings

A numbered panel of intelligence findings, each with a severity badge, icon and dotmatrix source/score meta.

## Installation

```bash
npx shadcn@latest add @kumi/key-findings
```

## Usage

```tsx
import { KeyFindings } from "@kumi/ui/key-findings"

return (
  <KeyFindings
    heading="Key findings"
    description="Signals that need a decision this week."
    findings={[
      { id: "F-101", title: "Conversion dropped 8%", severity: "critical", score: 92, source: "funnel" },
      { id: "F-102", title: "Search latency improved", severity: "info" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `findings` | `KeyFinding[]` | — | Numbered findings in display order. |
| `heading` | `string` | `"Key findings"` | Panel heading. |
| `description` | `string` | — | Supporting line under the heading. |
| `emptyMessage` | `string` | `"No findings to show."` | Shown when `findings` is empty. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding scale. |

`KeyFinding` is `{ id, title, detail?, severity, score?, source? }` with
`severity` one of `critical | high | medium | low | info`.

## Accessibility

- Findings render as an ordered list, so position is announced as well as printed in dotmatrix.
- Severity is always a text badge plus an icon — never colour alone.
- Scores and sources use the dotmatrix face so figures align while scanning.

## Motion

- Row hover is a colour transition eased with `--ease-snappy`; nothing animates layout.
- Static under `prefers-reduced-motion`.

## When to use

- Surfacing the few signals a reader must act on first.

## When not to use

- Long result sets — use `query-result-card` or a table for exhaustive rows.
