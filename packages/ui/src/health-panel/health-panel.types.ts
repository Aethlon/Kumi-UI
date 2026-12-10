import type * as React from "react"

export type ServiceHealthStatus = "healthy" | "degraded" | "down" | "maintenance"

export interface ServiceHealth {
  /** Stable key for the service tile. */
  id: string
  /** Service name. */
  name: string
  /** Current health state. */
  status: ServiceHealthStatus
  /** Latency in milliseconds, shown in dotmatrix when present. */
  latencyMs?: number
  /** Uptime label, shown in dotmatrix when present, e.g. "99.98%". */
  uptime?: string
}

export interface HealthPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Panel heading. Defaults to "Service health". */
  title?: string
  /** Services shown in the grid. */
  services?: ServiceHealth[]
  /** Footer content under the grid. */
  children?: React.ReactNode
}
