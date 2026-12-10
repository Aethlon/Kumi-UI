import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface RunDetailRun {
  /** Dotmatrix run id, e.g. "#4821". */
  id?: string
  title: string
  status: WorkerStatusValue
  summary?: string
  /** 0–100 completion; renders the Progress track when set. */
  progress?: number
  startedAt?: string
  duration?: string
  steps?: string
  tokens?: number
  cost?: string
  model?: string
  environment?: string
  /** Failure detail rendered in the error callout (failed runs). */
  error?: string
}

export interface RunDetailProps extends React.HTMLAttributes<HTMLElement> {
  run: RunDetailRun
  children?: React.ReactNode
}
