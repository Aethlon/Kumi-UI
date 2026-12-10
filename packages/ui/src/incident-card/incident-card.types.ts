import type * as React from "react"

export type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4"

export type IncidentStatus = "investigating" | "identified" | "monitoring" | "resolved"

export interface IncidentResponder {
  /** Stable key for the responder. */
  id: string
  /** Display name, used for the avatar label. */
  name: string
  /** Short initials shown in the fallback. */
  initials: string
  /** Optional role, e.g. "Incident lead". */
  role?: string
}

export interface IncidentCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Incident title. */
  title: string
  /** Severity level. */
  severity: IncidentSeverity
  /** Incident status. */
  status: IncidentStatus
  /** When the incident started, dotmatrix label, e.g. "08:42". */
  startedAt?: string
  /** Elapsed time label, dotmatrix, e.g. "24m". */
  duration?: string
  /** One-line summary under the header. */
  summary?: string
  /** Responders shown as an avatar group. */
  responders?: IncidentResponder[]
  /** Footer content under the responder row. */
  children?: React.ReactNode
}
