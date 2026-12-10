import type * as React from "react"

export type InstrumentFrameTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"

export interface InstrumentReadout {
  label: string
  value: React.ReactNode
  tone?: InstrumentFrameTone
}

export interface InstrumentFrameProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Instrument name in the header strip. */
  title?: React.ReactNode
  /** Dotmatrix meta in the header strip. */
  meta?: string
  /** Status text rendered as an outline Badge in the header strip. */
  statusLabel?: string
  /** Live dot shown beside the title; hides when `statusLabel` is given. */
  live?: boolean
  /** Dotmatrix readouts rendered in the strip under the header. */
  readouts?: InstrumentReadout[]
  /** Header trailing controls. */
  actions?: React.ReactNode
  /** Footer strip content. */
  footer?: React.ReactNode
  /** Instrument body content. */
  children?: React.ReactNode
}
