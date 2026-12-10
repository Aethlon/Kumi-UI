import type * as React from "react"

export type PrStatusCheckState = "pass" | "fail" | "running" | "pending" | "skipped"

export interface PrStatusCheck {
  id: string
  name: string
  state: PrStatusCheckState
  duration?: string
  detail?: string
}

export interface PrStatusProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  checks: PrStatusCheck[]
  title?: string
  onRerun?: () => void
}
