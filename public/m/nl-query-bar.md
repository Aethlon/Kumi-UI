# NL query bar

A plain-language ask bar with submit flow, suggestion chips and a dotmatrix readout of the submitted query.

## Installation

```bash
npx shadcn@latest add @kumi/nl-query-bar
```

## Usage

```tsx
import { NlQueryBar } from "@kumi/ui/nl-query-bar"

return (
  <NlQueryBar
    suggestions={["Revenue by quarter", "Churn by segment"]}
    resultCount={128}
    onAsk={(query) => runQuery(query)}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `""` | Controlled or initial query text. |
| `onValueChange` | `(value: string) => void` | — | Called on every keystroke and suggestion pick. |
| `onAsk` | `(query: string) => void` | — | Called with the trimmed query on submit. |
| `suggestions` | `string[]` | — | Suggested questions as chips. |
| `resultCount` | `number` | — | Row count in the readout after submit. |
| `isLoading` | `boolean` | `false` | Disables the bar; button reads "Asking…". |
| `label` / `placeholder` | `string` | defaults above | Input label and placeholder. |

## Accessibility

- The input carries an accessible label; the readout is a polite live region.
- Ask is disabled while the query is empty or a query is running — never silently ignored.
- Suggestion chips are real buttons with visible focus rings.

## Motion

- Colour transitions ease with `--ease-snappy`; the loading spinner stops under reduced motion.

## When to use

- One-line natural-language entry points above a results surface.

## When not to use

- Structured filter forms — use form fields so constraints stay explicit.
