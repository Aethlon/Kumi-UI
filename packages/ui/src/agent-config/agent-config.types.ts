import type * as React from "react"

export interface AgentConfigRow {
  label: string
  value: React.ReactNode
  detail?: string
}

export interface AgentConfigProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  model?: string
  temperature?: number
  maxSteps?: number
  tools?: string[]
  autoApproveTools?: boolean
  streaming?: boolean
  budget?: string
  /** Full row override. When set, the built-in model rows are replaced. */
  rows?: AgentConfigRow[]
}
