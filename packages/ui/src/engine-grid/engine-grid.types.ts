import type * as React from "react"

export type EngineStatus = "online" | "running" | "degraded" | "offline"

export interface EngineCell {
  /** Stable cell identity. */
  id: string
  /** Engine or model name, e.g. "GPT-5". */
  name: string
  /** Cell state; drives the status dot tone. */
  status: EngineStatus
  /** Round-trip latency in milliseconds, shown as "<n> ms". */
  latencyMs?: number
  /** Uptime readout, e.g. "99.9%". */
  uptime?: string
  /** Extra muted telemetry text, e.g. "Maintenance". Shown after latency/uptime. */
  meta?: string
}

export interface EngineGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Engine cells to render. Empty renders nothing. */
  engines: EngineCell[]
  /** Card title shown at the left of the header. Defaults to "Engines". */
  title?: string
}
