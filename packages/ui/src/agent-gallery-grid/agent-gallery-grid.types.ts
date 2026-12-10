import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentGalleryStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentGalleryItem {
  id: string
  name: string
  role?: string
  /** One-line tagline under the visual plate. */
  tagline?: string
  model?: string
  /** Dotmatrix footer telemetry, e.g. "RUN #A013F". */
  meta?: string
  status?: AgentGalleryStatus
  tone?: AgentTone
}

export interface AgentGalleryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  agents?: AgentGalleryItem[]
  title?: string
  label?: string
  emptyLabel?: string
  /** When provided, each card gets an "Open" footer button. */
  onOpen?: (agent: AgentGalleryItem) => void
  children?: React.ReactNode
}
