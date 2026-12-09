import type * as React from "react"

export type GenerationCardStatus = "ready" | "loading" | "failed"
export type GenerationCardTone = "sky" | "emerald" | "amber" | "violet" | "cyan" | "rose" | "orange"

export interface GenerationCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  prompt: string
  seed?: number | string
  model?: string
  styleLabel?: string
  status?: GenerationCardStatus
  /** 0–100, shown with the Progress primitive while loading. */
  progress?: number
  tone?: GenerationCardTone
  imageLabel?: string
  selected?: boolean
  onSelect?: () => void
  onUpscale?: () => void
  onVary?: () => void
  onDownload?: () => void
}
