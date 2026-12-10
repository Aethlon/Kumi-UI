import type * as React from "react"

export type AuditResult = "success" | "failure" | "denied"

/** One audit record: who did what, to what, when, with what outcome. */
export interface AuditEntry {
  id: string
  time: string
  actor: React.ReactNode
  action: React.ReactNode
  target?: React.ReactNode
  result?: AuditResult
}

export interface AuditTableLabels {
  time?: string
  actor?: string
  action?: string
  target?: string
  result?: string
  success?: string
  failure?: string
  denied?: string
}

export interface AuditTableProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: AuditEntry[]
  caption?: React.ReactNode
  labels?: AuditTableLabels
  emptyMessage?: React.ReactNode
}
