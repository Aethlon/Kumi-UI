import type * as React from "react"

export interface AudioSpectrumProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** Band magnitudes 0-1, low to high. Defaults to a 36-band sample. */
  values?: number[]
  progress?: number
  defaultProgress?: number
  onProgressChange?: (progress: number) => void
  duration?: number
  playing?: boolean
  onPlayingChange?: (playing: boolean) => void
  label?: string
  onBandHover?: (index: number, value: number) => void
  children?: React.ReactNode
}
