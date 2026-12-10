import type * as React from "react"

export type ComplianceStatus = "pass" | "fail" | "warning" | "pending"

export interface ComplianceControl {
  id: string
  label: string
  framework?: string
  status: ComplianceStatus
  detail?: string
}

export interface CompliancePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  controls: ComplianceControl[]
  onControlSelect?: (control: ComplianceControl) => void
}
