import type * as React from "react"

export type TestResultsCardTestState = "pass" | "fail" | "skip"

export interface TestResultsCardTest {
  id: string
  name: string
  state: TestResultsCardTestState
  duration?: string
  error?: string
}

export type TestResultsCardFilter = "all" | "pass" | "fail" | "skip"

export interface TestResultsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  tests: TestResultsCardTest[]
  title?: string
  filterable?: boolean
}
