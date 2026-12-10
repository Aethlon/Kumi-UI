import type * as React from "react"

export type TestRunPanelSuiteState = "pass" | "fail" | "running" | "pending"

export interface TestRunPanelSuite {
  id: string
  name: string
  passed: number
  failed: number
  skipped?: number
  total?: number
  state?: TestRunPanelSuiteState
  duration?: string
}

export interface TestRunPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  suites: TestRunPanelSuite[]
  title?: string
  running?: boolean
  onRerun?: () => void
}
