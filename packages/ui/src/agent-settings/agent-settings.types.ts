import type * as React from "react"

export interface AgentSettingsValues {
  model: string
  temperature: number
  maxSteps: number
  autoApproveTools: boolean
  streaming: boolean
}

export interface AgentSettingsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Initial values for the uncontrolled panel. */
  defaultValue?: Partial<AgentSettingsValues>
  /** Controlled values. When provided, edits still fire callbacks. */
  value?: AgentSettingsValues
  /** Selectable model ids shown as chips. */
  models?: string[]
  disabled?: boolean
  onChange?: (values: AgentSettingsValues) => void
  onSave?: (values: AgentSettingsValues) => void
}
