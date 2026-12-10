import type * as React from "react"

export interface TaskRoutingRule {
  id: string
  /** Human rule name, e.g. "Docs to Archivist". */
  name: string
  /** Match condition in plain words, e.g. "path ends with .mdx". */
  condition: string
  /** Destination worker or queue label. */
  destination: string
  /** Evaluation order; lower runs first. Rendered as dotmatrix position. */
  priority?: number
  enabled?: boolean
  /** Dotmatrix match counter, e.g. "128 today". */
  matched?: string
}

export interface TaskRouterProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  subtitle?: string
  rules: TaskRoutingRule[]
  /** Fired when a rule switch toggles. Omit for built-in toggle state. */
  onToggleRule?: (ruleId: string, enabled: boolean, rule: TaskRoutingRule) => void
  children?: React.ReactNode
}
