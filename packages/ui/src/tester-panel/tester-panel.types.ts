export type TesterCaseStatus = "pending" | "running" | "passed" | "failed" | "skipped"

export interface TesterCase {
  id: string
  name: string
  /** Suite or spec file the case belongs to, rendered in dotmatrix type. */
  suite?: string
  /** Wall-clock duration line (for example "1.2s"). */
  duration?: string
  status: TesterCaseStatus
}

export interface TesterPanelProps {
  title?: string
  subtitle?: string
  cases: TesterCase[]
  /** When provided, each test row gets an advance button. */
  onAdvanceCase?: (id: string) => void
  className?: string
}
