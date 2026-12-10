import type * as React from "react"

export type LintResultCardSeverity = "error" | "warning" | "info"

export interface LintResultCardFinding {
  id: string
  rule: string
  message: string
  severity: LintResultCardSeverity
  file?: string
  line?: number
  column?: number
}

export interface LintResultCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  findings: LintResultCardFinding[]
  title?: string
  onFindingSelect?: (finding: LintResultCardFinding) => void
}
