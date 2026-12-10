import type * as React from "react"
import type { AuditActor, AuditStatus } from "../audit-card-pro/audit-card-pro.types"

export type AuditTrailKind = "creation" | "change" | "export" | "approval" | "flag" | "system"

export interface AuditTrailEntry {
  id: string
  actor: AuditActor
  action: string
  target?: string
  timestamp: string
  hash?: string
  status?: AuditStatus
  kind?: AuditTrailKind
  location?: string
}

export interface AuditTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  entries: AuditTrailEntry[]
}
