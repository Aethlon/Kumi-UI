# Perf Budget

Performance budgets as pass/fail bars: current against limit in dotmatrix, percent used, headroom left (or amount over), and a PASS/FAIL badge. Bars are emerald inside budget and rose over it.

## Installation

```bash
npx shadcn@latest add @kumi/perf-budget
```

## Usage

```tsx
import { PerfBudget } from "@kumi/ui/perf-budget"

export function BudgetDemo() {
  return (
    <PerfBudget
      budgets={[
        { id: "js", label: "JavaScript", current: 182, budget: 200, unit: "KB" },
        { id: "css", label: "CSS", current: 64, budget: 50, unit: "KB" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `budgets` | `PerfBudgetItem[]` | `[]` | Rows with `current`, `budget` and optional `unit` |
| `title` | `string` | `"Performance budget"` | Card heading; header shows a passing count |
| `formatValue` | `(value, unit?) => string` | `"<value> <unit>"` | Amount formatter |
| `emptyLabel` | `string` | `"No budgets set"` | Empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Each bar is a labelled `Progress` (`"<label> uses <n> percent of its budget, passing/failing"`); the verdict is a text badge, never colour alone.

## Motion

- Bars grow from zero once on mount and the list staggers in (`s02-list-in`, ≤300ms total); fills then tween with value changes (300–500ms, `--ease-smooth`). Percent-used and the passing count pop when they change. Under `prefers-reduced-motion` every bar renders at its final width instantly.

## When to use

- Bundle budgets, image weight limits, request-count budgets in CI dashboards.

## When not to use

- Score summaries without limits — use `PerfCard`.
