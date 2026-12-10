import type * as React from "react"

export interface PerfBudgetItem {
  /** Stable budget identifier. */
  id: string
  /** Budget label, e.g. `"JavaScript"`. */
  label: string
  /** Current measured amount. */
  current: number
  /** Budget limit in the same unit. */
  budget: number
  /** Unit suffix, e.g. `"KB"`. */
  unit?: string
}

export interface PerfBudgetProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Performance budget"`. */
  title?: string
  /** Budget rows to judge pass/fail. */
  budgets?: PerfBudgetItem[]
  /** Amount formatter; receives the value and unit. */
  formatValue?: (value: number, unit?: string) => string
  /** Empty-state copy. Defaults to `"No budgets set"`. */
  emptyLabel?: string
}
