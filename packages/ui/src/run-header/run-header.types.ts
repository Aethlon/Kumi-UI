import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface RunHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onResize" | "title"> {
  /** Run title (entity name — always regular weight). */
  title: string
  /** Dotmatrix run id shown beside the title, e.g. "#4821". */
  runId?: string
  status?: WorkerStatusValue
  /** Overrides the canonical status label, e.g. "Cancelled". */
  statusLabel?: string
  /** Secondary line under the title (trigger, branch, owner). */
  subtitle?: string
  /** Extra dotmatrix meta appended to the subtitle line. */
  meta?: string
  /** Renders Pause/Resume, plus Retry/Cancel when callbacks are given. */
  showControls?: boolean
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  onRetry?: () => void
  onCancel?: () => void
  onBack?: () => void
  children?: React.ReactNode
}
