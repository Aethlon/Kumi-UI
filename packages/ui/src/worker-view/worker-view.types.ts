import type * as React from "react"

export type WorkerViewStatus = "online" | "busy" | "idle" | "offline"

export interface WorkerViewWorker {
  /** Stable worker identifier. */
  id: string
  /** Worker display name. */
  name: string
  /** Optional role or queue the worker serves. */
  role?: string
  /** Presence / activity status. Defaults to `"idle"`. */
  status?: WorkerViewStatus
  /** Load percent, 0–100. Clamped for display. */
  load: number
  /** Tasks currently assigned, when known. */
  tasks?: number
}

export interface WorkerViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Workers"`. */
  title?: string
  /** Workers to render, in order. */
  workers?: WorkerViewWorker[]
  /** Empty-state copy. Defaults to `"No workers"`. */
  emptyLabel?: string
}
